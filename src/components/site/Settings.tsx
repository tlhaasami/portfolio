"use client";

import { useState } from "react";
import { Palette } from "lucide-react";
import theme from "@/data/theme.json";
import { accents, readable, showAccent } from "@/lib/accent";

/** Under "npm run dev" only: makes the chosen colour the default for every visitor. */
function UseForEveryone({ accent, onSaved }: { accent: string; onSaved: () => void }) {
  const [saved, setSaved] = useState(theme.accent);
  const [state, setState] = useState<"ready" | "saving" | "failed">("ready");

  const save = async () => {
    setState("saving");
    const answer = await fetch("/api/accent/", { method: "POST", body: JSON.stringify({ accent }) }).catch(() => null);
    setState(answer?.ok ? "ready" : "failed");
    if (!answer?.ok) return;
    setSaved(accent);
    onSaved();
  };

  return (
    <div className="mt-4 border-t border-ink/15 pt-4">
      <button type="button" onClick={save} disabled={accent === saved || state === "saving"} className="button button-main w-full justify-center disabled:cursor-default disabled:opacity-50">
        {state === "saving" ? "Saving…" : accent === saved ? "This is the site's colour" : "Use for everyone"}
      </button>
      <p role="status" className="mt-3 text-sm leading-snug">
        {state === "failed" ? "The colour didn't save. Check that npm run dev is still running, then try again." : "Only you see this button. Push to master to update the live site."}
      </p>
    </div>
  );
}

/** The colour button in the header and the panel it opens. The browser closes the panel on Escape or an outside click. */
export default function Settings() {
  const [accent, setAccent] = useState(theme.accent);
  const chosen = accents.find((a) => a.value === accent);

  const choose = (value: string) => {
    showAccent(value);
    setAccent(value);
  };

  return (
    <>
      <button type="button" popoverTarget="settings" aria-label="Settings" className="theme-toggle">
        <Palette className="size-5" aria-hidden />
      </button>
      <div
        id="settings"
        popover="auto"
        role="dialog"
        aria-labelledby="settings-title"
        className="settings"
        onToggle={(e) => {
          if (e.newState === "open") setAccent(document.documentElement.style.getPropertyValue("--accent").trim() || theme.accent);
        }}
      >
        <h2 id="settings-title" className="text-xl font-semibold tracking-tight">
          Settings
        </h2>
        <fieldset className="mt-3">
          <legend>
            Theme colour: <span className="font-semibold">{chosen?.name ?? accent}</span>
          </legend>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {accents.map((a) => (
              <label key={a.value} className="swatch" style={{ background: a.value }}>
                <input type="radio" name="accent" checked={accent === a.value} onChange={() => choose(a.value)} aria-label={a.name} />
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-4 flex min-h-11 cursor-pointer items-center justify-between gap-4 font-medium">
          Pick your own
          <input type="color" value={accent} onChange={(e) => choose(readable(e.target.value))} className="colour-input" />
        </label>
        {process.env.NODE_ENV === "development" && <UseForEveryone accent={accent} onSaved={() => showAccent(accent, accent)} />}
      </div>
    </>
  );
}
