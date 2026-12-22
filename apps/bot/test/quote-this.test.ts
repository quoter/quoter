import { afterEach, beforeEach, expect, spyOn, test } from "bun:test";

import type { MessageContextMenuCommandInteraction } from "discord.js";

import { QuoteThisCommand } from "@/commands/quote-this";
import { closeDatabase, getQuote, initializeDatabase } from "@/db";
import * as guild from "@/lib/guild";

beforeEach(() => initializeDatabase());
afterEach(() => closeDatabase());

test("Quote This works when the message's channel isn't cached", async () => {
  const limits = spyOn(guild, "getGuildLimits").mockReturnValue({
    maxQuoteLength: 250,
    maxQuotes: 100,
  });
  const interaction = {
    guildId: "guild",
    options: {
      getMessage: () => ({
        author: { tag: "nick" },
        channel: null,
        channelId: "channel",
        content: "a quote",
        id: "message",
      }),
    },
    reply: () => Promise.resolve(),
    user: { id: "1" },
  } as unknown as MessageContextMenuCommandInteraction;

  await QuoteThisCommand.execute(interaction);
  limits.mockRestore();

  expect(getQuote("guild", 1)).toMatchObject({
    originalChannelId: "channel",
    originalMessageId: "message",
    text: "a quote",
  });
});
