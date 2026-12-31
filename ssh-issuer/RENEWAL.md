# Kanidm and the Windows tray agent

## VS Code connection prompt

With v0.3.3, configured Windows OpenSSH hosts prompt on connect while locked.
Run `Enable-PivSsh.ps1` (in the installed client folder or `scripts/` in the
source) with the reviewed hosts, principal and pins. The default slot is `9a`
(shared sign-in key); use `-Slot 9d` for a separately enrolled key. This
updates the managed host block; changing the slot in the app does not edit it.
Existing managed `--ensure-ssh` entries that point to the upgraded client
also prompt on connect. If the entry points to a separate pilot executable,
rerun setup with the v0.3.3 path. Unmanaged hosts are unaffected.

OpenSSH evaluates Match commands for configuration queries such as `ssh -G`,
which can also trigger the prompt. Use `-ManualUnlock` to opt out; the hook
then checks the existing approval without prompting. Lock a live approval
from the tray instance that owns it before switching slots. A successful
unlock lasts up to five hours. Hardware touch still follows the slot policy.

## Issuer upgrade

Replace the old Users mapping with the [Kanidm section of the configuration](README.md). A read-only API token, group UUID and CA bundle are required. The earlier static mapping cannot authorize enrollment. Use a dedicated Kanidm administrator-managed group for SSH. Protect membership, login names and verified primary mail from self-service changes. Prevent Unix name collisions with other privileged accounts. Use an issuing CA whose PKI role enforces the email SAN.

The issuer reads the separate Kanidm bearer token file on every issuance. Use the raw token without a Bearer prefix. Keep this credential on the issuer with service-only file permissions. Never use an OpenBao token or a portal administrator token here. Changing the file requires no restart. Restart after changing configuration or CA files. No SSH or Kanidm private data belongs in the desktop package.

Use a trusted TLS origin with no redirect or path. The issuer needs two read-only API calls, after card and mTLS checks pass:

- GET /v1/person must expose all relevant people including name, uuid, spn, gidnumber, mail and any account_valid_from and account_expire values. The email SAN must match one unique primary mail entry. Duplicate addresses, secondary aliases, non-Unix accounts, invalid dates and root are denied. Verify access-control visibility because the service cannot distinguish a hidden optional expiry from one that was never set. The query is capped at 4 MiB.
- GET /v1/group/{GroupUUID} must return the pinned lower-case UUID and member or dynmember entries matching the Unix account by exact UUID or full SPN. Use direct membership for the pilot. The name sent to OpenBao comes from the matching Unix account. A bare group name or SSH public key uploaded through Kanidm grants no certificate access.

Verify the actual API responses using the intended service identity before rollout. No cached membership or static fallback is used. Removing someone stops new issuance after directory replication. Certificates already issued can authenticate new connections until expiry. Existing SSH connections can last longer. For immediate offboarding, terminate sessions and use host-side revocation too.

## Windows — explicit SSH window (0.3.0)

1. Install the Windows client with its packaged PIV helper. Use the Windows
   smart-card provider and an existing slot 9a key with PIN Once. Keep the
   trusted issuer endpoint and CA in the existing 64-bit machine policy. The
   legacy AutoRenew=1 policy permits only that exact endpoint for the native
   helper. The SSH hook can start interactive approval; it never extends an
   existing window or bypasses PIN verification. No agent service,
   external SSH signer, public key registration or slot write is required.
2. Check the actual Ed25519 **host** fingerprints from the consoles or a
   previously authenticated known_hosts file. The pins are not the SSH user CA.
   Provide one SHA256 fingerprint for each approved server. Never learn a key
   from an unverified scan. The following is an example, run as the Windows user:

~~~powershell
./scripts/Enable-PivSsh.ps1 -Principal pilot -Hosts pilot1,pilot2 -TrustedHostKeys @(
  'SHA256:replace_with_verified_first_host_key_digest',
  'SHA256:replace_with_verified_second_host_key_digest'
)
~~~

3. Verify the user-only configuration selects the private IdentityAgent,
   the 9a public certificate, IdentitiesOnly and no forwarding. Use Windows
   OpenSSH. Do not add a private file, global agent alias, or forwarding.
   The script archives the old configuration. To roll back use -Remove or
   restore the backup. Keep a tested emergency account outside the managed
   aliases, inaccessible to the automation account. To migrate from the pilot,
   close the old tray, stop its dedicated WinCryptSSHAgent and remove any
   optional per-user startup using Set-PivAgentStartup.ps1 -Disable.
4. Connect to a configured host while locked and enter the PIV PIN in the
   native desktop prompt. Touch the key when it flashes. Check that the second
   configured host reuses that approval. Lock the tray and verify the next
   configured connection prompts again.
   Keep the tray open. Reopening it starts locked. Sleep does not pause the
   five-hour clock. The child uses a private control channel and an OpenSSH
   named pipe for this Windows user. It offers only the verified certificate,
   refuses forwarding and arbitrary signing, and checks host-bound signatures
   against ~/.ssh/northlake-piv-hosts.sha256.

The read-only manual-unlock hook checks the saved public certificate and
whether the agent offers that identity. During
approval any process running as you can start ssh.exe against approved hosts.
The CA can establish card origin and a PIN policy, not remote proof of a fresh
PIN. The fresh PIN check belongs to this client. Prevent alternative enrollment
clients and ordinary keys separately if the endpoint is untrusted. Existing
sessions survive certificate expiry or tray lock. Directory revocation is
checked on the next issuance. New approvals require the issuer.

## Pilot signer rotation

The dedicated OpenBao auth mount piv-pilot uses an issuer AppRole with only
piv-issuer-pilot (update on ssh-piv/sign/desktop), no default policy and a
four-hour maximum token lifetime. Provision role_id and secret_id as a root-owned
0600 JSON object in /etc/piv-issuer/approle.json through a private channel.
The reusable SecretID remains valid until revoked. Keep it outside the service
credentials, source tree and backups without encryption. Revoke its accessor
when retiring the host. Existing tokens can still sign until revoked or expired.

Install rotate-signer.py as /usr/local/sbin/piv-rotate-signer (root, 0700)
and piv-rotate.service and piv-rotate.timer in /etc/systemd/system.
Check the exact HTTPS origin in the script before deployment. Seed bao.token
with an existing usable token. Run systemctl daemon-reload, systemctl start
piv-rotate.service and systemctl enable --now piv-rotate.timer. Verify the
timer and issuer are active. The hourly login replaces the token atomically
and restarts the issuer to reload systemd credentials. A restart can interrupt
an in-flight card handshake. A failed login leaves the previous token in place.
Check journalctl -u piv-rotate.service if a refresh fails. For rollback stop
and disable the timer, install a valid token with mode 0600 and restart
piv-issuer. Kanidm reader and X.509 lifetimes are independent.

## Windows PIN and touch

The desktop sends one fresh VERIFY directly to the card even if Windows
has cached a previous unlock. Only a successful submission can initialize the
matching Microsoft Smart Card KSP key for TLS and SSH. The helper erases the
temporary PIN buffers; the Windows provider controls its own session cache.
No PIN is sent to the renderer, issuer or shell. Cached Touch on a YubiKey
lasts 15 seconds. A new TLS or SSH signature can require another touch. PIN
Once, Touch Never is the new-key default; changing an existing touch policy
requires a different key. Do not reset or replace an occupied slot to test.

## Kanidm reader rotation

The pilot reader is managed by piv_ssh_rotator, a separate service account
with no added directory groups. Its ongoing write token can manage the reader
and must be kept root-only (0600 /etc/piv-issuer/kanidm-manager.token).
Keep this file out of the issuer's LoadCredential list. Revoke the manager token
in Kanidm if the host is compromised. Revoke any outstanding reader tokens
separately. To restore previous management, set the reader's entry_managed_by
back to the original directory administrator.

Install rotate-reader.py as /usr/local/sbin/piv-rotate-reader (root 0700)
and the piv-reader.service and piv-reader.timer units in /etc/systemd/system.
Verify the pinned origin, dedicated account name, pilot username and token
path before enabling. Use systemctl daemon-reload, systemctl start
piv-reader.service, then systemctl enable --now piv-reader.timer.
The timer checks hourly. The script requests a seven-day read-only token
once five days or less remain. It verifies the purpose, expiry, user mail
and pilot membership, installs atomically, restarts the issuer, checks its
loaded credential and retires previous managed tokens. The original manually
issued credential expires separately. A failed preflight leaves the working
credential in place, and a failed reload restores the previous file.
Monitor systemctl list-timers piv-reader.timer and journalctl -u piv-reader.
Keep forced tests more than two minutes apart because issuer startup is
rate limited. Stop and disable piv-reader.timer before manual rollback.
Rotation of directory credentials does not extend TLS certificates.

## Automatic certificate renewal for the Northlake pilot

Both 30-day leaves use their original, signed public CSRs. Two separate
piv-pilot AppRoles return one-use, 120-second tokens without the default
policy. Each exact sign path permits update only. Require and pin every
field in allowed_parameters and required_parameters, including the full
LF-normalized CSR (trim only outside the PEM), common_name, the desktop
email alt_names and integer ttl 2592000. Pin the integer, not a duration
string. Reject changed requests before enabling either job. The ongoing
bootstrap credentials can reissue the same public identity until revoked.
Keep them out of Git. Revoke the relevant SecretID accessor on retirement.
Reprovision after a key, CA, CSR, account or hostname change.

- Issuer: install renew-tls.py as /usr/local/sbin/piv-renew-tls (0700 root),
  the root-only login JSON as /etc/piv-issuer/tls-approle.json (0600), and
  piv-tls.service and piv-tls.timer in /etc/systemd/system. Enable the timer
  after daemon-reload. Check systemctl list-timers piv-tls.timer and
  journalctl -u piv-tls.service. At ten days remaining the daily job signs
  tls.csr, checks key, hostname, lifetime and CA, atomically installs the
  public chain (0644), restarts the issuer and verifies the live leaf.
  Failed activation restores the prior public chain. The server key stays
  separate. Allow more than two minutes between forced restarts.
- Windows: the pilot stores the approved CSR parameters (request), first
  leaf PEM (original), client CA PEM (ca) and on-card decimal serial (cardId)
  in leaf.json beside Renew-PivLeaf.ps1 under the user's LocalAppData
  Northlake/PivRenewal folder. identity.dpapi holds the login JSON encrypted
  for that Windows user. Never copy it to another account. Run
  Install-PivRenewalTask.ps1 as that user after provisioning. The task runs
  at logon and daily while signed in, retrying transient failures. It needs
  signed PowerShell 7 (Program Files or the installed Codex runtime).
  Check Get-ScheduledTaskInfo Northlake-PIV-Leaf-Renewal. Within ten days
  of expiry it validates the replacement against the original identity,
  pinned CA and smart-card public key. It links the Windows certificate
  to the same smart-card provider and archives the previous Windows leaf.
  The task never writes the card and needs no serial aliases. Disable it to
  stop, or unarchive the previous Windows leaf if a rollback is required.
The on-card certificate stays unchanged. Other PCs, direct PIV readers,
and clients that rely on the on-card certificate may still see the old
expiry. Replacing that object requires a separate management operation.
Renewal cannot extend the issuing CAs. Check their lifetimes separately.
