"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Settings from "./Settings";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/lib/content";

/** `home` is the address of the home page. Leave it out on the home page itself. */
export default function Header({ home = "" }: { home?: string }) {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState({ title: "", nav: "" });
  const menuButton = useRef<HTMLButtonElement>(null);

  // Shows which section is in the middle of the screen, so its title is never lost.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (!entry) return;
        const { section = "", nav = "" } = (entry.target as HTMLElement).dataset;
        setHere({ title: section, nav });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
    <header className="site-header">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <a href={home || "#top"} className="flex h-11 shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight">
            <Logo className="size-8" />
            <span className={here.title ? "sr-only md:not-sr-only" : ""}>Talha Sami</span>
          </a>
          {here.title && (
            <span key={here.title} className="here" aria-hidden>
              {here.title}
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1 md:gap-3">
        <nav aria-label="Main" className="hidden items-center md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={home + l.href} aria-current={here.nav === l.href ? "true" : undefined} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex">
          {process.env.NODE_ENV === "development" && <Settings />}
          <ThemeToggle />
        </div>
        <a href={`${home}#contact`} className="button button-main !min-h-10 !hidden md:!inline-flex">
          Contact
        </a>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center md:hidden"
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
        </div>
      </div>
      <span className="progress" aria-hidden />
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="mobile-menu md:hidden">
        {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
          <a key={l.href} href={home + l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
