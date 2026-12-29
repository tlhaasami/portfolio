"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface Props {
  label: string;
  name: string;
  options: string[];
  placeholder: string;
}

/** A dropdown that matches the site. Focus stays on the button and the arrow keys move through the list. */
export default function Select({ label, name, options, placeholder }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function show() {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(index: number) {
    setValue(options[index]);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Tab") return setOpen(false);
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive(Math.min(last, active + 1)),
      ArrowUp: () => setActive(Math.max(0, active - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => setOpen(false),
    };
    if (moves[e.key]) {
      e.preventDefault();
      moves[e.key]();
    } else if (e.key.length === 1) {
      const match = options.findIndex((o) => o.toLowerCase().startsWith(e.key.toLowerCase()));
      if (match >= 0) setActive(match);
    }
  }

  return (
    <div ref={root} className="relative">
      <span id={`${id}-label`} className="font-semibold">
        {label}
      </span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="select"
      >
        <span id={`${id}-value`}>{value || placeholder}</span>
        <ChevronDown className="size-5 shrink-0" aria-hidden />
      </button>
      <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} hidden={!open} className="select-list">
        {options.map((option, i) => (
          <li
            key={option}
            id={`${id}-${i}`}
            role="option"
            aria-selected={value === option}
            data-active={active === i}
            onPointerMove={() => setActive(i)}
            onClick={() => choose(i)}
          >
            {option}
            {value === option && <Check className="size-5 shrink-0" aria-hidden />}
          </li>
        ))}
      </ul>
      <input type="hidden" name={name} value={value || "Not chosen"} />
    </div>
  );
}
