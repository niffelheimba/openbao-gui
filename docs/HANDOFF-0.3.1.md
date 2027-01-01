# Handoff: 0.3.1 management-key fix (secondary AI work)

Written by the secondary desktop AI (OpenCode) on 2026-12-31 ET for the
primary Codex chat that owns `feature/piv-ssh-enrollment`. Everything in this
release was built on branch `feature/piv-mgmt-key-fallback` branched from
`origin/feature/piv-ssh-enrollment` at 95876ea. Your workspace
`Documents\Codex\2026-12-25\new-chat-4\work\openbao-gui` and its uncommitted
`ui/smoke.mjs` edits were not touched; the main checkout stayed on `main`.

## Why this exists

The user reported that adding a new PIV-based SSH key (empty 9a/9d slot, the
mTLS "Request on slot" path) prompts for the management key as hex instead of
the PIN. Root cause, verified against the running 0.3.0 install:

1. PIV key generation, certificate import and certificate deletion are card
   administrative operations that require management-key authentication
   (NIST SP 800-73-4). The PIN only authorizes use of an existing key. The old
   ykman flow hid this by auto-supplying the factory default key.
2. The 0.3.0 native helper (`Northlake.Piv.exe`) registers a KeyCollector and
   calls `PivSession.AuthenticateManagementKey(true)` for slot writes. In
   Yubico SDK 1.18.3 that method obtains the key only through the collector
   and throws if none is registered — there is no default-key fallback. So a
   card still on the factory-default management key (verified with read-only
   `ykman piv info` on the user's 5.7.4) was prompted for hex.
3. The pilot never hit this because it used the pre-existing 9a key ("reuse"
   path), which never calls `AuthorizeWrite`.

## What changed

| Commit | Contents |
| --- | --- |
| `b00d9e3` | `native-piv/Program.cs`: `AuthorizeWrite` now tries the factory-default management key directly first and falls back to the collector hex dialog only when it is rejected. The generate confirmation dialog now precedes any credential prompt. |
| `3a67ffa` | Enrollment detail copy (`ui/src/main.tsx` + regenerated `src/assets/desktop.js`, one-line bundle diff), README 0.3.1 behavior text, and a pre-existing rustfmt drift fix in `src-tauri/src/lib.rs` that failed the Release gate. |
| `8502d2a` | Version 0.3.1 in `src-tauri/Cargo.toml`, `Cargo.lock`, `src-tauri/tauri.conf.json`, plus dependency advisory clears described below. |
| (this commit) | This handoff document. |

Behavior matrix after 0.3.1:

| Card state | Slot write (create/import/delete) prompt |
| --- | --- |
| Factory-default management key | No prompt; default key authenticates silently (pre-0.3.0 behavior restored). |
| PIN-protected management key | PIN prompt; key read from PIN-protected metadata (unchanged). |
| Custom unprotected management key | Hex dialog; note the failed automatic default attempt consumes one management-key retry before the dialog appears, mirroring ykman's behavior. |

Security boundaries preserved: the default-key constant lives only in the
native helper, `scripts/piv-security.test.mjs` still passes (all 4 tests,
including the ban on `DEFAULT_YUBIKEY_MANAGEMENT_KEY` in Rust sources), and no
credentials cross the Tauri boundary.

## Dependency advisories cleared (gate-forced)

`cargo audit` failed the first Release build with 14 vulnerabilities that
entered the advisory DB after the 0.2.0 build (the published 0.3.0 was built
outside the Release pipeline — its installed helper embeds informational
version `1.0.0+042ff75...`). Bumps: shipped tree cookie 0.18.3, h2 0.4.16,
rustls 0.23.46 + rustls-webpki 0.103.17, serde_json 1.0.157, url 2.5.9,
plist 1.11.1 + quick-xml 0.43.0; lab `mock-oidc` rsa 0.9.10 → 0.10.0 with
rand 0.10 `SysRng` and crypto-bigint encoding (three small API migrations).
`cargo audit` now exits clean; 14 warnings (yanked/unsound/unmaintained)
remain allowed, and one low pnpm advisory remains below the high gate.

## Evidence

- Full `scripts/build-installer.ps1 -Mode Release -Online` pipeline green on
  this branch: rustfmt check, cargo test 27 passed / 2 ignored, cargo audit
  0 vulnerabilities, pnpm audit high gate passed (1 low remains), NuGet
  vulnerability audit clean, dependency-lock check clean, NSIS bundle built,
  Defender scan found no threats, CycloneDX `candidate.cdx.json` generated.
- Installer: `OpenBao Certificate Client_0.3.1_x64-setup.exe`
  SHA-256 `ad24932bc214e5f416351b5410bc3eac94d9cf3e08a4c015dc8d0d02a67c94a6`.
- Tag `v0.3.1` on the tip of this branch is published with the installer and
  checksum via the approved non-interactive publisher
  (`%LOCALAPPDATA%/Northlake/Forgejo/Publish-OpenBaoRelease.ps1`) to
  https://git.home.northlake.dev/nicholas/openbao-gui/releases/tag/v0.3.1.

Not performed (left to the owner): clean-VM install/upgrade/uninstall test
(OPERATIONS.md step 3), hardware enrollment test on the user's empty 9a/9d
slots, and Kanidm/portal-side communication.

## Follow-up (0.3.2): ykman transient contention

Reported after 0.3.1 install: "Certificate operation failed: YubiKey Manager
could not inspect the PIV slot (exit 1)". Root cause, reproduced on the user's
machine (2026-12-31 ~02:00 ET):

- The card was healthy and all slots empty; solo `ykman piv keys info` runs
  return the handled "No key stored in slot …" text in under a second.
- When two ykman processes open the YubiKey at once (or the Windows smart card
  subsystem holds the card, e.g. right after insertion), ykman exits 1 with
  `WARNING: Failed opening device` / `ERROR: Failed to connect to YubiKey.`
  — text the empty-slot matchers do not recognize, surfacing as a hard
  inspection error. Reproduced by running `piv certificates export` while six
  `piv keys info` processes ran.
- The desktop could self-collide: the UI refresh issues
  `list_all_personal_certificates` and `list_yubikey_certificates` via
  `Promise.allSettled`, and the enrollment pre-check spawns ykman without
  sharing the `CARD_WRITE` guard used by enrollment/SSH.
- One orphaned ykman process (started 01:07:17, parent not captured, exited on
  its own ~20 min later) was observed during the user's failing session; the
  app's 45-second kill applies to its own spawns, so this one likely lost its
  parent (0.3.0 instance replaced mid-flow). Unresolved, but the retry path
  reduces the window.

Fix (0.3.2, in `certificates.rs`): `run_ykman` now serializes all app ykman
invocations behind a process-wide mutex and retries the transient failure
class up to three attempts with a 1.5-second backoff; `run_ykman_once` keeps
the spawn/45-second-kill behavior unchanged. Timeouts and spawn errors still
fail immediately. A regression test classifies the observed texts. Immediate
user-side workarounds on 0.3.1: wait a few seconds after inserting the card
and retry; don't click during a refresh.

Side observations for the owner (no action taken): `CurrentUser\My` holds
five certificates associated with the Microsoft Smart Card Key Storage
Provider — the pilot leaf `E6A148…` (container on the deleted 9a pilot key)
and four DoD CAC certificates whose card is not inserted. They were proven
not to block ykman, but they can cause "insert smart card" waits in other
apps; cleanup is the owner's decision. The `Northlake-PIV-Leaf-Renewal`
scheduled task (next run 12:18 ET) will report "Missing Windows smart-card
association" for the stale pilot leaf.

## Desktop roadmap follow-up (after v0.3.2)

The branch now includes centered startup progress and Retry for failed Windows
Personal inventory, plus a separate native-confirmed **Delete private key**
action. The deletion command checks device support, requires the user to review
the card serial and slot public-key fingerprint, authorizes the write, rechecks
the public key on the same session, and verifies that slot metadata is absent.
It works on key-only slots and leaves any certificate in place.

The Windows helper build, synthetic desktop smoke tests, PIV security checks,
and Rust workspace tests passed. No card was modified. Use the spare-card
acceptance steps in `docs/OPERATIONS.md` before including this work in a new
release. The v0.3.2 tag still identifies the previously published build.

The next follow-up distinguishes an inserted YubiKey from an empty slot in
enrollment, Inventory, and SSH. During v0.3.2 testing, slot 9a had a valid
client-auth certificate matching its hardware attestation, but Windows Personal
had no matching certificate. The native helper now reports its Windows
smart-card signer failure before requesting a PIN. See `docs/OPERATIONS.md`
for Windows certificate propagation checks.

## v0.3.3 pickup

This release includes both desktop roadmap items, the empty-slot and Windows
identity diagnostics, and connect-time PIN prompts by default for managed
Windows OpenSSH hosts. The installer includes `Enable-PivSsh.ps1`; use 9a
for a shared sign-in key or 9d for a dedicated enrolled SSH key. The app's
slot selector does not edit the managed host block. Old managed 9a blocks
that point to the upgraded executable also prompt; `-ManualUnlock` writes
the explicit read-only check. The hook verifies that the live agent offers
the selected signed identity before enabling authentication.

The offline Windows hook checks cover default prompting, both slots, manual
mode, failure, and unrelated hosts. Real PIN/SSH and spare-card deletion
acceptance remain separate hardware checks.

### Post-release SSH issuer and PIN follow-up

The live issuer's TLS request advertised only the dedicated Northlake PIV
Pilot Client CA. The current 9a certificate chains to Northlake Identity
Issuing CA 01 instead. An archived pilot certificate was issued by the
correct CA, but its public key does not match the current 9a key. The
Windows association repair was valid; it could not make an ineligible
certificate acceptable to the issuer. Preserve the dedicated trust policy
and provision the correct client certificate for the selected slot.

The masked SSH PIN dialog is WinForms owned by the helper. Replacing it
with provider-owned Windows smart-card UI requires hardware validation:
confirm that a previously cached PIN cannot start a new window without
a fresh approval and that subsequent agent requests cannot display UI.

### v0.3.4: dedicated pilot enrollment

The SSH tab enrolls 9d using the pinned pilot client CA. The dedicated
OpenBao role and ACL are under `ops/openbao/`; attach only to the approved
OIDC identity. The client checks signing access before generating a key,
checks the signed public key and exact email SAN, links the certificate to
the matching Windows smart-card key, and offers an explicit update of the
managed SSH host block with backup. There is no new general-purpose signing
grant or change to the SSH issuer trust list.

SSH prefers Windows smart-card credential UI, requires the selected cert and
fresh PIN, and offers the old local field only with confirmation when Windows
reports its prompt unavailable. Provider popup, enrollment and SSH sign-in
remain hardware acceptance steps; synthetic tests do not exercise the UI API.

### v0.3.7: provider-owned PIN prompt

The legacy Windows credential picker showed “Error reading smart card” on the
pilot desktop even though Windows CNG can open the linked 9d key. A local
silent CNG signing probe with that exact key returned `NTE_SILENT_CONTEXT`.
SSH unlock now uses an interactive local approval signature with that hardware
key, which delegates PIN entry to the Windows smart-card provider, rather
than asking Windows to enumerate sign-in credentials. Any silent success
requires explicit consent to the direct PIN fallback. Subsequent agent signing
is still silent. Live interactive verification remains pending.

### v0.3.8: VS Code Remote-SSH forwarding

The v0.3.7 pilot authenticated to `piv-oci1` and started the VS Code remote
server, but the PTY-only SSH certificate blocked its tunnel. The new helper
requests `X-PIV-Forwarding: tcp-v1`; older helpers still receive PTY-only
certificates. The issuer and client validate the forwarding extension.

Both OCI pilot hosts were configured and checked before enabling the OpenBao
signing role: the pilot logins can forward only to `127.0.0.1` TCP ports, with
remote and Unix-socket forwarding disabled. The recovery account keeps its
existing settings. Install the new client and start a fresh SSH unlock window
to get a new certificate with the extension. No card re-enrollment is needed.

### v0.3.9: PIV prompt and policy options

The user confirmed VS Code worked after reinstalling v0.3.8 with the updated
native helper. Setup now stops if a live helper prevents replacement. New
dedicated SSH keys default to Touch Never, with Cached and Always available.
PIN Once and RSA-2048 remain required. The SSH helper requests one interactive
Windows provider signature without its former silent probe or custom PIN
fallback. Card provisioning still uses the SDK PIN dialog where needed and
prompts for the PIN before a touch-required CSR signature. Card-only removal
in 9d is explicit and independent of revocation. Verify the Windows PIN and
touch sequence on hardware before replacing a working key.

## Suggested pickup for the primary chat

1. Review the three code commits (small; the bundle diff is a single line).
2. Merge into `feature/piv-ssh-enrollment` (fast-forward if your workspace
   has not moved past 95876ea, otherwise merge and re-run
   `build-installer.ps1 -Mode Release -Online`).
3. Your uncommitted `ui/smoke.mjs` edits in your workspace are independent of
   these commits and remain intact.
4. Consider follow-ups: retire the remaining low pnpm advisory, and a UI hint
   on the SSH tab pointing new users to mTLS enrollment for empty slots.
