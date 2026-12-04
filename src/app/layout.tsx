import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { me, siteUrl } from "@/content";
import { JsonLd } from "@/components/JsonLd";
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  display: "swap",
});

const title = `${me.name} · ${me.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${me.name}` },
  description: me.summary,
  applicationName: me.name,
  authors: [{ name: me.name, url: siteUrl }],
  creator: me.name,
  keywords: [
    "Easin Arafat",
    "MD Easin Arafat",
    "full-stack developer Bangladesh",
    "software engineer Dhaka",
    "Next.js developer",
    "MERN stack developer",
    "SaaS developer",
    "Chrome extension developer",
  ],
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: me.name,
    title,
    description: me.summary,
    locale: "en_US",
    firstName: "Easin",
    lastName: "Arafat",
  },
  twitter: { card: "summary_large_image", title, description: me.summary },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  other: { "profile:username": "easinarafatbd" },
};

export const viewport: Viewport = {
  themeColor: "#f8eee6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} antialiased`}>
      <body className="min-h-dvh">
        <JsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
