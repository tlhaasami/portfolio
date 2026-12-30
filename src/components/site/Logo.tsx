/** The TS mark: one bar shared by both letters. The same drawing is in src/app/icon.svg. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" className="logo-tile" />
      <path d="M5.5 9.5h21M10.5 9.5v14M18 9.5v6.5h7v7h-9" className="logo-letters" strokeWidth="3.4" />
    </svg>
  );
}
