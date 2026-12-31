"use client";

import { useState } from "react";
import { Palette } from "lucide-react";
import theme from "@/data/theme.json";
import { accents, readable } from "@/lib/accent";

/**
 * The owner's settings. The header shows this only under "npm run dev", so visitors never get it.
 * Picking a colour previews it. Saving writes it into the project for the next publish.
 */
export default function Settings() {
  const [accent, setAccent] = useState(theme.accent);
  const [saved, setSaved] = useState(theme.accent);
  const [state, setState] = useState<"ready" | "saving" | "failed">("ready");
  const chosen = accents.find((a) => a.value === accent);

  const preview = (value: string) => {
    document.documentElement.style.setProperty("--accent", value);
    setAccent(value);
    setState("ready");
  };

  const save = async () => {
    setState("saving");
    const answer = await fetch("/api/accent/", { method: "POST", body: JSON.stringify({ accent }) }).catch(() => null);
    setState(answer?.ok ? "ready" : "failed");
    if (answer?.ok) setSaved(accent);
  };

  return (
    <>
      <button type="button" popoverTarget="settings" aria-label="Settings" className="theme-toggle">
        <Palette className="size-5" aria-hidden />
      </button>
      <div id="settings" popover="auto" role="dialog" aria-labelledby="settings-title" className="settings">
        <h2 id="settings-title" className="text-xl font-semibold tracking-tight">
          Settings
        </h2>
        <p className="mt-1 text-sm leading-snug">Only on your computer. Visitors never see this.</p>
        <fieldset className="mt-4">
          <legend>
            Theme colour: <span className="font-semibold">{chosen?.name ?? accent}</span>
          </legend>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {accents.map((a) => (
              <label key={a.value} className="swatch" style={{ background: a.value }}>
                <input type="radio" name="accent" checked={accent === a.value} onChange={() => preview(a.value)} aria-label={a.name} />
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-4 flex min-h-11 cursor-pointer items-center justify-between gap-4 font-medium">
          Pick your own
          <input type="color" value={accent} onChange={(e) => preview(readable(e.target.value))} className="colour-input" />
        </label>
        <button type="button" onClick={save} disabled={accent === saved || state === "saving"} className="button button-main mt-4 w-full justify-center disabled:cursor-default disabled:opacity-50">
          {state === "saving" ? "Saving…" : accent === saved ? "Saved" : "Save colour"}
        </button>
        <p role="status" className="mt-3 text-sm leading-snug">
          {state === "failed" ? "The colour didn't save. Check that npm run dev is still running, then try again." : "After saving, commit and push to master to change the live site."}
        </p>
      </div>
    </>
  );
}
