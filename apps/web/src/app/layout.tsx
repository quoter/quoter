import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import "./globals.css";

const figtree = localFont({
  src: "./fonts/figtree.woff2",
  variable: "--font-figtree",
  weight: "300 900",
});
const nunito = localFont({
  src: "./fonts/nunito.woff2",
  variable: "--font-nunito",
  weight: "200 1000",
});

const title = "Quoter — The Quote Book for Discord";
const description =
  "Save your friends’ funniest Discord messages in a shared quote book. Find a favorite, get a random quote, or turn it into an inspirational poster.";

export const metadata: Metadata = {
  description,
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://quoter.cc"),
  openGraph: {
    images: [
      {
        alt: "Quoter — Your server’s quote book.",
        height: 630,
        url: "/card.png",
        width: 1200,
      },
    ],
    siteName: "Quoter",
    type: "website",
  },
  title: { default: title, template: "%s | Quoter" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#92c9ff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${figtree.variable} ${nunito.variable}`} lang="en">
      <body>{children}</body>
    </html>
  );
}
