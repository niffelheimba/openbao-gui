# OpenBao Certificate Client

A Windows tray client for OpenBao certificate enrollment with Kanidm OIDC.
It manages Windows and YubiKey PIV certificates and supports YubiKey-backed
SSH for configured hosts.

The client is intentionally narrow:

- Windows 10/11 x64, per-user installation
- Tauri 2 with a Rust backend and React, TypeScript, shadcn/ui and Tailwind
- direct OpenBao HTTP API access (no `bao.exe`)
- Current User `Root` and `My` certificate stores
- in-memory OpenBao sessions
- local RSA-3072 CNG keys and hardware-backed YubiKey PIV keys
- per-user OpenBao endpoint/auth settings, constrained to HTTPS and the embedded
  trust policy

Review the embedded endpoint, profiles and root fingerprints in src-tauri/resources/deployment.json. See
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) before building an installer.

## Development

Prerequisites:

- Rust stable with the MSVC Windows target
- Microsoft C++ Build Tools
- WebView2 Runtime
- Tauri CLI 2 (`cargo install tauri-cli --version '^2' --locked`)

Check the local machine before building:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/check-prereqs.ps1
```

Add `-IncludeYubiKey` to check the inventory dependency. Install .NET 8 SDK, Node 22 and pnpm 11.25.0 for Windows builds. Run `./scripts/build-desktop.ps1` before standalone Cargo builds/tests. Copy the published helper beside the application executable for unbundled development.

```powershell
cargo test --workspace
cargo tauri dev
```

Create an unsigned per-user NSIS installer and its checksum:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/build-installer.ps1 -Mode Preview
```

Use `-Online` the first time on a fresh machine if Cargo has not cached the
project dependencies yet.

`Preview` mode is for smoke-testing the installer, tray behavior, settings UI,
and unconfigured-state messaging. It may build with the placeholder deployment.
Use `-Mode Release` only after `deployment.json` contains the real homelab root
and OpenBao profiles; release mode runs the configuration guard before building.

An unsigned installer is not authenticated by clicking **Run anyway**. Send the
generated SHA-256 to users over a separate trusted channel and require them to
compare it before running the installer.

Version tags trigger the draft workflow on compatible runners. Review the deployment and complete the release checklist before distributing any installer.

## Features

- Windows tray and React/shadcn desktop views for certificates, PIV, SSH, trust and settings
- Strict embedded deployment configuration validation
- Root CA inspection, idempotent Current User installation, and explicit removal
- OpenBao direct-callback OIDC start/poll/cancel/logout flow
- OpenBao 2.5.5 minimum-version enforcement and renewable in-memory sessions
- Tokens retained only in Rust memory and redacted from diagnostics
- Authenticated root rollover preview with explicit fingerprint approval
- CNG-backed CSR generation and PKI signing/install pipeline using Windows
  `certreq.exe`; keys are non-exportable and use named containers for cleanup
- Leaf identity, EKU, public-key, validity, and cryptographic chain validation
  back to an embedded root before Windows accepts a certificate
- PIV-first inventory with slot, issuer and expiry details, and a separate
  Windows Personal store view
- YubiKey PIV-backed mTLS issuance through the bundled Yubico SDK helper, including slot
  inventory, expired-certificate removal, and renewal using an existing hardware
  key
- Shared slot 9a or dedicated slot 9d for managed SSH hosts, with Windows
  smart-card approval and support for VS Code Remote-SSH on configured hosts
- Server setup with validation, a connection check, and explicit save/restart
  feedback
- Local loopback mTLS test-site scripts for checking whether Windows/browser TLS
  can present the issued client certificate
- CI tests, dependency audit, SBOM/checksum jobs, and operator documentation

Production Kanidm OIDC, clean-VM installation, Office signing, SignTool, and
YubiKey PIV-backed mTLS acceptance tests require the target homelab, Windows
applications, and hardware; their exact gates are documented in
[docs/TESTING.md](docs/TESTING.md).

The [disposable contract lab](lab/README.md) can exercise real OpenBao OIDC/PKI
behavior locally or through the manual **OpenBao contract lab** GitHub workflow
without using the production deployment file. It covers direct OIDC polling,
replay and cross-identity denial, Windows trust/leaf enrollment, CNG
non-exportability, and an actual loopback mTLS handshake.

YubiKey support does not bundle YubiKey Manager. Install `ykman` separately; the
client limits ykman to read-only key metadata and public certificate export. Native writes use the bundled .NET helper.

For a quick browser/client-certificate smoke test, start the local mTLS site:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/Start-MtlsTestSite.ps1
```

Open the reported `https://localhost:<port>/` URL and choose the issued mTLS
certificate when Windows asks. Stop and clean up the temporary localhost trust
certificate afterward:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/Stop-MtlsTestSite.ps1
```

## PIV enrollment and SSH registration

Install the official YubiKey Manager CLI in Program Files/Yubico/YubiKey Manager CLI.
Use the native Windows dialog in Northlake.Piv.exe for PIN or management key
entry. Cancel to stop. Hardware touch may also be required. No credentials are
collected by the Tauri renderer or passed in command arguments. A masked local
dialog runs on the regular desktop, not Windows secure desktop. Treat it like
other password entry on your workstation. The helper clears the byte buffer
after SDK submission. Windows controls and managed strings may retain copies in
the process until it exits. Never share credentials in chat.

Connect only one card, with PIV metadata support (firmware 5.3+). Check slot,
subject and policies before approving. Protected management keys use the PIN.
Since 0.3.1 a card still on the factory-default management key is authenticated
automatically and never prompts. Only a manually changed, unprotected management
key requires hex input in the native dialog; that one failed automatic attempt
consumes one management-key retry before the dialog appears. Use Cancel when
uncertain. If signing or import fails after generation, keep the card, refresh,
and verify the slot before requesting again with the existing key. Never reset
PIV to recover a single request. A failed import after issuance can leave a
certificate in OpenBao. Check before issuing again. Removing a certificate
revokes it first and may leave a revoked copy if local deletion is cancelled.

For SSH, a configured Windows OpenSSH host prompts for the PIV PIN on connect
when locked. Manual unlock is also available in the SSH tab. Slot **9a** shares
the card authentication key with web sign-in; slot **9d** lets you enroll a
separate SSH key and client certificate. Choosing a slot in the app does not
change your SSH host configuration. Use the [Windows SSH setup](ssh-issuer/RENEWAL.md)
to select the same slot for the intended hosts.

Start with the [issuer setup and pilot guide](ssh-issuer/README.md). Issuance is disabled until an administrator sets the HTTPS issuer and SSH CA public key. The issuer is a separate enrollment service. It handles no SSH traffic. Each SSH server must be configured to trust that CA and reject other login methods for restricted accounts.

Legacy Kanidm export remains available on builds without an issuer. Registering a raw public key does not enforce hardware origin. Remove it separately when retiring a card. Revoking mTLS will not invalidate an already signed SSH credential.

The desktop-only React frontend lives under ui/. Run scripts/build-desktop.ps1
from PowerShell before Cargo tests or packaging. It publishes the Windows x64
helper, builds the shadcn UI into src/assets and runs a mocked five-tab smoke
test. Commit the two bundled assets with renderer changes. The tray and Tauri
commands remain native. Test with a spare physical card before adoption.
### Windows card diagnostics and SSH check

The YubiKey inventory checks for one connected device and an available PIV application. It checks for a blocked PIN where firmware supports retry metadata. Stop after a rejected PIN and verify your recovery procedure before trying again.

Use **SSH → Test SSH access** on two previously verified hosts. Keep the client in the tray. Locking ends the current approval; the next configured connection needs a fresh PIN. Existing shell sessions remain open.

## Recovery, release and roadmap

Startup shows a centered progress bar while certificate inventory loads and
offers **Retry** if Windows Personal inventory cannot be read.

**Inventory → Delete private key** is separate from certificate removal and
works on supported YubiKeys, including key-only slots. Lock SSH first. The
native confirmation identifies the card serial, slot, SHA-256 public-key
fingerprint (SPKI), and possible impact. Deleting a key is permanent and leaves
the slot's certificate and issuer records in place. If interrupted, reconnect
the same card and refresh Inventory to establish whether the key remains.

For a key-only slot, check the issuer before using **Resume**. The app reuses the private key and sends a new request. See [interruption scenarios and release checks](docs/OPERATIONS.md), [deployment](docs/DEPLOYMENT.md), [security](docs/SECURITY.md) and [pilot tests](docs/TESTING.md).

The Windows preview includes PIV enrollment and renewal, key-only recovery, public SSH export and a two-host agent test. Hardware and release acceptance remain pending. The tag workflow is defined under .github/workflows. Confirm a compatible runner on your forge before relying on it.

Optional roadmap items include Office and internal code-signing pilots, additional attestation policies, automated updates and a portal shortcut for public-key management. The native Kanidm profile remains the registration path. Each optional profile needs its own acceptance tests before rollout.

### Issue and renew from Windows OpenSSH

The issuer checks live directory membership when you explicitly start an SSH window. SSH connections never extend the deadline or open the PIN dialog.

New PIV keys default to PIN Once and Touch Never. Applications can request
signatures while the card remains authorized without another touch. Select
Cached or Always before generation if physical approval is required.
Existing policies remain fixed. [Pilot certificate renewal](ssh-issuer/RENEWAL.md)
reuses the existing key and updates only the Windows client certificate.

## Choose by purpose

- **mTLS** issues a new client certificate from the configured OpenBao profile.
  Windows creates its own private key under Current User, Personal. YubiKey
  creates a key on the card or reuses an existing key in 9a, 9c, 9d or 9e.
  Check application compatibility before using a non-authentication slot.
  Selecting another destination does not copy or export an existing key.
- **SSH** accepts the YubiKey authentication key in 9a only. SSH certificates
  and client-authentication certificates have separate lifetimes and formats.
- **Inventory** shows the personal store and the connected YubiKey together.
  Third-party Windows certificates are collapsed by default.
