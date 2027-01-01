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
let inventoryAfterLogin;
let firstStatus, completeStatus, completeLogin, connectionCheck;
let loginFailure, cardFailure;
const events = new Map();
const settingsWrites = [];
const enrollmentRequests = [];
const removals = [];
let rejectStartupInventory;
const firstInventory = new Promise((_, reject) => {
  rejectStartupInventory = reject;
});
const cert = {
  thumbprint: "CC",
  subject: "CN=Pilot",
  simpleName: "Pilot",
  serialNumber: "AB",
  issuer: "OpenBao",
  notBefore: "2025-01-10",
  ekuOids: ["1.3.6.1.5.5.7.3.2"],
  notAfter: "2031-01-10",
  hasPrivateKey: true,
};
const replies = {
  ssh_unlocked: false,
  get_app_status: {
    configured: true,
    deploymentName: "Test",
    session: { identity: "Pilot", expiresAt: 1900000000 },
    profiles: [
      { id: "test", label: "Work", pki_mount: "pki" },
      { id: "pilot-ssh", label: "Dedicated SSH", pki_mount: "pilot", ssh_piv: {} },
    ],
    profileIdentities: [{ profileId: "test", identity: "Pilot" }],
    serverSettings: { address: "https://example.invalid", authMount: "oidc", oidcRole: "pilot" },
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
    { ...cert, issuer: null, subject: "CN=Service", simpleName: "Service", thumbprint: "DD", notAfter: null, hasPrivateKey: false, ekuOids: [] },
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
    { slot: "9d", label: "Key management", hasPrivateKey: false, certificate: null },
  ],
  list_certificate_status: [{ profileId: "test", certificates: [cert] }],
};
firstStatus = new Promise((resolve) => { completeStatus = resolve; });
window.__TAURI__ = {
  core: {
    invoke: async (name, body) => {
      if (name === "get_app_status" && firstStatus) return firstStatus;
      if (name === "list_yubikey_certificates" && cardFailure) throw cardFailure;
      if (name === "check_openbao_connection") return connectionCheck;
      if (name === "save_server_settings") {
        settingsWrites.push(body.settings);
        return;
      }
      if (name === "issue_yubikey_certificate") {
        enrollmentRequests.push(body.request);
        return { thumbprint: "CC" };
      }
      if (name === "remove_yubikey_certificate") {
        removals.push(body.request);
        return;
      }
      if (name === "login") {
        if (loginFailure) throw loginFailure;
        await new Promise((resolve) => { completeLogin = resolve; });
        replies.get_app_status.session = { identity: "Pilot", expiresAt: 1900000000 };
        return replies.get_app_status.session;
      }
      if (name === "list_yubikey_certificates" && inventoryAfterLogin)
        return inventoryAfterLogin;
      if (name === "list_all_personal_certificates" && rejectStartupInventory)
        return firstInventory;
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
  event: { listen: async (name, handler) => {
    events.set(name, handler);
    return () => events.delete(name);
  } },
};
const pause = () => new Promise((resolve) => setTimeout(resolve, 70));
await import("../src/assets/desktop.js");
await pause();
const progress = document.querySelector("progress");
assert.ok(progress);
assert.equal(progress.hasAttribute("value"), false);
assert.match(document.getElementById(progress.getAttribute("aria-labelledby")).textContent, /Loading OpenBao settings/);
assert.equal(document.querySelector("main button"), null);
completeStatus(replies.get_app_status);
firstStatus = null;
await pause();
assert.ok(document.querySelector("nav"));
const navigate = (page) => [...document.querySelectorAll("nav button")]
  .find((button) => button.textContent.trim() === page).click();
const button = (label, inside = document) => [...inside.querySelectorAll("button")]
  .find((item) => item.textContent.trim() === label);
const refresh = () => document.querySelector('[aria-label="Refresh inventory"]').click();
navigate("Inventory");
rejectStartupInventory(Error("Test inventory unavailable"));
rejectStartupInventory = null;
await pause();
assert.equal(document.querySelector("progress"), null);
assert.match(document.querySelector('[role="alert"]').textContent, /Test inventory unavailable/);
assert.ok(document.querySelector('[aria-label="Delete private key in slot 9a"]'));
calls.length = 0;
refresh();
await pause();
for (const [title, expected] of [
  ["Inventory", "Pilot"],
  ["mTLS", "Windows personal store"],

  ["SSH", "SHA256:"],
  ["Trust", "Test CA"],
  ["Settings", "OpenBao address"],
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
  if (title === "Inventory") {
    assert.ok(document.querySelector('[aria-label="Delete private key in slot 9a"]'));
    assert.ok(document.querySelector('[aria-label="Delete private key in slot 9c"]'));
    assert.deepEqual([...document.querySelectorAll('fieldset [data-slot="card-title"] h2')].slice(-2).map(h => h.textContent),
      ["On the YubiKey", "Windows certificates"]);
    assert.match(document.querySelector(".piv-inventory-slot").textContent, /9A.*Authentication.*Pilot/);
    assert.match(document.body.textContent, /Empty slot/);
    assert.match(document.body.textContent, /Key present · no certificate/);
    assert.equal(document.querySelector('[aria-label="Delete private key in slot 9d"]'), null);
    const list = document.querySelector(".cert-list");
    assert.equal(list.querySelectorAll("article").length, 1);
    assert.match(list.textContent, /Also on PIV 9a/);
    const others = document.querySelector(".other-certs");
    assert.equal(others.open, false);
    assert.match(others.querySelector("summary").textContent, /Other Windows certificates\s*4/);
    const beforeExpand = calls.slice();
    others.querySelector("summary").click();
    assert.equal(others.open, true);
    assert.equal(others.querySelectorAll("article").length, 4);
    const unknown = [...others.querySelectorAll("article")].find((row) => row.textContent.includes("Service"));
    assert.match(unknown.textContent, /IssuerUnknown/);
    assert.match(unknown.textContent, /ExpiresUnknown/);
    assert.match(unknown.textContent, /Current User → Personal/);
    assert.match(unknown.textContent, /SourceUnknown/);
    assert.deepEqual(calls, beforeExpand);
    assert.match(others.textContent, /Remove expired copy/);
    others.querySelector("summary").click();
  }
  if (title === "SSH") {
    const selectSshSlot = (slot) => [...document.querySelectorAll("button")]
      .find((button) => button.textContent.startsWith(slot + " ·"))
      .click();
    selectSshSlot("9d");
    await pause();
    assert.match(document.body.textContent, /YubiKey connected\. Slot 9d is empty/);
    assert.match(document.body.textContent, /Use the dedicated enrollment above/);
    assert.ok([...document.querySelectorAll("button")].some(
      (button) => button.textContent.trim() === "Enroll dedicated SSH key",
    ));
    assert.doesNotMatch(document.body.textContent, /Go to mTLS/);
    assert.doesNotMatch(document.body.textContent, /Unlock SSH for 5 hours/);
    selectSshSlot("9a");
    await pause();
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
    assert.doesNotMatch(document.body.textContent, /Install in Windows|New key settings/);
    const enroll = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === "Unlock SSH for 5 hours",
    );
    assert.ok(enroll && enroll.disabled);
    configured = true;
    [...document.querySelectorAll("button")].find(b=>b.textContent==="Check saved certificate").click();
    await pause();
    assert.ok(!enroll.disabled);
    enroll.click();
    await pause();
    assert.match(document.body.textContent, /Lock SSH now/);
    assert.match(document.body.textContent, /card-cert.pub/);
    assert.ok(document.querySelector("input[name=user]").readOnly);
    assert.doesNotMatch(document.body.textContent, /Copy SSH public key/);
    assert.doesNotMatch(document.body.textContent, /dashboard|portal/i);
  }
  if (title === "mTLS") {
    assert.doesNotMatch(document.body.textContent, /Enroll dedicated SSH key|Dedicated SSH/);
    const destinations = document.querySelector('[role=group][aria-label="Private key location"]');
    assert.ok(destinations);
    assert.equal(destinations.querySelector('[aria-pressed=true]').textContent.trim(), "Windows");
    assert.match(document.body.textContent, /Microsoft Software Key Storage Provider/);
    assert.match(document.body.textContent, /Windows personal store/);
    assert.doesNotMatch(document.body.textContent, /New key settings/);
    [...destinations.querySelectorAll("button")].find(b=>b.textContent.includes("YubiKey")).click();
    await pause();
    assert.match(document.body.textContent, /PIV enrollment/);
    assert.doesNotMatch(document.body.textContent, /Install in Windows/);
    assert.equal(document.querySelector("select").value, "9a");
    assert.ok(
      Array.from(document.querySelectorAll("button")).some(
        (b) => b.disabled && b.textContent.includes("Reuse key on 9a"),
      ),
    );
  }
  if (title === "mTLS") {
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
assert.deepEqual(calls.sort(), [...Object.keys(replies), "ssh_unlocked"].sort());
replies.get_app_status.session = null;
refresh();
await pause();
[...document.querySelectorAll("nav button")].find((b) => b.textContent.trim() === "SSH").click();
await pause();
[...document.querySelectorAll("button")].find((b) => b.textContent.startsWith("9d ·")).click();
await pause();
assert.ok([...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Enroll dedicated SSH key").disabled);
let finishInventory;
inventoryAfterLogin = new Promise((resolve) => { finishInventory = resolve; });
[...document.querySelectorAll("header button")].find((b) => b.textContent.trim() === "Sign in").click();
await pause();
assert.match(document.body.textContent, /Connecting to OpenBao/);
events.get("login-browser-opened")();
await pause();
assert.match(document.body.textContent, /Waiting for sign-in in your browser/);
completeLogin();
await pause();
assert.ok([...document.querySelectorAll("header button")].some((b) => b.textContent.trim() === "Sign out"));
assert.equal([...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Enroll dedicated SSH key").disabled, false);
finishInventory(replies.list_yubikey_certificates);
await pause();
const touchChoice = [...document.querySelectorAll("label")].find((label) =>
  label.textContent.startsWith("Touch policy")).querySelector("select");
const enroll = [...document.querySelectorAll("button")].find((button) =>
  button.textContent.trim() === "Enroll dedicated SSH key");
globalThis.confirm = () => true;
assert.equal(touchChoice.value, "never");
enroll.click();
await pause();
touchChoice.value = "cached";
touchChoice.dispatchEvent(new win.Event("change", { bubbles: true }));
await pause();
enroll.click();
await pause();
assert.deepEqual(enrollmentRequests.map(({ slot, pinPolicy, touchPolicy }) =>
  [slot, pinPolicy, touchPolicy]), [["9d", "once", "never"], ["9d", "once", "cached"]]);
const dedicatedCert = { ...cert, thumbprint: "9D", serialNumber: "9D", simpleName: "Dedicated slot 9d" };
replies.list_yubikey_certificates[2] = { slot: "9d", hasPrivateKey: true, certificate: dedicatedCert };
inventoryAfterLogin = null;
document.querySelector('[aria-label="Refresh inventory"]').click();
await pause();
[...document.querySelectorAll("nav button")].find((button) =>
  button.textContent.trim() === "Inventory").click();
await pause();
[...document.querySelectorAll("button")].find((button) =>
  button.textContent.trim() === "Remove certificate from 9d only").click();
await pause();
assert.deepEqual(removals, [{
  slot: "9d", serialNumber: dedicatedCert.serialNumber, thumbprint: dedicatedCert.thumbprint,
  pkiMount: null, revoke: false,
}]);
replies.get_app_status.session = null;
cardFailure = Error("No YubiKey detected");
refresh();
await pause();
assert.match(document.body.textContent, /No YubiKey detected/);
assert.equal(document.querySelector(".piv-inventory-slot"), null);
assert.ok(document.querySelector(".other-certs"));

navigate("mTLS");
loginFailure = Error("Connection refused");
button("Sign in").click();
await pause();
assert.ok(button("Retry sign-in"));
const panel = document.querySelector(".server-panel");
assert.equal(panel.hidden, false);
button("Server settings", document.querySelector('[role="alert"]')).click();
await pause();
const address = panel.querySelector('input[name="address"]');
const setInput = (input, value) => {
  Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set.call(input, value);
  input.dispatchEvent(new win.Event("input", { bubbles: true }));
};
setInput(address, "http://example.invalid/path");
await pause();
assert.equal(address.getAttribute("aria-invalid"), "true");
assert.ok(button("Save settings", panel).disabled);
assert.match(panel.textContent, /Unsaved edits/);
address.closest("form").dispatchEvent(new win.Event("submit", { cancelable: true, bubbles: true }));
assert.deepEqual(settingsWrites, []);
let deny;
connectionCheck = new Promise((_, reject) => { deny = reject; });
button("Check active connection", panel).click();
await pause();
assert.ok(button("Checking connection…", panel).disabled);
deny(Error("Trust check failed"));
await pause();
assert.match(panel.textContent, /Trust check failed/);
assert.equal(address.value, "http://example.invalid/path");
assert.deepEqual(settingsWrites, []);
connectionCheck = Promise.resolve({ version: "2.4.0" });
button("Check active connection", panel).click();
await pause();
assert.match(panel.textContent, /Active server reachable/);
setInput(address, "https://new.example.invalid");
await pause();
navigate("Inventory");
navigate("Settings");
assert.equal(address.value, "https://new.example.invalid");
button("Save settings", panel).click();
await pause();
assert.deepEqual(settingsWrites, [{
  address: "https://new.example.invalid", namespace: null, authMount: "oidc", oidcRole: "pilot", schemaVersion: 1,
}]);
assert.match(panel.textContent, /Saved · restart required/);
assert.match(panel.textContent, /Active server: https:\/\/example.invalid/);
replies.get_app_status.configured = false;
refresh();
navigate("mTLS");
await pause();
assert.equal(panel.hidden, false);
assert.ok(button("Sign in").disabled);
console.log("Five desktop views rendered against synthetic Tauri data");
dom.window.close();
process.exit(0);
