# Recovery and release checklist

## Interrupted PIV enrollment

Keep the same card connected. Sign in again if needed, refresh **YubiKey**, and check the slot, policy, profile and identity. Stop if inventory fails. Compare with the issuer's record using the issuance time and serial.

| What you see | Action |
| --- | --- |
| Empty slot confirmed | Start enrollment after confirming the intended card. |
| Key only | Check the OpenBao PKI mount for an outstanding serial. Ask the issuer to revoke any superseded certificate. Select **Resume** on the original profile and approve use of the existing key. |
| Certificate present | Verify the serial, dates and subject. Test mTLS before deciding whether to renew. A disconnect can occur after a successful import. |
| Certificate without a key, or unexpected key | Stop and identify the original card. Consult the issuer before replacing anything. |
| PIN blocked | Stop PIN attempts. Follow the card custodian's PUK recovery procedure. Resetting PIV destroys keys. |

Resume creates a fresh CSR. It cannot replay a prior response. An application restart loses the in-memory transaction. A slot with only a key can also predate the app. Check the device physically because inventory cannot establish the provenance of a key without a certificate. Keep other card management tools closed during enrollment.

For private-key deletion acceptance, use a spare YubiKey and disposable keys.
Verify that cancel preserves the key, an unsupported card refuses the operation,
and a card removed during confirmation cannot complete the deletion. Check both a
key-only slot and one with a certificate: after approval and management
authentication, Inventory should report no private key and the certificate
should remain in place. After an interruption during deletion, refresh the same
card before deciding whether to retry. Verify separately that certificate
removal still leaves its private key in place.

## SSH unlock after PIV enrollment

An occupied slot with a certificate does not guarantee Windows can use that
key. SSH unlock needs the matching client certificate in **Current User →
Personal**, linked to the Microsoft Smart Card Key Storage Provider. If it is
missing after enrollment, reinsert the same card and allow Windows certificate
propagation to run. Then check the certificate and its private-key association
in `certmgr.msc`. A manually imported public certificate alone does not create
the association. Do not regenerate the slot key just to repair the Windows
association.

If the connection fails after PIN entry, distinguish reachability from mutual
TLS. The issuer can close a reachable connection before returning an HTTP
response when it does not trust the slot's client certificate. Compare that
certificate's issuer with the client CA requested in the TLS handshake. A
normal browser mTLS certificate is not necessarily issued by the dedicated
SSH client CA. Have the administrator issue the appropriate client
certificate for the existing hardware key, or provision a dedicated SSH
identity in 9d to leave the 9a web certificate in place.

From v0.3.4, sign in with the approved pilot account and choose **SSH →
9d · Dedicated SSH key → Enroll dedicated SSH key**. Keep 9a for web sign-in.
If Windows linking needs to be retried, reinsert the card and use
**Link certificate to Windows**. Then choose **Use 9d for configured SSH
hosts** to back up and update the existing OpenBao-managed block; it preserves
aliases and host pins. Renew from the same SSH tab to reuse a key already
certified by the dedicated CA.

SSH unlock opens the Windows smart-card provider for the selected slot and
requests one interactive local approval signature in a fresh helper process.
The provider owns PIN entry and caching; OpenBao verifies the result against
the selected certificate. There is no preliminary silent signature or OpenBao
SSH PIN fallback. Cancelling never opens an approval window. Provisioning and
management operations that use the YubiKey SDK still use its local PIN or
management-key dialog.

New desktop mTLS and dedicated SSH keys default to PIN Once and Touch Never.
Dedicated SSH supports Never, Cached and Always for touch; its issuer requires
PIN Once. Cached is fixed at 15 seconds by YubiKey firmware. With Always,
certificate requests, TLS and SSH authentication can involve separate hardware
signatures and touches. A certificate renewal does not change the key's policies.
For a slot 9d certificate, card-only removal is separate from server revocation
and leaves the private key and any Windows certificate copy in place.

If the card is lost, revoke the certificate through your issuer and remove its SSH public key from Kanidm separately. Check propagation on enrolled hosts and close existing sessions. Keep a spare enrolled card and an independent administrator access path. Back up deployment configuration, public roots, serials and verified installer hashes. Replace lost non-exportable keys by re-enrolling.

## Windows release candidate

1. Use a clean checkout and clean target/release/bundle/nsis folder. Install the build prerequisites plus cargo-audit, Syft and enabled Microsoft Defender. Allow access to advisory feeds. Run ./scripts/build-installer.ps1 -Mode Release -Online in PowerShell 7. Preview builds are for local testing.
2. Check configuration, locked builds, tests, dependency audits, installer scan, SHA-256 and candidate.cdx.json. The CycloneDX inventory covers staged lockfiles, helper and installer as detected by Syft. Review coverage before distribution. A failed gate requires a fresh clean build.
3. On a disposable standard-user Windows VM, verify the hash sent through a separate trusted channel with Get-FileHash -Algorithm SHA256. Stop on mismatch. Test install, upgrade, start, trust review, authentication, enrollment, removal and uninstall. Keep the previous verified installer for rollback. Recheck the Current User stores after uninstall.
4. Before releasing a new root, test with both roots while the old HTTPS path works. Verify the new fingerprint independently and test a new leaf. Retire the old root only after clients migrate. Restore the previous trust configuration if the pilot fails.
5. Review draft artifacts and record the scan result, dependency reports, hardware pilot and VM evidence. The installer is unsigned. A checksum authenticates bytes only when the expected hash comes from a trusted source. Hold publication until all applicable gates in TESTING.md pass.
