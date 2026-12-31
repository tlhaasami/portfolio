/**
 * The "T_" mark: an initial at a command prompt. Only the line takes the accent colour.
 * The browser tab uses src/app/icon.svg, the same drawing in black and white.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" strokeWidth="3.6" className={`logo ${className}`} aria-hidden>
      <rect width="32" height="32" rx="8" className="logo-tile" />
      <path d="M6.5 9.5h12M12.5 9.5v14" stroke="#fff" />
      <path d="M18 21.7h8" className="logo-line" />
    </svg>
  );
}
