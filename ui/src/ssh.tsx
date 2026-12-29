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
    </article>
  );
}
