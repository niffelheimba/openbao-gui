import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (file) =>
  readFileSync(new URL("../" + file, import.meta.url), "utf8");
test("PIV secrets stay outside the renderer and Rust request types", () => {
  assert.doesNotMatch(
    read("src/index.html"),
    /id="yubikey-(pin|management-key)"/,
  );
  assert.doesNotMatch(read("ui/src/main.tsx"), /managementKey:|\bpin:\s/);
  for (const file of [
    "src-tauri/src/lib.rs",
    "src-tauri/src/certificates.rs",
  ]) {
    assert.doesNotMatch(
      read(file),
      /\b(?:pin|management_key): (?:String|Option)|request\.(?:pin\b|management_key)|DEFAULT_YUBIKEY_MANAGEMENT_KEY/,
    );
  }
});
test("SSH panel is packaged with fingerprint and public-key copy", () => {
  for (const name of ["desktop.js", "desktop.css"])
    assert.ok(
      read("src/index.html").includes("assets/" + name) &&
        read("src/assets/" + name).length > 0,
    );
  assert.match(read("src/assets/desktop.js"), /SHA256:/);
});
test("Interactive operations use the native SDK and only inventory reaches the CLI", () => {
  const rust = read("src-tauri/src/certificates.rs");
  assert.doesNotMatch(rust, /CREATE_NEW_CONSOLE|\.arg\("--pin"\)/);
  assert.match(rust, /Only read-only inventory commands/);
  const native = read("native-piv/Program.cs");
  assert.match(native, /UseSystemPasswordChar\s*=\s*true/);
  assert.match(native, /CryptographicOperations.ZeroMemory/);
  assert.match(native, /session.GetMetadata/);
  assert.doesNotMatch(
    native,
    /Process.Start|Console.ReadLine|Environment.GetEnvironmentVariable/,
  );
});

test("New PIV keys default to PIN once and touch never", () => {
  const form = read("ui/src/main.tsx");
  assert.match(form, /\[pinPolicy, pin\] = useState\("once"\)/);
  assert.match(form, /\[touchPolicy, touch\] = useState\("never"\)/);
  assert.match(form, /without a touch/);
});
