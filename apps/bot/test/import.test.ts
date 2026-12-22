import { afterEach, beforeEach, expect, setSystemTime, test } from "bun:test";

import { serializeQuotes } from "@/commands/export";
import { createImportSchema, readJson } from "@/commands/import";
import {
  closeDatabase,
  createQuote,
  exportQuotes,
  initializeDatabase,
  updateQuote,
} from "@/db";

beforeEach(() => initializeDatabase());
afterEach(() => {
  setSystemTime();
  closeDatabase();
});

test("/import checks text length after trimming whitespace", () => {
  const schema = createImportSchema(5);

  expect(schema.safeParse([{ text: "   " }]).success).toBeFalse();
  expect(schema.safeParse([{ text: "  quote  " }]).success).toBeTrue();
  expect(schema.safeParse([{ text: "quotes" }]).success).toBeFalse();
});

test.each(["createdTimestamp", "editedTimestamp"])(
  "/import rejects a %s in the future",
  (property) => {
    const now = Date.now();
    setSystemTime(now);
    const schema = createImportSchema(250);

    expect(
      schema.safeParse([{ [property]: now, text: "quote" }]).success
    ).toBeTrue();
    expect(
      schema.safeParse([{ [property]: now + 1, text: "quote" }]).success
    ).toBeFalse();
  }
);

test("/import accepts files from /export", () => {
  createQuote("guild", { createdAt: 1000, text: "unedited" }, 100);
  createQuote("guild", { author: "Nick", createdAt: 1000, text: "old" }, 100);
  updateQuote("guild", 2, { editedAt: 2000, editorId: "1", text: "edited" });

  const exported = JSON.parse(serializeQuotes(exportQuotes("guild")));
  const parsed = createImportSchema(250).safeParse(exported);

  expect(parsed.success).toBeTrue();
  expect(exported).toEqual([
    { createdTimestamp: 1000, quoteNumber: 1, text: "unedited" },
    {
      author: "Nick",
      createdTimestamp: 1000,
      editedTimestamp: 2000,
      quoteNumber: 2,
      text: "edited",
    },
  ]);
});

test("/import limits authors to 100 characters", () => {
  const schema = createImportSchema(250);

  expect(
    schema.safeParse([{ author: "a".repeat(100), text: "quote" }]).success
  ).toBeTrue();
  expect(
    schema.safeParse([{ author: "a".repeat(101), text: "quote" }]).success
  ).toBeFalse();
});

test.each(["{not json", ""])(
  "/import treats malformed JSON as an invalid file: %p",
  async (body) => {
    const json = await readJson(new Response(body));

    expect(createImportSchema(250).safeParse(json).success).toBeFalse();
  }
);

test("/import doesn't treat a failed download as an invalid file", async () => {
  const body = new ReadableStream({
    pull(controller) {
      controller.error(new DOMException("Timed out", "TimeoutError"));
    },
  });

  await expect(readJson(new Response(body))).rejects.toThrow("Timed out");
});
