import { afterEach, beforeEach, expect, test } from "bun:test";

import { serializeQuotes } from "@/commands/export";
import { createImportSchema, jsonStringSchema } from "@/commands/import";
import {
  closeDatabase,
  createQuote,
  exportQuotes,
  initializeDatabase,
  updateQuote,
} from "@/db";

beforeEach(() => initializeDatabase());
afterEach(() => closeDatabase());

test("/import checks text length after trimming whitespace", () => {
  const schema = createImportSchema(5);

  expect(schema.safeParse([{ text: "   " }]).success).toBeFalse();
  expect(schema.safeParse([{ text: "  quote  " }]).success).toBeTrue();
  expect(schema.safeParse([{ text: "quotes" }]).success).toBeFalse();
});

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

test("/import parses JSON, and rejects it if it's malformed", () => {
  const schema = jsonStringSchema.pipe(createImportSchema(250));

  expect(schema.safeParse('[{ "text": "quote" }]').data).toEqual([
    { text: "quote" },
  ]);
  expect(schema.safeParse("{not json").success).toBeFalse();
  expect(schema.safeParse("").success).toBeFalse();
});
