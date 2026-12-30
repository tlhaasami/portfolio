import { ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { content, navLinks, socials } from "@/lib/content";
import { prefixAsset } from "@/utils/prefixAsset";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap pt-12 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-6">
            <Logo className="logo-dark size-14" />
            <p className="title title-3 mt-5 max-w-[15em]">{content.contactHeading} about your next web app, website or AI tool.</p>
            <a href={`mailto:${content.contactEmail}`} className="button button-dark mt-6">
              {content.contactEmail}
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-semibold">On this page</h2>
            <ul className="mt-2">
              {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-link">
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
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="footer-link">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={prefixAsset(s.logo)} alt="" width={18} height={18} loading="lazy" className="brightness-0" />
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/30 pt-5">
          <p>Designed and built by {content.name}.</p>
          <a href="#top" className="footer-link font-semibold">
            Back to top
            <ArrowUp className="size-5" aria-hidden />
          </a>
        </div>
      </div>
      <p className="footer-name" aria-hidden>
        {content.name}
      </p>
    </footer>
  );
}
