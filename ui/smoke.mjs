import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { webcrypto } from "node:crypto";
const dom = new JSDOM("<div id='root'></div>", {
  url: "https://tauri.localhost/",
  pretendToBeVisual: true,
});
const win = dom.window;
for (const k of [
  "window",
  "document",
  "navigator",
  "HTMLElement",
  "Element",
  "Node",
  "MutationObserver",
  "CustomEvent",
  "FormData",
  "getComputedStyle",
  "requestAnimationFrame",
  "cancelAnimationFrame",
]) {
  Object.defineProperty(globalThis, k, { value: win[k], configurable: true });
}
globalThis.confirm = () => false;
const calls = [];
let attempts = 0;
let configured = false;
const cert = {
  thumbprint: "CC",
  subject: "CN=Pilot",
  simpleName: "Pilot",
  serialNumber: "AB",
  issuer: "OpenBao",
  ekuOids: ["1.3.6.1.5.5.7.3.2"],
  notAfter: "2031-01-10",
  hasPrivateKey: true,
};
const replies = {
  get_app_status: {
    configured: true,
    deploymentName: "Test",
    session: { identity: "Pilot", expiresAt: 1900000000 },
    profiles: [{ id: "test", label: "Work", pki_mount: "pki" }],
    profileIdentities: [{ profileId: "test", identity: "Pilot" }],
    serverSettings: { address: "https://example.invalid" },
  },
  list_embedded_roots: [
    {
      id: "root",
      subject: "Test CA",
      fingerprint: "AB",
      installed: true,
      refreshable: true,
    },
  ],
  list_all_personal_certificates: [
    cert,
    { ...cert, issuer: "CN=Northlake PIV Pilot Client CA", simpleName: "Card leaf", thumbprint: "AA" },
    { ...cert, issuer: "CN=Local", subject: "CN=Local", simpleName: "Local", thumbprint: "BB" },
    { ...cert, issuer: "CN=Vendor", subject: "CN=Service", simpleName: "Service", thumbprint: "DD", hasPrivateKey: false, ekuOids: [] },
    { ...cert, issuer: "CN=Vendor", subject: "CN=Former", simpleName: "Former", thumbprint: "EE", notAfter: "2020-01-01" },
  ],
  list_yubikey_certificates: [
    {
      slot: "9a",
      label: "Authentication",
      certificate: cert,
      hasPrivateKey: true,
      sshPublicKey: "ecdsa-sha2-nistp256 AQID",
    },
    { slot: "9c", label: "Signature", hasPrivateKey: true, certificate: null },
  ],
  list_certificate_status: [{ profileId: "test", certificates: [cert] }],
};
window.__TAURI__ = {
  core: {
    invoke: async (name, body) => {
      if (name === "ssh_certificate") {
        return body.issue
          ? {
              enabled: true,
              principal: "pilot",
              expires: 2000000000,
              path: "card-cert.pub",
            }
          : { enabled: configured };
      }
      if (name === "test_ssh_access") {
        attempts++;
        if (
          body.key !== "ecdsa-sha2-nistp256 AQID" ||
          body.user !== "pilot" ||
          body.hosts.join() !== "a.invalid,b.invalid"
        )
          throw Error("Unexpected input");
        if (attempts === 1) throw Error("Agent unavailable");
        return body.hosts.map((host) => ({
          host,
          authenticated: true,
          detail: "Authenticated",
        }));
      }
      calls.push(name);
      if (!(name in replies)) throw Error("Unexpected " + name);
      return replies[name];
    },
  },
  event: { listen: async () => () => {} },
};
const pause = () => new Promise((resolve) => setTimeout(resolve, 70));
await import("../src/assets/desktop.js");
await pause();
for (const [title, expected] of [
  ["Windows", "Pilot"],
  ["YubiKey", "Authentication"],
  ["SSH keys", "SHA256:"],
  ["Trust", "Test CA"],
  ["Settings", "OpenBao HTTPS address"],
]) {
  const button = Array.from(document.querySelectorAll("nav button")).find(
    (b) => b.textContent.trim() === title,
  );
  assert.ok(button, title + " missing: " + document.body.textContent);
  button.click();
  await pause();
  assert.ok(
    document.body.textContent.includes(expected),
    document.body.textContent.slice(0, 550),
  );
  assert.equal(document.querySelectorAll("input[type=password]").length, 0);
  if (title === "Windows") {
    const list = document.querySelector(".cert-list");
    assert.equal(list.querySelectorAll("article").length, 3);
    assert.match(list.textContent, /Card leaf/);
    assert.match(list.textContent, /Self-issued/);
    assert.doesNotMatch(list.textContent, /Not managed by this app/);
    assert.doesNotMatch(list.querySelectorAll("article")[2].textContent, /Revoke and remove/);
    const others = document.querySelector(".other-certs");
    assert.equal(others.open, false);
    others.querySelector("summary").click();
    assert.equal(others.open, true);
    assert.equal(others.querySelectorAll("article").length, 2);
    assert.match(others.textContent, /Remove expired copy/);
    others.querySelector("summary").click();
  }
  if (title === "SSH keys") {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      Uint8Array.from([1, 2, 3]),
    );
    const expected =
      "SHA256:" + Buffer.from(digest).toString("base64").replace(/=+$/, "");
    assert.ok(document.body.textContent.includes(expected));
    const user = document.querySelector("input[name=user]");
    user.value = "pilot";
    document.querySelector("input[name=first]").value = "a.invalid";
    document.querySelector("input[name=second]").value = "b.invalid";
    const submit = async () => {
      user
        .closest("form")
        .dispatchEvent(
          new win.Event("submit", { cancelable: true, bubbles: true }),
        );
      await pause();
    };
    await submit();
    assert.match(document.body.textContent, /Agent unavailable/);
    await submit();
    Array.from(document.querySelectorAll("button"))
      .find((b) => b.textContent === "One")
      .click();
    await pause();
    assert.match(document.body.textContent, /One PIN covered/);
    assert.ok(document.body.textContent.includes("Kanidm"));
    const enroll = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === "Request SSH certificate",
    );
    assert.ok(enroll && enroll.disabled);
    configured = true;
    [...document.querySelectorAll("button")].find(b=>b.textContent==="Check saved certificate").click();
    await pause();
    assert.ok(!enroll.disabled);
    enroll.click();
    await pause();
    assert.match(document.body.textContent, /Verified SSH certificate/);
    assert.match(document.body.textContent, /card-cert.pub/);
    assert.ok(document.querySelector("input[name=user]").readOnly);
    assert.doesNotMatch(document.body.textContent, /Copy SSH public key/);
    assert.doesNotMatch(document.body.textContent, /dashboard|portal/i);
  }
  if (title === "YubiKey") {
    assert.equal(document.querySelector("select").value, "9a");
    assert.ok(
      Array.from(document.querySelectorAll("button")).some(
        (b) => b.disabled && b.textContent.includes("Reuse key on 9a"),
      ),
    );
  }
  if (title === "YubiKey") {
    const slot = document.querySelector("select");
    slot.value = "9c";
    slot.dispatchEvent(new win.Event("change", { bubbles: true }));
    await pause();
    assert.match(document.body.textContent, /Interrupted enrollment/);
    assert.ok(
      [...document.querySelectorAll("button")].some((b) =>
        b.textContent.includes("Resume · Reuse key on 9c"),
      ),
    );
    assert.ok(document.querySelectorAll("select")[1].matches(":disabled"));
  }
  if (title === "Settings")
    assert.ok(
      document.querySelector("input[name=address]").matches(":disabled"),
    );
}
assert.deepEqual(calls.sort(), Object.keys(replies).sort());
console.log("Five desktop views rendered against synthetic Tauri data");
dom.window.close();
process.exit(0);
