import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const fields = [
  ["address", "OpenBao address", "HTTPS only, without a path."],
  ["namespace", "Namespace (optional)", "Blank uses the root namespace."],
  ["authMount", "Auth mount", "Path of the OIDC auth method."],
  ["oidcRole", "OIDC role", "Role assigned for sign-in."],
] as const;

type Field = typeof fields[number][0];
type Values = Record<Field, string>;
type Props = {
  status: {
    configured: boolean;
    session: object | null;
    serverOverride: boolean;
    serverSettingsLoadFailed?: boolean;
    serverSettings: Partial<Record<Field, string | null>>;
  };
  blocked: boolean;
  onConnectionFailure: (failed: boolean) => void;
};

function validate(values: Values) {
  const errors: Partial<Record<Field, string>> = {};
  const address = values.address;
  try {
    const url = new URL(address);
    if (!/^https:\/\/[^/?#\\]+\/?$/i.test(address) ||
        url.protocol !== "https:" || url.username || url.password || !url.hostname) {
      throw new Error();
    }
  } catch {
    errors.address = "Enter an HTTPS address without a path or credentials.";
  }
  if (new TextEncoder().encode(values.namespace).length > 256 || /[\x00-\x1f\x7f-\x9f]/.test(values.namespace))
    errors.namespace = "Use up to 256 bytes and no control characters.";
  for (const field of ["authMount", "oidcRole"] as const) {
    if (!/^[a-zA-Z0-9_-]+$/.test(values[field]))
      errors[field] = "Use letters, numbers, hyphens or underscores.";
  }
  return errors;
}

export function ServerSettings({ status, blocked, onConnectionFailure }: Props) {
  const running = Object.fromEntries(fields.map(([name]) => [name, status.serverSettings[name] ?? ""])) as Values;
  const [draft, setDraft] = useState(running);
  const [saved, setSaved] = useState<Values | null>(running);
  const [savedSource, setSavedSource] = useState(status.serverOverride);
  const [restart, setRestart] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error?: boolean } | null>(null);
  const [operation, setOperation] = useState("");
  const normalized = Object.fromEntries(fields.map(([name]) => [name, draft[name].trim()])) as Values;
  const changed = fields.some(([name]) => normalized[name] !== (saved ?? running)[name]);
  const errors = validate(normalized);
  const locked = blocked || !!status.session || !!operation;
  const invoke = window.__TAURI__.core.invoke;

  async function submit(action: "check" | "save" | "reset") {
    setOperation(action);
    setFeedback(null);
    try {
      if (action === "check") {
        const health: { version?: string } = await invoke("check_openbao_connection");
        setFeedback({ text: `Active server reachable${health.version ? ` · OpenBao ${health.version}` : ""}.` });
        onConnectionFailure(false);
      } else if (action === "save") {
        await invoke("save_server_settings", {
          settings: { ...normalized, namespace: normalized.namespace || null, schemaVersion: 1 },
        });
        setSaved(normalized);
        setSavedSource(true);
        setRestart(true);
      } else {
        await invoke("reset_server_settings");
        setSaved(null);
        setSavedSource(false);
        setDraft(running);
        setRestart(true);
      }
    } catch (error) {
      setFeedback({ text: String(error), error: true });
      if (action === "check") onConnectionFailure(true);
    } finally {
      setOperation("");
    }
  }

  return (
    <>
      {(changed || restart) && <p className="text-sm">Active server: <strong>{running.address || "Not configured"}</strong></p>}
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" disabled={blocked || !!operation || !status.configured}
          onClick={() => void submit("check")}>
          {operation === "check" ? "Checking connection…" : "Check active connection"}
        </Button>
        <span className="text-sm text-muted-foreground">
          {changed ? "Unsaved edits" : restart ? "Saved · restart required" : savedSource ? "Saved per-user settings" : "Built-in defaults"}
        </span>
      </div>
      {restart && <p className="text-sm">Exit from the tray and reopen to apply saved settings.</p>}
      {feedback && <p role={feedback.error ? "alert" : "status"}>{feedback.text}</p>}
      {status.session && <p className="text-sm">Sign out to edit settings.</p>}
      {status.serverSettingsLoadFailed && !restart && (
        <p role="alert">Saved settings could not be loaded. Built-in defaults are active.</p>
      )}
      <form noValidate onSubmit={(event) => {
        event.preventDefault();
        if (!locked && changed && !Object.keys(errors).length) void submit("save");
      }}>
        <fieldset disabled={locked} className="server-fields">
          {fields.map(([name, label, help]) => (
            <div key={name} className={name === "address" || name === "namespace" ? "col-span-full" : ""}>
              <label htmlFor={`server-${name}`}>{label}</label>
              <Input id={`server-${name}`} name={name} value={draft[name]} autoComplete="off" spellCheck={false}
                aria-invalid={!!errors[name]} aria-describedby={`server-help-${name}`}
                onChange={(event) => setDraft({ ...draft, [name]: event.target.value })} />
              <span id={`server-help-${name}`} className={errors[name] ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
                {errors[name] ?? help}
              </span>
            </div>
          ))}
          <div className="col-span-full flex flex-wrap gap-2">
            <Button type="submit" disabled={!changed || !!Object.keys(errors).length}>
              {operation === "save" ? "Saving…" : "Save settings"}
            </Button>
            {changed && <Button type="button" variant="outline" onClick={() => setDraft(saved ?? running)}>Discard edits</Button>}
            <Button type="button" variant="outline" disabled={!savedSource && !(status.serverSettingsLoadFailed && !restart)}
              onClick={() => {
                if (confirm("Restore built-in server defaults after restart?")) void submit("reset");
              }}>
              Restore defaults
            </Button>
          </div>
        </fieldset>
      </form>
    </>
  );
}
