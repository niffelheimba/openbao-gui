#!/usr/bin/python3
"""Fetch a replacement pilot signer through a dedicated OpenBao AppRole."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import urllib.request

root = Path("/etc/piv-issuer")
target = root / "bao.token"
url = "https://secrets.cloud.northlake.dev/v1/auth/piv-pilot/login"


def replace(data):
    with tempfile.NamedTemporaryFile(dir=root, delete=False) as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    os.replace(f.name, target)


def restart():
    subprocess.run(["systemctl", "restart", "piv-issuer.service"], check=True)
    subprocess.run(["systemctl", "is-active", "--quiet", "piv-issuer.service"], check=True)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def main():
    credentials = json.loads((root / "approle.json").read_text())
    client = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    request = urllib.request.Request(url, data=json.dumps(credentials).encode(),
                                     headers={"Content-Type": "application/json"})
    with client.open(request, timeout=12) as response:
        auth = json.loads(response.read(32768))["auth"]
    if sorted(auth["policies"]) != ["piv-issuer-pilot"] or not 1800 <= auth["lease_duration"] <= 14400:
        raise ValueError("Unexpected signing scope or lifetime")
    token = auth["client_token"]
    if not token or not token.isprintable() or token.strip() != token:
        raise ValueError("Invalid signer response")
    previous = target.read_bytes()
    replace(token.encode())
    try:
        restart()
    except Exception:
        replace(previous)
        restart()
        raise
    print("Pilot signer refreshed, lifetime seconds:", auth["lease_duration"])


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        raise SystemExit("Signer refresh failed: " + type(error).__name__) from None
