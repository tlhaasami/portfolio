import { content } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-name">{content.name}</p>
    </footer>
  );
}
