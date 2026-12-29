import { Input } from "@/components/ui/input";
import React, { useState } from "react";

import { KeyRound, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./ssh.css";

export function SSHAccess({ value }: { value: string }) {
  const [message, setMessage] = useState("");
  const [fingerprint, setFingerprint] = useState("");
  React.useEffect(() => {
    const bytes = Uint8Array.from(atob(value.split(" ")[1]), (c) =>
      c.charCodeAt(0),
    );
    crypto.subtle
      .digest("SHA-256", bytes)
      .then((digest) => {
        setFingerprint(
          "SHA256:" +
            btoa(String.fromCharCode(...new Uint8Array(digest))).replace(
              /=+$/,
              "",
            ),
        );
      })
      .catch(() => setMessage("Could not verify fingerprint."));
  }, [value]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      setMessage("Select and copy the public key below.");
    }
  }
  return (
    <article>
      <h2 className="flex items-center gap-2">
        <KeyRound size={18} /> SSH access · Slot 9a
      </h2>
      <p className="text-sm text-muted-foreground">
        In Kanidm, add a public SSH key with a unique label. Confirm that this
        fingerprint matches your SSH agent. Remove the key in Kanidm separately
        when revoking mTLS.
      </p>
      <code className="block my-3 break-all select-all text-xs">{value}</code>
      <p className="break-all font-mono text-xs">{fingerprint}</p>
      <Button disabled={!fingerprint} onClick={copy}>
        <Copy size={16} />
        Copy SSH public key
      </Button>
      <p aria-live="polite">{message}</p>
      <AgentTest publicKey={value} />
    </article>
  );
}

type Result = { host: string; authenticated: boolean; detail: string };

function AgentTest({ publicKey }: { publicKey: string }) {
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [notice, setNotice] = useState("");
  const [count, setCount] = useState("");
  const passed = results.length === 2 && results.every((r) => r.authenticated);
  function reset() {
    setResults([]);
    setCount("");
    setNotice("");
  }
  async function test(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) || "").trim();
    const hosts = [field("first"), field("second")];
    const user = field("user");
    reset();
    if (
      !user ||
      hosts.some((h) => !h) ||
      hosts[0].toLowerCase() === hosts[1].toLowerCase()
    ) {
      setNotice("Enter your username and two different hosts.");
      return;
    }
    setBusy(true);
    setNotice(
      "Checking the Windows agent, then each host. Count PIN prompts and approve only requests you expect. Touch the card if it flashes.",
    );
    try {
      const rows: Result[] = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user, hosts, key: publicKey },
      );
      setResults(rows);
      setNotice(
        rows.length === 1
          ? "Stopped after the first failed login. Second host skipped."
          : "Both connection attempts finished.",
      );
    } catch (err) {
      setNotice(String(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={test}
      onChange={reset}
      className="mt-6 space-y-3 border-t pt-4"
    >
      <h2 className="font-semibold">Test SSH access</h2>
      <p className="text-sm text-muted-foreground">
        Use two trusted hosts already in Windows OpenSSH known_hosts. Direct
        port 22 only. Ignores SSH config, file keys and passwords. Each
        connection closes after authentication without running a remote command.
      </p>
      <fieldset className="grid gap-3" disabled={busy}>
        <label>
          SSH username
          <Input
            required
            maxLength={64}
            name="user"
            placeholder="Your Kanidm Unix account"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label>
            First host
            <Input
              required
              name="first"
              maxLength={253}
              placeholder="vm1.example.com"
            />
          </label>
          <label>
            Second host
            <Input
              required
              name="second"
              maxLength={253}
              placeholder="vm2.example.com"
            />
          </label>
        </div>
        <Button type="submit" variant="outline">
          {busy ? "Testing…" : "Test SSH access"}
        </Button>
      </fieldset>
      <p role="status">{notice}</p>
      {results.map((r) => (
        <p key={r.host} className="break-all">
          <strong>{r.host}</strong> · {r.detail}
        </p>
      ))}
      {passed && (
        <section>
          <h3>How many PIN prompts did you see?</h3>
          <p>
            Only you can see agent prompts. Count PIN requests separately from
            hardware touches.
          </p>
          <div className="flex flex-wrap gap-2">
            {["None", "One", "Two or more"].map((n) => (
              <Button
                type="button"
                key={n}
                variant={count === n ? "default" : "outline"}
                aria-pressed={count === n}
                onClick={() => setCount(n)}
              >
                {n}
              </Button>
            ))}
          </div>
          <p aria-live="polite">
            {count === "One"
              ? "One PIN covered both hosts in this test."
              : count === "None"
                ? "Both logins worked without a fresh PIN. The agent may already be unlocked."
                : count
                  ? "Repeated PIN prompts reported. Check card policy and agent caching."
                  : ""}
          </p>
        </section>
      )}
    </form>
  );
}
