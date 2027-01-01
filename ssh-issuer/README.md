# Issue OpenSSH certificates from an attested PIV key

Choose 9a for a shared identity or 9d for a separate SSH identity. With 9d the existing 9a web certificate stays intact. Each SSH identity needs its own X.509 client certificate in the chosen slot and its matching smart-card provider in Windows. The issuer checks the TLS key against that slot's attestation. Provision renewal separately for the new CSR. Verify Windows can sign with 9d before switching aliases. SSH reuses the P-256 or RSA-2048 private key on the card. OpenSSH has its own certificate format. The two Windows files are public data. No SSH signing token or CA private key belongs on a desktop.

## Trust and prerequisites

- Use a genuine YubiKey with its original F9 attestation key, metadata support and PIV enabled. During mTLS enrollment choose slot 9a or empty 9d, ECC P-256 and **PIN Once**. Touch policy is displayed at key creation. Never touch means an unlocked agent can sign silently. Always touch will still ask for each signature. Imported keys, missing attestation, other slots and other PIN policies fail. Do not overwrite an existing key to change policy.
- First issue an mTLS leaf with explicit client-auth EKU and exactly one verified email SAN. Windows must expose that leaf with its private key via Current User → Personal. Check certificate propagation and the smart-card minidriver if unavailable. No private key import is needed.
- Require a dedicated client CA with immutable, verified email SANs. Never allow the requester to set another identity. Group membership, Unix names, primary addresses and account lifecycle must be controlled by trusted administrators.
- Use a **dedicated Ed25519 SSH user CA**. No desktop or user policy may call the signing role directly. Anyone able to sign arbitrary keys under this CA can bypass hardware controls. Never enable another user-accessible signing role on the same CA.
- The issuer verifies a client-authenticated TLS handshake and matches the TLS public key against the PIV statement, validates the F9 factory chain against supplied Yubico PIV roots, and checks the signed slot, policy and curve. It derives the signer request from the verified certificate. The client cannot select a principal or provide an independent SSH key. The statement is static evidence of origin. TLS proves fresh access to the same private key. This does not attest a new PIN entry for each SSH operation.

## OpenBao

Follow the [signed SSH user certificate guide](https://openbao.org/docs/secrets/ssh/signed-ssh-certificates/). Create a separate SSH mount with an Ed25519 CA, verify the public key out of band, and use a user-only CA role with an explicit principal allowlist, five-hour maximum TTL and 45-minute default TTL, no host signing, no critical options and no default extensions. Allow `permit-pty` and, after applying the host restrictions below, `permit-port-forwarding`. A v0.3.8 or later client asks for both extensions; older agents still receive PTY-only certificates. The client and issuer reject other extensions and lifetimes over five hours plus up to one minute of backdating. Keep clocks synchronized. The signer calls only the sign endpoint. Scope a renewable agent-managed token to this one policy, mounted as a readable file for the issuer service account only:

```hcl
path "ssh-piv/sign/desktop" {
  capabilities = ["update"]
}
```

The issuer is a trusted server-side component. Run it independently from the desktop under an unprivileged account on a private network. Do not put it behind a TLS-terminating proxy. Trust only the intended client issuer in ClientCA. Supply PEM CA bundles for HTTPS and genuine production Yubico PIV factory chains. Include the corresponding intermediates for newer devices. Never use general Web PKI or your homelab CA as PIVRoots. Check [Yubico attestation guidance](https://developers.yubico.com/PIV/Introduction/PIV_attestation.html) and firmware advisories before admitting a device. Device proof may contain identifying information. Keep request bodies out of logs.

Build from this directory with go test ./... and go build -mod=readonly -o piv-issuer . . Start with ./piv-issuer /etc/piv-issuer/config.json. All paths below are examples. Use a private HTTPS name trusted by Windows with a server certificate valid for that name.

```json
{
  "Listen": ":8443",
  "ServerCertificate": "/etc/piv-issuer/tls-chain.pem",
  "ServerKey": "/etc/piv-issuer/tls.key",
  "ClientCA": "/etc/piv-issuer/mtls-issuer.pem",
  "PIVRoots": "/etc/piv-issuer/yubico-piv-roots.pem",
  "PIVIntermediates": "/etc/piv-issuer/yubico-piv-intermediates.pem",
  "SSHCA": "/etc/piv-issuer/user-ca.pub",
  "SignURL": "https://bao.example.test/v1/ssh-piv/sign/desktop",
  "BaoCA": "/etc/piv-issuer/bao-https-ca.pem",
  "TokenFile": "/run/piv-issuer/token",
  "Kanidm": {
    "URL": "https://idm.example.test",
    "CA": "/etc/piv-issuer/kanidm-ca.pem",
    "TokenFile": "/run/piv-issuer/kanidm-readonly",
    "GroupUUID": "11111111-1111-4111-8111-111111111111"
  }
}
```

Omit PIVIntermediates only for a device directly signed by the configured factory root. The public CA file is one OpenSSH ssh-ed25519 line. Keep deployment files and tokens outside this checkout.

## Windows pilot

Use [Kanidm group enforcement and automatic renewal](RENEWAL.md) for the service permissions, one-time setup, verification and rollback. Use the managed Windows hook instead of the static client block below when enrolling on demand.

The preview ships with issuance off. On Windows, use elevated 64-bit PowerShell once with the verified **public** CA and your real HTTPS endpoint. The desktop never needs the service credential.

```powershell
$policyPath = 'HKLM:\SOFTWARE\Northlake\PivIssuer'
New-Item -Path $policyPath -Force | Out-Null
New-ItemProperty -Path $policyPath -Name Endpoint -PropertyType String -Value 'https://issuer.example.test:8443/v1/enroll' -Force
New-ItemProperty -Path $policyPath -Name CA -PropertyType String -Value (Get-Content ./user-ca.pub -Raw).Trim() -Force
```

Reopen **SSH keys** or check the saved certificate. If the registry key is absent the build uses src-tauri/resources/ssh-issuer.json (endpoint and ca). Blank values retain legacy public-key export. Do not register raw keys for restricted accounts. Click **Request SSH certificate**, confirm the origin in the native dialog, and approve the card prompt. The issuer submits the request to OpenBao. The desktop verifies the CA signature, time window, key, user certificate type, single principal and permissions before saving. Renew explicitly before expiration. An expired or mismatched file cannot pass the certificate test. New issuance can still replace it. mTLS renewal with the same key leaves the SSH key unchanged. Existing SSH credentials have their own expiration.

Use the [tray agent setup](RENEWAL.md#windows--explicit-ssh-window-030).
The issuer accepts only fixed-window client requests and still verifies live
membership, device attestation and client TLS. The desktop requests a single
five-hour certificate. No background renewal is permitted by the client.

## SSH host pilot

Keep a console recovery path. On a disposable host install the dedicated CA public key as a root-owned file. Example for an existing non-root pilot account:

```sshconfig
Match User pilot
    AuthenticationMethods publickey
    PubkeyAuthentication yes
    PubkeyAcceptedAlgorithms ecdsa-sha2-nistp256-cert-v01@openssh.com
    TrustedUserCAKeys /etc/ssh/piv-user-ca.pub
    AuthorizedKeysCommand none
    AuthorizedKeysFile none
    AuthorizedPrincipalsFile none
    AuthorizedPrincipalsCommand none
    AllowTcpForwarding local
    PermitOpen 127.0.0.1:*
    PermitListen none
    AllowStreamLocalForwarding no
    PasswordAuthentication no
    KbdInteractiveAuthentication no
    AllowAgentForwarding no
Match all
```

Set these forwarding limits for the pilot account on every host that trusts
the pilot CA **before** authorizing the forwarding extension at the issuer.
This supports VS Code Remote-SSH's tunnel to its remote server on IPv4
loopback, including its dynamic port. It does not permit forwarding to other
machines, remote listening, or Unix socket forwarding. It does allow tunnels
to any IPv4 loopback TCP port the account can reach on those hosts.

Check sshd -t and inspect sshd -T -C user=pilot,host=pilot1.example.test,addr=192.0.2.10 with real connection parameters before reloading. Review include order and other matching rules. Verify that the ordinary Kanidm SSH key, an unrelated software key, an expired certificate and a wrong principal are rejected. Keep the original console session until you verify access. The host trusts the issuer to enforce hardware origin. It needs only the CA public key once, no user key list or reader. Existing hosts stay unchanged until explicitly configured.

Use the desktop two-host check on two trusted known_hosts entries. Certificate mode offers only the certificate algorithm and matching agent identity. Test from a fresh agent session, count PINs separately from touches, remove the card and try a fresh connection. Expect authentication failure without the card. Enrollment mTLS and the SSH agent can prompt separately. One PIN per agent session requires a hardware pilot. No service is contacted for certificate verification on each SSH login.

Removing membership stops new certificates once the directory replica reflects the change. Revoke mTLS through the PKI separately. Already signed credentials can work through expiry unless blocked via OpenSSH revocation. Close active sessions separately. Keep the CA private key in OpenBao. Rotate the agent token and restrict issuer network access. During an issuer outage valid certificates still work. A lost card requires revocation and enrollment of a replacement key.

## Test boundaries

The checked-in vector contains synthetic public data only. The issuer tests generate disposable X.509 chains, send proof through the HTTP handler with a synthetic verified TLS chain, exercise the signing adapter against an in-process test endpoint, and reject invalid credentials. The Rust desktop tests verify a public fixture issued by the Go test CA. These checks do not exercise a hardware key, a live OpenBao role or real host login.
