import { ArrowUp } from "lucide-react";
import { content, navLinks, socials } from "@/lib/content";

const link = "inline-flex min-h-10 items-center hover:underline underline-offset-4";

export default function Footer() {
  return (
    <footer className="border-t border-white/20 bg-ink text-paper">
      <div className="wrap py-12 md:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-6">
            <p className="title title-2">{content.name}</p>
            <p className="mt-3 max-w-sm leading-relaxed">Full-stack engineer. Web apps, websites and AI tools.</p>
            <a href={`mailto:${content.contactEmail}`} className="link mt-2 inline-block py-2">
              {content.contactEmail}
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-semibold">On this page</h2>
            <ul className="mt-2">
              {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <h2 className="font-semibold">Find me</h2>
            <ul className="mt-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6 text-sm">
          <p>Designed and built by Talha Sami.</p>
          <a href="#top" className="button button-line !min-h-10">
            Back to top
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
