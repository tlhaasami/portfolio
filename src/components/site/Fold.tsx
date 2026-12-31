"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** A dropdown on phones. On wide screens everything is open, under a plain heading (or none, with `quiet`). */
export default function Fold({ title, quiet, children }: { title: string; quiet?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="fold">
      <h3 className={`font-semibold ${quiet ? "md:hidden" : ""}`}>
        <span className="hidden md:inline">{title}</span>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="fold-button md:hidden">
          {title}
          <ChevronDown className="size-5 shrink-0" aria-hidden />
        </button>
      </h3>
      <div id={id} className="fold-body" data-open={open}>
        <div>{children}</div>
      </div>
    </div>
  );
}
