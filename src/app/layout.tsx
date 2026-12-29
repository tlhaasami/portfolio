import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "../styles/tailwind.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const siteUrl = "https://tlhaasami.netlify.app";
const title = "Talha Sami | Full-stack and automation engineer";
const description =
  "Talha Sami builds full-stack web apps and the automation behind them, using React, Next.js, Node.js, GoHighLevel and n8n.";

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
      className={`${archivo.variable} dark scrollbar-none antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
