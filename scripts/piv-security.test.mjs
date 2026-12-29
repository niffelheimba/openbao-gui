import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = file=>readFileSync(new URL("../"+file,import.meta.url),"utf8");
test("PIV secrets stay outside the renderer and Rust request types",()=>{
  assert.doesNotMatch(read("src/index.html"), /id="yubikey-(pin|management-key)"/);
  assert.doesNotMatch(read("src/app.js"),/managementKey:|\bpin:\s/);
  for(const file of ["src-tauri/src/lib.rs","src-tauri/src/certificates.rs"]){
    assert.doesNotMatch(read(file),/\b(?:pin|management_key): (?:String|Option)|request\.(?:pin\b|management_key)|DEFAULT_YUBIKEY_MANAGEMENT_KEY/);
  }
});
test("SSH panel is packaged with fingerprint and public-key copy",()=>{
  for(const name of ["ssh.js","ssh.css"])assert.ok(read("src/index.html").includes("ssh-ui/"+name)&&read("src/ssh-ui/"+name).length>0);
  assert.match(read("src/ssh-ui/ssh.js"),/SHA256:/);
});
