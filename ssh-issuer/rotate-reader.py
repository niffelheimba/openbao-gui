#!/usr/bin/python3
"""Rotate the pilot's Kanidm read-only token without giving the issuer write access."""
import base64
import fcntl
import json
import os
from pathlib import Path
import subprocess
import tempfile
import time
import urllib.request
import uuid

root = Path("/etc/piv-issuer")
target = root / "kanidm.token"
origin = "https://idm.northlake.dev"
endpoint = "/v1/service_account/piv_ssh_reader/_api_token"
prefix = "piv-auto-"
day = 86400


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


client = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())


def call(path, token, method="GET", body=None):
    req = urllib.request.Request(origin + path, method=method,
                                 data=json.dumps(body).encode() if body else None,
                                 headers={"Authorization": "Bearer " + token,
                                          "Accept": "application/json",
                                          "Content-Type": "application/json",
                                          "Cache-Control": "no-store"})
    with client.open(req, timeout=10) as response:
        if method != "DELETE":
            return json.load(response)


def validate(token, group):
    attrs = call("/v1/group/" + group, token)["attrs"]
    if attrs["uuid"] != [group]:
        raise ValueError("Wrong pilot group")
    members = attrs.get("member", []) + attrs.get("dynmember", [])
    people = call("/v1/person", token)
    for person in people:
        fields = person["attrs"]
        if fields.get("name") == ["nicholas"] and fields.get("mail") and any(
            member in members for key in ("uuid", "spn") for member in fields.get(key, [])
        ):
            return
    raise ValueError("Pilot directory check failed")


def replace(data):
    with tempfile.NamedTemporaryFile(dir=root, delete=False) as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    os.replace(f.name, target)


def reload_issuer(expected):
    subprocess.run(["systemctl", "restart", "piv-issuer.service"], check=True)
    time.sleep(1)
    # systemd masks other services' credential directories inside this unit.
    pid = int(subprocess.check_output(["systemctl", "show", "-p", "MainPID",
                                       "--value", "piv-issuer.service"]))
    if pid <= 1:
        raise RuntimeError("Issuer unavailable")
    loaded = Path(f"/proc/{pid}/root/run/credentials/piv-issuer.service/kanidm").read_bytes()
    if loaded != expected:
        raise RuntimeError("Credential reload failed")


def rotate(force=False):
    cfg = json.loads((root / "config.json").read_text())["Kanidm"]
    if cfg["URL"].rstrip("/") != origin:
        raise ValueError("Unexpected directory")
    group = str(uuid.UUID(cfg["GroupUUID"]))
    previous = target.read_bytes()
    manager = (root / "kanidm-manager.token").read_text().strip()
    now = int(time.time())
    tokens = call(endpoint, manager)
    # Use metadata only to match the installed file to a server record.
    # Kanidm authenticates the token during the directory check.
    try:
        payload = previous.strip().split(b".")[1]
        current_id = json.loads(base64.urlsafe_b64decode(payload + b"==="))["token_id"]
    except (ValueError, IndexError, KeyError):
        current_id = None
    if not force and any(t["token_id"] == current_id and t["label"].startswith(prefix)
                         and t["purpose"] == "readonly"
                         and (t["expiry"] or 0) > now + 5 * day for t in tokens):
        return
    # Reserve room for a recovery restart within the pilot's three-start limit.
    started = int(subprocess.check_output(["systemctl", "show", "-p",
                                           "ActiveEnterTimestampMonotonic", "--value",
                                           "piv-issuer.service"]))
    if started and time.monotonic() - started / 1_000_000 < 125:
        raise RuntimeError("Wait for the issuer restart limit before rotating")
    label = prefix + str(uuid.uuid4())
    expires = now + 7 * day
    token = call(endpoint, manager, "POST", {"label": label, "expiry": expires,
                                              "read_write": False, "compact": False})
    if not isinstance(token, str) or not token or not token.isprintable():
        raise ValueError("Invalid response")
    records = call(endpoint, manager)
    new = [row for row in records if row["label"] == label]
    if len(new) != 1 or new[0]["purpose"] != "readonly" or new[0]["expiry"] != now + 7 * day:
        raise ValueError("Unexpected token metadata")
    validate(token, group)
    replace(token.encode())
    try:
        reload_issuer(token.encode())
    except Exception:
        replace(previous)
        reload_issuer(previous)
        raise
    print("Read-only Kanidm credential verified and installed for seven days")
    for row in tokens:
        if row["label"].startswith(prefix) and row["purpose"] == "readonly":
            call(endpoint + "/" + str(uuid.UUID(row["token_id"])), manager, "DELETE")


if __name__ == "__main__":
    import sys
    try:
        with open(root / ".reader-rotate.lock", "a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            rotate(sys.argv[1:] == ["--force"])
    except Exception as error:
        raise SystemExit("Reader rotation failed: " + type(error).__name__) from None
