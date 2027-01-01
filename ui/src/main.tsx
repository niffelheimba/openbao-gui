import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck,
  Monitor,
  KeyRound,
  Settings,
  RefreshCw,
  Usb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { SSHAccess } from "./ssh";
import { inventory } from "./lifecycle";
import "./ssh.css";

const { invoke } = window.__TAURI__.core;
const pages = [
  ["mTLS", Monitor],
  ["SSH", KeyRound],
  ["Inventory", Usb],
  ["Trust", ShieldCheck],
  ["Settings", Settings],
];
const slots = ["9a", "9c", "9d", "9e"];
function Choice({ title, value, set, items }) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {items.map((i) => (
          <option key={i}>{i}</option>
        ))}
      </select>
    </label>
  );
}
function Section({ title, detail, children }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {detail && <CardDescription>{detail}</CardDescription>}
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}
function App() {
  const [state, set] = useState(null),
    [page, go] = useState("mTLS"),
    [destination, chooseStore] = useState("Windows"),
    [message, say] = useState(""),
    [pending, wait] = useState(false),
    [busy, lock] = useState(false);
  const [slot, selectSlot] = useState("9a"),
    [algorithm, algo] = useState("eccp256"),
    [pinPolicy, pin] = useState("once"),
    [touchPolicy, touch] = useState("never");
  const [sshChoice, setSshChoice] = useState("9a");
  const [sshTouchPolicy, setSshTouchPolicy] = useState("never");
  const generation = useRef(0),
    active = useRef(false);
  async function refresh() {
    const id = ++generation.current;
    set((previous) => previous?.loadError !== undefined ? null : previous);
    try {
      const status = await invoke("get_app_status");
      if (id !== generation.current) return;
      set((previous) => previous?.status ? { ...previous, status } : previous);
      if (!status.session) say((previous) => previous === "Signed in." ? "" : previous);
      const [roots, personal, card, profiles] = await Promise.allSettled([
        invoke("list_embedded_roots"),
        invoke("list_all_personal_certificates"),
        invoke("list_yubikey_certificates"),
        status.session
          ? invoke("list_certificate_status")
          : Promise.resolve([]),
      ]);
      if (id !== generation.current) return;
      const next = {
        status,
        roots: roots.value || [],
        personal: personal.value || [],
        card: card.value || [],
        index: new Map(
          (profiles.value || []).map((p) => [p.profileId, p.certificates]),
        ),
        errors: [roots, personal, card, profiles].map((v) =>
          v.status === "rejected" ? String(v.reason) : "",
        ),
      };
      // A missing YubiKey is normal; keep that error in the card view.
      set((previous) =>
        !previous?.status && personal.status === "rejected"
          ? { loadError: String(personal.reason) }
          : next,
      );
    } catch (e) {
      if (id === generation.current) {
        set({ loadError: String(e) });
      }
    }
  }
  useEffect(() => {
    let closed = false;
    const sub = window.__TAURI__.event.listen("session-changed", () => {
      if (!closed) refresh();
    });
    refresh();
    return () => {
      closed = true;
      sub.then((f) => f());
    };
  }, []);
  async function run(task, notice = "Working…") {
    if (active.current) return;
    active.current = true;
    lock(true);
    say(notice);
    try {
      say((await task()) || "Done.");
    } catch (e) {
      say(String(e));
    } finally {
      await refresh();
      active.current = false;
      lock(false);
    }
  }
  if (!state || state.loadError !== undefined)
    return (
      <main className="grid min-h-dvh place-content-center gap-3 text-center">
        {state ? (
          <>
            <p role="alert">Could not load certificate stores. {state.loadError}</p>
            <Button className="justify-self-center" onClick={refresh}>Retry</Button>
          </>
        ) : (
          <>
            <p id="startup-progress-label">Opening certificate stores…</p>
            <progress
              className="h-2 w-56 justify-self-center accent-current"
              aria-labelledby="startup-progress-label"
            />
          </>
        )}
      </main>
    );
  const { status, roots, personal, card, index, errors } = state;
  const session = status.session;
  const helpers = inventory(status, index);
  const sshSlot = card.find((s) => s.slot === sshChoice);
  const ssh = sshSlot?.sshPublicKey;
  const profiles = (status.profiles || []).filter((profile) => !profile.ssh_piv);
  const sshProfile = (status.profiles || []).find((profile) => profile.ssh_piv);
  const chosen = card.find((s) => s.slot === slot);
  function request(profile, existing = null) {
    const dedicated = Boolean(profile.ssh_piv);
    const target = dedicated ? "9d" : (existing?.slot || slot);
    const keyAlgorithm = dedicated ? "rsa2048" : algorithm;
    const usePinPolicy = dedicated ? "once" : pinPolicy;
    const useTouchPolicy = dedicated ? sshTouchPolicy : touchPolicy;
    if (
      !confirm(
        existing
          ? existing.certificate
            ? "Reuse the key in " +
              target +
              " and replace certificate " +
              existing.certificate.serialNumber +
              "?"
            : "Resume with the existing key in " +
              target +
              " for " +
              profile.label +
              "? This sends a new request. Check OpenBao for an earlier issuance first."
          : "Generate a new " +
              keyAlgorithm +
              " key in " +
              target +
              "? PIN " +
              usePinPolicy +
              ", touch " +
              useTouchPolicy +
              ". Interrupted issuance may leave a key on the card.",
      )
    )
      return;
    run(async () => {
      let out;
      try {
        out = await invoke("issue_yubikey_certificate", {
          request: {
            profileId: profile.id,
            slot: target,
            algorithm: keyAlgorithm,
            pinPolicy: usePinPolicy,
            touchPolicy: useTouchPolicy,
            replaceExisting: !!existing,
            expectedThumbprint: existing?.certificate?.thumbprint ?? null,
          },
        });
      } catch (error) {
        return (
          String(error) +
          " · Check slot " +
          target +
          " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key."
        );
      }
      return (
        "Imported " + out.thumbprint + " · " + (out.warnings || []).join(" ")
      );
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  const primary = [];
  const other = [];
  for (const c of personal) {
    const origin = helpers.inventoryOrigin(c);
    if (origin) primary.push({ c, origin });
    else other.push(c);
  }

  function cert(c, device = null, origin = null) {
    const mount = helpers.pkiMountForCertificate(c);
    const managed = helpers.isAppManageableCertificate(c) &&
      (device || (origin && origin !== "Self-issued"));
    const lifecycle = helpers.certificateLifecycle(c);
    const stateLabel = !device && (lifecycle.className === "neutral" || (!managed && !helpers.isExpired(c)))
      ? "Valid"
      : lifecycle.label;
    const expired = helpers.isExpired(c);
    const readiness = helpers.tlsReadiness(c);
    const matches = helpers.matchingConfiguredProfiles(c);
    const localOnly = !device && !managed && expired;
    function removeFrom9d() {
      if (!confirm("Remove this certificate from the YubiKey only? The private key and any Windows copy remain. This does not revoke the certificate.")) return;
      run(async () => {
        await invoke("remove_yubikey_certificate", {
          request: { slot: device.slot, serialNumber: c.serialNumber, thumbprint: c.thumbprint, pkiMount: null, revoke: false },
        });
        return "Certificate removed from slot 9d. The key remains and the certificate was not revoked.";
      }, "Confirm the certificate in the Windows dialog.");
    }
    function remove() {
      if (
        !confirm(
          localOnly
            ? "Remove this expired local Windows copy only?"
            : "Revoke " +
                c.serialNumber +
                " at " +
                mount +
                " and remove the certificate? SSH access remains active. " +
                (device ? "The key remains in slot " + device.slot + "." : ""),
        )
      )
        return;
      run(async () => {
        if (device)
          await invoke("remove_yubikey_certificate", {
            request: {
              slot: device.slot,
              serialNumber: c.serialNumber,
              pkiMount: mount,
            },
          });
        else
          await invoke("remove_personal_certificate", {
            request: {
              thumbprint: c.thumbprint,
              serialNumber: localOnly ? "" : c.serialNumber,
              pkiMount: localOnly ? null : mount,
              revoke: !localOnly,
            },
          });
        return localOnly
          ? "Local copy removed."
          : "Revoked and removed. SSH permissions are unchanged.";
      });
    }
    return (
      <article key={c.thumbprint}>
        <div className="cert-heading">
          <strong>{c.simpleName || c.subject || c.thumbprint}</strong>
          {origin && <span>{origin}</span>}
        </div>
        <p>
          {stateLabel} · {readiness.label}{" "}
          {helpers.expiringSoon(c) && "· Expires soon"}
        </p>
        <p>
          {helpers.certificatePurpose(c)} ·{" "}
          {c.hasPrivateKey ? "Private key available" : "Certificate only"}
        </p>
        <p>Expires {helpers.formatCertificateDate(c.notAfter)}</p>
        {(device || (origin && origin !== "Self-issued")) && (
          <p>{helpers.configuredProfileLabel(c)}</p>
        )}
        {readiness.message && <p role="alert">{readiness.message}</p>}
        <details>
          <summary>Certificate details</summary>
          <p>{c.subject}</p>
          <p>Issuer · {c.issuer}</p>
          <p>Serial · {c.serialNumber}</p>
          <p>{c.thumbprint}</p>
          <p>{[...(c.emailNames || []), ...(c.dnsNames || [])].join(", ")}</p>
        </details>
        <div className="flex flex-wrap gap-2">
          {device?.slot === "9d" && (
            <Button variant="outline" onClick={removeFrom9d}>Remove certificate from 9d only</Button>
          )}
          {device &&
            managed &&
            device.hasPrivateKey &&
            matches.map((p) => (
              <Button
                key={p.id}
                disabled={!session}
                onClick={() => request(p, device)}
              >
                Renew {p.label}
              </Button>
            ))}
          {(managed || localOnly) && (
            <Button
              variant="destructive"
              disabled={!localOnly && (!session || !mount)}
              onClick={remove}
            >
              {localOnly ? "Remove expired copy" : "Revoke and remove"}
            </Button>
          )}
        </div>
      </article>
    );
  }
  async function login() {
    if (pending) {
      try {
        await invoke("cancel_login");
      } catch (e) {
        say(String(e));
      }
      return;
    }
    wait(true);
    say("Finish sign-in in your browser.");
    try {
      const session = await invoke("login");
      set((previous) => previous?.status
        ? { ...previous, status: { ...previous.status, session } }
        : previous);
      say("Signed in.");
    } catch (e) {
      say(String(e));
    } finally {
      wait(false);
      await refresh();
    }
  }
  return (
    <main>
      <header className="flex justify-between items-center gap-3">
        <div>
          <small>{status.deploymentName}</small>
          <h1>Certificates</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            title="Refresh inventory"
            aria-label="Refresh inventory"
            variant="outline"
            disabled={busy || pending}
            onClick={refresh}
          >
            <RefreshCw size={16} />
          </Button>
          <Button
            disabled={busy || !status.configured}
            onClick={() =>
              session
                ? run(async () => {
                    await invoke("logout");
                    return "Signed out.";
                  })
                : login()
            }
          >
            {pending ? "Cancel" : session ? "Sign out" : "Sign in"}
          </Button>
        </div>
      </header>
      <p>
        {session
          ? session.identity +
            " · Session expires " +
            new Date(session.expiresAt * 1000).toLocaleString()
          : "Sign in to request or revoke mTLS certificates."}
      </p>
      {!status.configured && <p role="alert">{status.configurationMessage}</p>}
      <nav className="flex flex-wrap gap-1">
        {pages.map(([name, Icon]) => (
          <Button
            key={name}
            variant={page === name ? "default" : "ghost"}
            aria-pressed={page === name}
            onClick={() => go(name)}
          >
            <Icon size={15} />
            {name}
          </Button>
        ))}
      </nav>
      {message && <p role="status">{message}</p>}
      <fieldset disabled={busy || pending}>
        {page === "mTLS" && (
          <>
            <Section
              title={(status.deploymentName || "Northlake") + " mTLS"}
              detail="Choose where to create the private key for browser and client authentication."
            >
              <div role="group" aria-label="Private key location" className="key-location">
                <Button aria-pressed={destination === "Windows"}
                  variant={destination === "Windows" ? "default" : "outline"}
                  onClick={() => chooseStore("Windows")}><Monitor size={16}/> Windows</Button>
                <Button aria-pressed={destination === "YubiKey"}
                  variant={destination === "YubiKey" ? "default" : "outline"}
                  onClick={() => chooseStore("YubiKey")}><Usb size={16}/> YubiKey PIV</Button>
              </div>
              <p className="text-sm text-muted-foreground">
                {destination === "Windows"
                  ? "This PC only. Windows keeps the key in your user account."
                  : "Portable. The YubiKey must be connected to use the certificate."}
                {" "}Each request creates a separate certificate. The private key stays where it was created.
              </p>
            </Section>
            {destination === "Windows" ? (
            <Section
              title="Windows personal store"
              detail="Use this Windows account on this PC. The private key stays in the Windows software key store."
            >
              {errors[3] && <p role="alert">{errors[3]}</p>}
              {!profiles.length && <p>No profiles configured.</p>}
              {profiles.map((p) => {
                const list = index.get(p.id) || [];
                return (
                  <article key={p.id}>
                    <strong>{p.label}</strong>
                    <p>{p.description}</p>
                    <p>
                      {list.length} installed ·{" "}
                      {list.filter(helpers.isExpired).length} expired
                    </p>
                    <Button
                      disabled={!session || !!errors[3]}
                      onClick={() => {
                        if (
                          confirm(
                            list.length
                              ? "Issue a replacement? Verify it before removing the old certificate."
                              : "Generate a Windows key and request this certificate?",
                          )
                        )
                          run(async () => {
                            const out = await invoke("issue_certificate", {
                              profileId: p.id,
                              replaceExisting: list.length > 0,
                            });
                            return (
                              "Installed " +
                              out.thumbprint +
                              " " +
                              (out.warnings || []).join(" ")
                            );
                          });
                      }}
                    >
                      {list.length ? "Replace in Windows" : "Install in Windows"}
                    </Button>
                  </article>
                );
              })}
            </Section>
            ) : (
            <Section
              title="YubiKey PIV enrollment"
              detail="Create a key on the card or reuse an existing key. If the card flashes, touch it. Slot writes use the card management key: factory-default and PIN-protected cards need no extra entry; only a custom key asks for hex in the native dialog."
              >
                {errors[2] && <p role="alert">{errors[2]}</p>}
                {chosen && !chosen.hasPrivateKey && !chosen.certificate && (
                  <p role="status">YubiKey connected. Slot {slot} is empty. The selected certificate profile determines which services can use it.</p>
                )}
              <div className="grid grid-cols-2 gap-3">
                <Choice
                  title="Slot"
                  value={slot}
                  set={selectSlot}
                  items={slots}
                />
                <fieldset
                  disabled={
                    !chosen || chosen.hasPrivateKey || !!chosen.certificate
                  }
                  className="col-span-2 grid grid-cols-2 gap-3"
                >
                  <legend className="mb-2 text-sm font-medium">
                    New key settings
                  </legend>
                  <Choice
                    title="Algorithm"
                    value={algorithm}
                    set={algo}
                    items={[
                      "eccp256",
                      "eccp384",
                      "rsa2048",
                      "rsa3072",
                      "rsa4096",
                    ]}
                  />
                  <Choice
                    title="PIN policy"
                    value={pinPolicy}
                    set={pin}
                    items={["once", "always", "default", "never"]}
                  />
                  <Choice
                    title="Touch policy"
                    value={touchPolicy}
                    set={touch}
                    items={["never", "cached", "always", "default"]}
                  />
                </fieldset>
              </div>
              {slot === "9a" && chosen?.hasPrivateKey && (
                <p className="text-sm text-muted-foreground">
                  SSH can also use slot 9a. Renewing with the same key preserves its fingerprint.
                  For a separate browser identity, choose Windows or an unused compatible slot.
                </p>
              )}
              {slot !== "9a" && (
                <p role="alert">
                  9a is the authentication slot. Other slots may not appear in browser certificate choosers.
                </p>
              )}
              {!chosen?.hasPrivateKey && !chosen?.certificate && touchPolicy === "never" && (
                <p>While the card is unlocked, apps can use this key without a touch.</p>
              )}
              {!chosen?.hasPrivateKey && pinPolicy === "never" && (
                <p role="alert">This permits use without PIN verification.</p>
              )}
              {chosen && (chosen.hasPrivateKey || chosen.certificate) && (
                <p>
                  Existing key policies stay unchanged. Renew installed
                  certificates below.
                </p>
              )}
              {chosen?.hasPrivateKey && !chosen.certificate && (
                <p
                  role="alert"
                  className="rounded-md border border-amber-500/50 p-3 text-sm"
                >
                  Interrupted enrollment or key-only slot. Check OpenBao for a
                  certificate already issued before retrying. Verify the card
                  and slot before resuming with this existing key. Algorithm,
                  PIN and touch settings apply only to new keys.
                </p>
              )}
              {chosen?.certificate && (
                <div className="slot-summary">
                  <strong>Slot {slot} is occupied</strong>
                  <p>{chosen.certificate.simpleName || chosen.certificate.subject}</p>
                  <p>Existing PIN and touch policies stay with this key. Review it in Inventory before replacing a certificate.</p>
                  <Button variant="outline" onClick={() => go("Inventory")}>View installed certificates</Button>
                </div>
              )}
              {profiles.map((p) => (
                <article key={p.id}>
                  <strong>{p.label}</strong>
                  <p>{p.description}</p>
                  <Button
                    disabled={!session || !chosen || !!chosen.certificate}
                    onClick={() =>
                      request(p, chosen?.hasPrivateKey ? chosen : null)
                    }
                  >
                    {chosen?.hasPrivateKey
                      ? "Resume · Reuse key on "
                      : "Request on "}
                    {slot}
                  </Button>
                </article>
              ))}
            </Section>
            )}
          </>
        )}
        {page === "Inventory" && (
          <>
            <Section
              title="Installed certificates"
              detail="Windows · Current user · Personal"
            >
              {errors[1] ? (
                <p role="alert">{errors[1]}</p>
              ) : !personal.length ? (
                <p>No personal certificates.</p>
              ) : (
                <>
                  <div className="cert-list">
                    <h2 className="cert-label">
                      {status.deploymentName || "OpenBao"} and self-issued
                      <span>{primary.length}</span>
                    </h2>
                    {primary.map(({ c, origin }) => cert(c, null, origin))}
                    {!primary.length && <p>No matching certificates installed.</p>}
                  </div>
                  {other.length > 0 && (
                    <details className="other-certs">
                      <summary>
                        Not managed by this app <span>{other.length}</span>
                      </summary>
                      {other.map((c) => cert(c))}
                    </details>
                  )}
                </>
              )}
            </Section>
            <Section title="On the YubiKey" detail="PIV slots on the connected card">
              {errors[2] && <p role="alert">{errors[2]}</p>}
              {!errors[2] && <p role="status">{card.length ? "YubiKey connected." : "Connect a YubiKey and refresh."}</p>}
              {card.map((s) => (
                <div key={s.slot}>
                  <strong>
                    {s.slot} · {s.label}
                  </strong>
                  <p>
                    {s.hasPrivateKey
                      ? [
                          s.keyAlgorithm,
                          "PIN " + s.pinPolicy,
                          "Touch " + s.touchPolicy,
                        ].join(" · ")
                      : "No private key detected"}
                  </p>
                  {s.certificate ? (
                    cert(s.certificate, s)
                  ) : (
                    <p>No certificate</p>
                  )}
                  {s.hasPrivateKey && (
                    <Button
                      variant="destructive"
                      aria-label={`Delete private key in slot ${s.slot}`}
                      onClick={() => run(async () => {
                        await invoke("delete_yubikey_private_key", { slot: s.slot });
                        return `Private key deleted from slot ${s.slot}. Any stored certificate remains.`;
                      }, "Review the card and slot in the native confirmation dialog.")}
                    >
                      Delete private key
                    </Button>
                  )}
                </div>
              ))}
            </Section>
          </>
        )}
        {page === "SSH" && (
          <Section
            title="SSH access"
             detail="OpenBao-managed Windows SSH hosts prompt for your PIV PIN when you connect while locked. An approved window lasts up to five hours."
          >
            <div className="flex gap-2">
              {["9a", "9d"].map(id => (
                <Button key={id} variant={sshChoice === id ? "default" : "outline"}
                  aria-pressed={sshChoice === id} onClick={() => setSshChoice(id)}>
                  {id === "9a" ? "9a · Shared sign-in key" : "9d · Dedicated SSH key"}
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {sshChoice === "9a"
                ? "Reuse the authentication key in slot 9a for both SSH and web sign-in."
                : "Use a different key and client certificate in slot 9d for SSH. This keeps the SSH identity separate from web sign-in in 9a."}
              {" "}This selector only changes what you view or unlock here. Set the same slot in the Windows SSH setup script to switch your host connections.
            </p>
            {sshChoice === "9d" && sshProfile && sshSlot && !sshSlot.certificate && (
              <div>
                <p>{session ? "This enrolls slot 9d with the dedicated SSH client CA. Slot 9a is kept for web sign-in." : "Sign in with the approved OpenBao pilot account to enroll slot 9d."}</p>
                {!sshSlot.hasPrivateKey && (
                  <fieldset disabled={!session} className="my-3">
                    <legend className="text-sm font-medium">New key settings</legend>
                    <p className="text-sm">Dedicated SSH requires RSA-2048 and PIN Once.</p>
                    <Choice title="Touch policy" value={sshTouchPolicy} set={setSshTouchPolicy}
                      items={["never", "cached", "always"]} />
                    <p className="text-sm">Cached lasts 15 seconds. This setting applies only to a new key.</p>
                  </fieldset>
                )}
                {sshSlot.hasPrivateKey && (
                  <p>Slot 9d has a key but no certificate. Resume with the existing PIN and touch policies.</p>
                )}
                <Button disabled={!session} onClick={() => request(sshProfile, sshSlot.hasPrivateKey ? sshSlot : null)}>
                  {sshSlot.hasPrivateKey ? "Resume dedicated SSH enrollment" : "Enroll dedicated SSH key"}
                </Button>
              </div>
            )}
            {sshChoice === "9d" && sshSlot?.certificate && sshSlot.hasPrivateKey && (
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => run(async () => {
                  await invoke("link_ssh_certificate_to_windows");
                  return "The slot 9d certificate is linked to its YubiKey key in Windows.";
                })}>Link certificate to Windows</Button>
                {sshProfile && <Button variant="outline" disabled={!session} onClick={() => request(sshProfile, sshSlot)}>
                  Renew dedicated SSH certificate
                </Button>}
                {sshProfile && <Button disabled={!session} onClick={() => {
                  if (!confirm("Use slot 9d for the SSH hosts already managed by OpenBao? Your SSH config will be backed up.")) return;
                  run(async () => {
                    await invoke("use_dedicated_ssh_key");
                    return "Your configured OpenBao SSH hosts now use slot 9d. Connect from VS Code to unlock.";
                  });
                }}>Use 9d for configured SSH hosts</Button>}
              </div>
            )}
            {errors[2] ||
              (ssh ? (
                <>
                  <p className="text-sm text-muted-foreground">
                    Current key: PIN {sshSlot?.pinPolicy || "unknown"} · Touch {sshSlot?.touchPolicy || "unknown"}.
                    {sshSlot?.touchPolicy?.toLowerCase() === "cached" && " Touch is cached for 15 seconds."}
                    {" "}New-key defaults never change existing keys.
                  </p>
                  <SSHAccess key={ssh} value={ssh} slot={sshChoice} />
                </>
              ) : (
                <p>
                  {sshSlot && !sshSlot.hasPrivateKey && !sshSlot.certificate
                    ? <>YubiKey connected. Slot {sshChoice} is empty. {sshChoice === "9d" && sshProfile ? "Use the dedicated enrollment above." : "SSH needs a key and a client certificate from the CA your SSH issuer accepts. If no SSH-compatible profile is available, have your administrator provision one before creating a key for SSH."}</>
                    : <>Check slot {sshChoice} in Inventory and refresh. SSH requires a P-256 or RSA-2048 key, its client certificate, and a matching smart-card identity in Windows Personal.</>}
                </p>
              ))}
          </Section>
        )}
        {page === "Trust" && (
          <Section
            title="Trusted roots"
            detail="Verify the SHA-256 fingerprint before trusting a root for this Windows account."
          >
            {errors[0] ||
              (!roots.length
                ? "No embedded roots."
                : roots.map((r) => (
                    <article key={r.id}>
                      <strong>{r.subject}</strong>
                      <p className="font-mono break-all">{r.fingerprint}</p>
                      <p>
                        {r.installed
                          ? "Trusted for this user"
                          : r.machineInstalled
                            ? "Trusted machine-wide"
                            : "Not installed"}{" "}
                        · {r.notBefore} – {r.notAfter}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant={r.installed ? "destructive" : "default"}
                          onClick={() => {
                            if (
                              confirm(
                                (r.installed ? "Remove trust for " : "Trust ") +
                                  r.subject +
                                  "?\n" +
                                  r.fingerprint,
                              )
                            )
                              run(() =>
                                invoke(
                                  r.installed ? "remove_root" : "install_root",
                                  { rootId: r.id },
                                ),
                              );
                          }}
                        >
                          {r.installed ? "Remove" : "Trust"}
                        </Button>
                        {r.installed && r.refreshable && (
                          <Button
                            variant="outline"
                            onClick={() =>
                              run(async () => {
                                const v = await invoke("check_root_update", {
                                  rootId: r.id,
                                });
                                if (v.installed) return "Already current.";
                                if (
                                  !confirm(
                                    "Trust updated root?\n" +
                                      v.subject +
                                      "\nSHA256 " +
                                      v.fingerprint,
                                  )
                                )
                                  return "Update cancelled.";
                                await invoke("approve_root_update", {
                                  rootId: v.id,
                                  expectedFingerprint: v.fingerprint,
                                });
                                return "Trust updated.";
                              })
                            }
                          >
                            Check update
                          </Button>
                        )}
                      </div>
                    </article>
                  )))}
          </Section>
        )}
        {page === "Settings" && (
          <Section
            title="Server settings"
            detail={
              status.serverOverride ? "Per-user settings" : "Embedded defaults"
            }
          >
            <Button
              variant="outline"
              disabled={!status.configured}
              onClick={() =>
                run(async () => {
                  const h = await invoke("check_openbao_connection");
                  return "Connection trusted. " + (h.version || "");
                })
              }
            >
              Check connection
            </Button>
            <form
              key={JSON.stringify(status.serverSettings)}
              onSubmit={(e) => {
                e.preventDefault();
                const settings = Object.fromEntries(
                  Array.from(new FormData(e.currentTarget), ([k, v]) => [
                    k,
                    String(v).trim() || null,
                  ]),
                );
                run(async () => {
                  await invoke("save_server_settings", {
                    settings: { ...settings, schemaVersion: 1 },
                  });
                  return "Exit from the tray and restart to apply settings.";
                });
              }}
            >
              <fieldset disabled={!!session || pending} className="space-y-4">
                {Object.entries({
                  address: "OpenBao HTTPS address",
                  namespace: "Namespace (optional)",
                  authMount: "Auth mount",
                  oidcRole: "OIDC role",
                }).map(([k, title]) => (
                  <label key={k}>
                    {title}
                    <Input
                      required={k !== "namespace"}
                      name={k}
                      defaultValue={status.serverSettings[k] || ""}
                    />
                  </label>
                ))}
                <div className="flex gap-2">
                  <Button type="submit">Save settings</Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={!status.serverOverride}
                    onClick={() => {
                      if (confirm("Restore embedded server defaults?"))
                        run(async () => {
                          await invoke("reset_server_settings");
                          return "Restart from the tray to apply defaults.";
                        });
                    }}
                  >
                    Restore defaults
                  </Button>
                </div>
              </fieldset>
            </form>
          </Section>
        )}
      </fieldset>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
