import { afterEach, expect, test } from "bun:test";

import { ApplicationCommandType } from "discord.js";

import { commandMention, setCommandIds } from "@/lib/command-mentions";

afterEach(() => setCommandIds([]));

test("falls back to inline code before commands are registered", () => {
  expect(commandMention("export")).toBe("`/export`");
});

test("mentions registered slash commands by ID", () => {
  setCommandIds([
    { id: "123", name: "export", type: ApplicationCommandType.ChatInput },
  ]);

  expect(commandMention("export")).toBe("</export:123>");
});

test("ignores context menu commands, which can't be mentioned", () => {
  setCommandIds([
    { id: "456", name: "Quote This", type: ApplicationCommandType.Message },
  ]);

  expect(commandMention("Quote This")).toBe("`/Quote This`");
});
