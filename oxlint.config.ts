import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";

export default defineConfig({
  extends: [core],
  ignorePatterns: core.ignorePatterns,
  overrides: [
    {
      files: ["apps/web/**"],
      plugins: [...(react.plugins ?? []), ...(next.plugins ?? [])],
      rules: {
        ...react.rules,
        ...next.rules,
        "react/function-component-definition": [
          "error",
          { namedComponents: "function-declaration" },
        ],
      },
    },
  ],
  rules: {
    "eslint/func-style": ["error", "declaration"],
  },
});
