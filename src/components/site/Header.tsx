"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Line-up", href: "#line-up" },
  { label: "Career", href: "#career" },
  { label: "Trophies", href: "#trophies" },
  { label: "About", href: "#about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 bg-night text-chalk">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="display flex h-11 items-center text-2xl">
          Talha Sami
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-md px-3 py-2.5 font-semibold hover:bg-white/10">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="button button-red ml-3 !min-h-11">
            Contact
          </a>
        </nav>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex size-11 cursor-pointer items-center justify-center md:hidden"
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-16 bg-night px-5 pb-6 shadow-2xl md:hidden">
        {[...links, { label: "Contact", href: "#contact" }].map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display block py-2.5 text-4xl">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
