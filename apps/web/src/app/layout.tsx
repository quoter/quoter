import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Figtree, Nunito } from "next/font/google";
import type { ReactNode } from "react";

import { pages, siteUrl } from "@/seo";

import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL(siteUrl),
  title: { default: pages["/"].title, template: "%s | Quoter" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#92c9ff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${figtree.variable} ${nunito.variable}`} lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
