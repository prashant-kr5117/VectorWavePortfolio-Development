import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import SiteChrome from "@/components/SiteChrome";
import { SITE_URL, buildMetadata } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for headings. Self-hosted (next/font/local) rather than loaded through
// next/font/google, because Google font downloads fail on the Hostinger build servers
// (see app/services/zoho-bundled-suite/_components/fonts.ts). Same file that page uses.
const manrope = localFont({
  src: "./fonts/manrope-latin-wght.woff2",
  weight: "600 800",
  style: "normal",
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata({
    title: "VectorWave Technologies | Web Development, ERP & AI Solutions",
    description:
      "VectorWave Technologies designs and builds business websites, e-commerce and web apps, and implements Zoho, Odoo and Dynamics 365 ERP with CRM automation and AI for growing businesses.",
    path: "/",
  }),
  verification: {
    google: "neRDqdfkU_CIj2CdW_usGd930c9yq8ty_LUSejZkmSo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}
    >
      {/* Footer is now rendered once, in SiteChrome, instead of individually by every
          page (was a confirmed landmine — a new page that forgot the line would silently
          ship with no footer; see ai-optimization/reports/PRIORITY-MATRIX.md P2-4). */}
      <body className="min-h-full flex flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
