/** The ">_" mark, in the accent colour. The browser tab uses src/app/icon.svg, the same drawing in black and white, because a tab icon can't follow a visitor's colour. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`logo ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="12" className="fill-accent" />
      <path d="M8 8l4 4-4 4M13 15h3" className="logo-sign" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
