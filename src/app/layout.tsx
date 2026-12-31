import type { Metadata } from "next";
import { Geist } from "next/font/google";
import theme from "@/data/theme.json";
import { restoreAccent } from "@/lib/accent";
import { pageMeta, siteDescription, siteTitle, siteUrl } from "@/lib/seo";
import "../styles/tailwind.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMeta({ title: siteTitle, description: siteDescription, path: "/" }),
};

/** Runs before the first paint, so the page never flashes in the wrong theme. */
const setTheme = `try{var t=localStorage.getItem("theme")}catch(e){}if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} scrollbar-none antialiased`}
      data-scroll-behavior="smooth"
      style={{ "--accent": theme.accent } as React.CSSProperties}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: `${setTheme};${restoreAccent}` }} />
        {children}
      </body>
    </html>
  );
}
