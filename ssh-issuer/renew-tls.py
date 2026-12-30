#!/usr/bin/python3
"""Renew only the existing pilot HTTPS identity. The private key stays on this host."""
import fcntl
import json
import os
from pathlib import Path
import socket
import ssl
import subprocess
import sys
import tempfile
import time
import urllib.request

root = Path("/etc/piv-issuer")
target = root / "tls-chain.pem"
origin = "https://secrets.cloud.northlake.dev/v1/"
name = "piv-issuer.home.northlake.dev"
role = "piv-renew-server"
path = "pki_user_mtls/sign/pilot-issuer-https"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def post(route, data, token=None):
    client = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    req = urllib.request.Request(origin + route, data=json.dumps(data).encode(),
                                 headers={"Content-Type": "application/json"})
    if token:
        req.add_header("X-Vault-Token", token)
    with client.open(req, timeout=15) as response:
        return json.loads(response.read(65536))


def openssl(*args, data=None):
    return subprocess.check_output(["openssl", *args], input=data, stderr=subprocess.DEVNULL)


def install(content):
    with tempfile.NamedTemporaryFile(dir=root, delete=False) as out:
        if b"PRIVATE KEY" in content:
            raise ValueError("Unexpected private material")
        os.fchmod(out.fileno(), 0o644)
        out.write(content)
        out.flush()
        os.fsync(out.fileno())
    os.replace(out.name, target)


def restart():
    subprocess.run(["systemctl", "restart", "piv-issuer.service"], check=True)
    time.sleep(1)
    subprocess.run(["systemctl", "is-active", "--quiet", "piv-issuer.service"], check=True)


def main(force):
    previous = target.read_bytes()
    if not force and subprocess.run(["openssl", "x509", "-in", str(target), "-noout",
                                     "-checkend", str(10 * 86400)], stdout=subprocess.DEVNULL).returncode == 0:
        return
    started = int(subprocess.check_output(["systemctl", "show", "-p",
                                           "ActiveEnterTimestampMonotonic", "--value",
                                           "piv-issuer.service"]))
    if started and time.monotonic() - started / 1_000_000 < 125:
        raise RuntimeError("Recent issuer restart")
    _, chain = previous.split(b"-----END CERTIFICATE-----", 1)
    csr = (root / "tls.csr").read_text().strip()
    key = openssl("x509", "-pubkey", "-noout", data=previous)
    if openssl("req", "-verify", "-noout", "-pubkey", data=csr.encode()) != key:
        raise ValueError("Wrong CSR")
    auth = post("auth/piv-pilot/login", json.loads((root / "tls-approle.json").read_text()))["auth"]
    if auth["policies"] != [role] or not 0 < auth["lease_duration"] <= 120:
        raise ValueError("Unexpected policy")
    response = post(path, {"csr": csr, "common_name": name, "ttl": 2592000}, auth["client_token"])
    pem = response["data"]["certificate"].strip().encode()
    if pem.count(b"-----BEGIN CERTIFICATE-----") != 1 or openssl("x509", "-pubkey", "-noout", data=pem) != key:
        raise ValueError("Unexpected key")
    with tempfile.NamedTemporaryFile() as trust:
        trust.write(chain)
        trust.flush()
        openssl("verify", "-trusted", trust.name, "-partial_chain", "-purpose", "sslserver",
                "-verify_hostname", name, data=pem)
        openssl("x509", "-checkend", str(25 * 86400), "-noout", data=pem)
        if openssl("x509", "-noout", "-ext", "subjectAltName", data=pem).splitlines()[-1].strip() != ("DNS:" + name).encode():
            raise ValueError("Unexpected names")
        address, port = json.loads((root / "config.json").read_text())["Listen"].rsplit(":", 1)
        context = ssl.create_default_context(cafile=trust.name)
        context.verify_flags |= ssl.VERIFY_X509_PARTIAL_CHAIN
        install(pem + b"\n" + chain.strip() + b"\n")
        try:
            restart()
            with socket.create_connection((address, int(port)), timeout=8) as sock:
                with context.wrap_socket(sock, server_hostname=name) as tls:
                    if tls.getpeercert(True) != ssl.PEM_cert_to_DER_cert(pem.decode()):
                        raise ValueError("Served leaf mismatch")
        except Exception:
            install(previous)
            subprocess.run(["systemctl", "reset-failed", "piv-issuer.service"], check=False)
            restart()
            raise
    print("Renewed issuer HTTPS certificate and verified live TLS")


if __name__ == "__main__":
    try:
        with open(root / ".tls-renew.lock", "a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            main(sys.argv[1:] == ["--force"])
    except Exception as err:
        raise SystemExit("TLS renewal failed: " + type(err).__name__) from None
