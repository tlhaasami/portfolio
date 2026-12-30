import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../styles/tailwind.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const siteUrl = "https://tlhaasami.netlify.app";
const title = "Talha Sami | Full-stack engineer";
const description =
  "Full-stack engineer building web apps, websites and AI tools with TypeScript, React, Next.js, Node.js and PostgreSQL.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: "website",
    images: [{ url: `${siteUrl}/site/og.jpg`, width: 1200, height: 630, alt: "Talha Sami" }],
  },
  twitter: { card: "summary_large_image" },
};

/** Runs before the first paint, so the page never flashes in the wrong theme. */
const setTheme = `try{var t=localStorage.getItem("theme")}catch(e){}if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} scrollbar-none antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
        {children}
      </body>
    </html>
  );
}
