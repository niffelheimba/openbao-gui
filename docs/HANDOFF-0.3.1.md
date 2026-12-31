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

## Suggested pickup for the primary chat

1. Review the three code commits (small; the bundle diff is a single line).
2. Merge into `feature/piv-ssh-enrollment` (fast-forward if your workspace
   has not moved past 95876ea, otherwise merge and re-run
   `build-installer.ps1 -Mode Release -Online`).
3. Your uncommitted `ui/smoke.mjs` edits in your workspace are independent of
   these commits and remain intact.
4. Consider follow-ups: retire the remaining low pnpm advisory, and a UI hint
   on the SSH tab pointing new users to mTLS enrollment for empty slots.
