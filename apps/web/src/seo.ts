import type { Metadata } from "next";

export const siteUrl = "https://quoter.cc";

export const pages = {
  "/": {
    description:
      "Quoter is a Discord bot that lets you save messages in a shared quote book. Search for a favorite, get a random quote, or turn one into a poster.",
    title: "Quoter — The Quote Book for Discord",
  },
  "/format": {
    description:
      "See the JSON format Quoter uses to import and export Discord quotes, with an example file and the required and optional fields for each quote.",
    title: "Import and Export File Format",
  },
  "/privacy": {
    description:
      "Learn what data Quoter stores about Discord servers and quotes, how long it keeps backups, and how to export or delete your data.",
    title: "Privacy Policy",
  },
  "/terms": {
    description:
      "Read the rules for using Quoter on Discord, what you can save in your quote book, and how to report a violation.",
    title: "Terms of Service",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  return {
    ...pages[path],
    alternates: { canonical: path },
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
      url: path,
    },
  };
}
