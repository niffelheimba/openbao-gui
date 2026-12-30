# Kanidm and Windows on-demand SSH

## Issuer upgrade

Replace the old Users mapping with the [Kanidm section of the configuration](README.md). A read-only API token, group UUID and CA bundle are required. The earlier static mapping cannot authorize enrollment. Use a dedicated Kanidm administrator-managed group for SSH. Protect membership, login names and verified primary mail from self-service changes. Prevent Unix name collisions with other privileged accounts. Use an issuing CA whose PKI role enforces the email SAN.

The issuer reads the separate Kanidm bearer token file on every issuance. Use the raw token without a Bearer prefix. Keep this credential on the issuer with service-only file permissions. Never use an OpenBao token or a portal administrator token here. Changing the file requires no restart. Restart after changing configuration or CA files. No SSH or Kanidm private data belongs in the desktop package.

Use a trusted TLS origin with no redirect or path. The issuer needs two read-only API calls, after card and mTLS checks pass:

- GET /v1/person must expose all relevant people including name, uuid, spn, gidnumber, mail and any account_valid_from and account_expire values. The email SAN must match one unique primary mail entry. Duplicate addresses, secondary aliases, non-Unix accounts, invalid dates and root are denied. Verify access-control visibility because the service cannot distinguish a hidden optional expiry from one that was never set. The query is capped at 4 MiB.
- GET /v1/group/{GroupUUID} must return the pinned lower-case UUID and member or dynmember entries matching the Unix account by exact UUID or full SPN. Use direct membership for the pilot. The name sent to OpenBao comes from the matching Unix account. A bare group name or SSH public key uploaded through Kanidm grants no certificate access.

Verify the actual API responses using the intended service identity before rollout. No cached membership or static fallback is used. Removing someone stops new issuance after directory replication. Certificates already issued can authenticate new connections until expiry. Existing SSH connections can last longer. For immediate offboarding, terminate sessions and use host-side revocation too.

## Windows setup

1. Install the current Windows preview and enable the Windows smart-card driver, ykman and a PIV-capable SSH agent. Verify that ssh-add -L lists your slot 9a key. Use PIN Once on the hardware. Confirm the mTLS identity and server CA first. The signing service, OpenBao role and host CA trust must already be in place as described in [the setup guide](README.md).
2. After setting Endpoint and CA as shown there, explicitly allow automatic enrollment in elevated 64-bit PowerShell. This authorizes sharing device attestation, including serial information, with that exact machine-approved HTTPS endpoint. Do not point it at a proxy that terminates mTLS.

~~~powershell
$policyPath = 'HKLM:\SOFTWARE\Northlake\PivIssuer'
New-ItemProperty -Path $policyPath -Name AutoRenew -PropertyType DWord -Value 1 -Force
~~~

3. In normal PowerShell as the intended Windows user, run the included script once. Use the real account and two SSH host aliases. Run only after verifying the local script. Substitute the actual executable path with -Client if the default folder differs. Use -WhatIf first to preview the edit. It prepends a managed block to the current user's SSH config and saves the earlier file. Choose specific hosts first and keep console recovery access.

~~~powershell
.\Enable-PivSsh.ps1 -Principal pilot -Hosts 'pilot1.example.test','pilot2.example.test'
ssh pilot1.example.test
ssh pilot2.example.test
~~~

OpenSSH evaluates a Match exec hook only for the selected destinations and user. The app handles --ensure-ssh before initializing the GUI. It checks the principal, CA signature, public key and expiry. With more than five minutes left, it reuses the public files. Otherwise it serializes requests, checks the card and calls the issuer for a fresh 45-minute certificate. The native helper skips the manual confirmation only for the exact approved endpoint and enabled machine policy. The login is denied on renewal failure by the managed SSH block. The servers must still enforce certificate-only access. The client configuration is a convenience and users can override it.

OpenSSH may evaluate Match exec even when displaying configuration with ssh -G. The hook uses only a fixed executable and static login name. No remote shell input is passed to it. Windows PIN prompts and physical touches remain possible. Windows mTLS and the agent may use separate PIN sessions. Do not set PIN Never or store the PIN in a script. When using Codex Remote, the prompt remains on the PC. A process with access to the unlocked card may request signatures in your session.

VS Code and Codex must use Windows OpenSSH with this config. Other SSH stacks, WSL and -F none can bypass the hook. The desktop two-host diagnostic intentionally ignores the user config. Verify actual renewal with ssh.exe against two known hosts. Recheck after 40 minutes. Remove the pilot from the group and confirm a new request is refused. Avoid conflicting IdentityFile, CertificateFile and Match directives. Count enrollment and agent PIN requests separately.

Remove the managed block with .\Enable-PivSsh.ps1 -Remove as the original Windows user. To disable silent issuance set AutoRenew to 0 as administrator. This does not revoke already valid credentials. Run scripts/test-ssh-hook.ps1 from the repository for a synthetic Windows OpenSSH configuration test. It performs no login.

## Optional agent startup

Run scripts/Set-PivAgentStartup.ps1 -AgentPath <local-executable> -ExpectedSha256 <independently-verified-release-hash> -WhatIf first. Omit -WhatIf to register WinCryptSSHAgent for the current Windows user at next sign-in. Use -Disable to remove this entry. The hash is checked at registration only. During an unlocked session local clients can request signatures according to card policy. Keep agent forwarding disabled.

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

During renewal use Windows Security for the PIN. Immediately after submission,
lift your finger and tap the gold pad even if you touched before the PIN. Repeat
every two seconds while flashing. The helper displays guidance only. It has no
PIN field. A missed touch can surface as a Schannel authentication error even
when all PIN attempts remain. Check the remaining attempts before retrying.
Do not assume the agent and TLS share a PIN cache. The two pilot aliases can
reuse a valid SSH certificate without contacting the issuer.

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
  to the same smart-card provider, updates the two WinCryptSSHAgent aliases
  and archives the prior Windows certificate. Keep the agent mapping and
  managed public files together. The scheduled task never imports to PIV.
  To stop, disable the task. An archived certificate can be unarchived in
  Current User Personal with the corresponding prior agent alias restored.

The on-card certificate stays unchanged. Other PCs, direct PIV readers,
and clients that rely on the on-card certificate may still see the old
expiry. Replacing that object requires a separate management operation.
Renewal cannot extend the issuing CAs. Check their lifetimes separately.
