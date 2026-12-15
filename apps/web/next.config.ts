import type { NextConfig } from "next";

import { github, invite, support, twitter } from "./src/links.ts";

const config: NextConfig = {
  devIndicators: false,
  redirects() {
    const shortcuts = {
      discord: support,
      gh: github,
      git: github,
      github,
      invite,
      support,
      twitter,
      x: twitter,
    };

    return Object.entries(shortcuts).map(([name, destination]) => ({
      destination,
      permanent: true,
      source: `/${name}`,
    }));
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default config;
