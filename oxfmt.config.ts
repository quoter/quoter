import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

const { sortTailwindcss } = ultracite;

export default defineConfig({
  ...ultracite,
  sortTailwindcss: {
    ...(typeof sortTailwindcss === "object" ? sortTailwindcss : {}),
    stylesheet: "./apps/web/src/app/globals.css",
  },
});
