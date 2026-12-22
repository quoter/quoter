import { describe, expect, test } from "bun:test";

import type { Client } from "discord.js";

import {
  cleanString,
  mentionParse,
  quoteNotFoundMessage,
  trimQuotes,
} from "@/lib/utils";

describe("cleanString", () => {
  test("escapes Markdown links and replaces newlines", () => {
    expect(cleanString("[one]\ntwo")).toBe("\\[one] two");
  });

  test("preserves newlines when requested", () => {
    expect(cleanString("one\ntwo", false)).toBe("one\ntwo");
  });
});

describe("mentionParse", () => {
  const client = {
    users: {
      fetch: (id: string) =>
        id === "123"
          ? Promise.resolve({ tag: "nick" })
          : Promise.reject(new Error("Unknown User")),
    },
  } as unknown as Client;

  test.each(["<@123>", "<@!123>", "123"])("resolves %s", async (mention) => {
    expect(await mentionParse(mention, client)).toBe("nick");
  });

  test("keeps names that aren't mentions", async () => {
    expect(await mentionParse("Albert Einstein", client)).toBe(
      "Albert Einstein"
    );
  });
});

describe("trimQuotes", () => {
  test("removes a matching pair of double quotes", () => {
    expect(trimQuotes('"a quote"')).toBe("a quote");
  });

  test("preserves unmatched quotes", () => {
    expect(trimQuotes('"a quote')).toBe('"a quote');
  });

  test.each(['"', '""', '" "'])("doesn't make %s blank", (string) => {
    expect(trimQuotes(string)).toBe(string);
  });
});

describe("quoteNotFoundMessage", () => {
  test("explains a missing ID", () => {
    expect(quoteNotFoundMessage(7, null)).toContain("with that ID");
  });

  test("explains a missing author", () => {
    expect(quoteNotFoundMessage(null, "Nick")).toContain("by that author");
  });

  test("explains an empty quote book", () => {
    expect(quoteNotFoundMessage()).toContain("doesn't have any quotes");
  });
});
