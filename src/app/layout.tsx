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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} scrollbar-none antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
