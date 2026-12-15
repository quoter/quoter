import type { MetadataRoute } from "next";

import { pages, siteUrl } from "@/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: `${siteUrl}${path}` }));
}
