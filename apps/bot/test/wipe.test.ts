import { afterEach, beforeEach, expect, test } from "bun:test";

import type {
  ButtonInteraction,
  ChatInputCommandInteraction,
} from "discord.js";

import { confirmationTimeout, WipeCommand } from "@/commands/wipe";
import {
  closeDatabase,
  countGuildQuotes,
  createQuote,
  initializeDatabase,
} from "@/db";
import { parseCustomId } from "@/lib/command";

beforeEach(() => initializeDatabase());
afterEach(() => closeDatabase());

interface Reply {
  content: string;
  components?: { toJSON: () => { components: { custom_id: string }[] } }[];
}

function runCommand() {
  const replies: Reply[] = [];
  const interaction = {
    guildId: "guild",
    reply: (options: Reply) => replies.push(options),
    user: { id: "1" },
  } as unknown as ChatInputCommandInteraction;
  return { interaction, replies };
}

async function openDialog() {
  const { interaction, replies } = runCommand();
  await WipeCommand.execute(interaction);
  const customIds =
    replies[0]?.components?.[0]
      ?.toJSON()
      .components.map((button) => button.custom_id) ?? [];
  const [confirm = "", cancel = ""] = customIds;
  return { cancel, confirm, reply: replies[0] };
}

/** Presses a button on a dialog that was posted at `postedAt`. */
async function press(customId: string, postedAt = Date.now()) {
  const updates: Reply[] = [];
  const interaction = {
    guildId: "guild",
    message: { createdTimestamp: postedAt },
    update: (options: Reply) => updates.push(options),
    user: { id: "1" },
  } as unknown as ButtonInteraction;
  const { commandName, args } = parseCustomId(customId);
  expect(commandName).toBe("wipe");
  await WipeCommand.onButton?.(interaction, args);
  return { updates };
}

function seedQuotes() {
  createQuote("guild", { text: "one" }, 100);
  createQuote("guild", { text: "two" }, 100);
}

test("refuses to wipe a server without quotes", async () => {
  const { reply, confirm } = await openDialog();

  expect(reply?.content).toContain("doesn't have any quotes");
  expect(confirm).toBe("");
});

test("wipes the quotes once confirmed", async () => {
  seedQuotes();
  const { reply, confirm } = await openDialog();
  expect(reply?.content).toContain("**2** quotes");
  expect(countGuildQuotes("guild")).toBe(2);

  const { updates } = await press(confirm);

  expect(updates[0]?.content).toContain("Wiped **2** quotes");
  expect(updates[0]?.components).toEqual([]);
  expect(countGuildQuotes("guild")).toBe(0);
});

test("keeps the quotes when cancelled", async () => {
  seedQuotes();
  const { cancel } = await openDialog();

  const { updates } = await press(cancel);

  expect(updates[0]?.content).toContain("Cancelled");
  expect(countGuildQuotes("guild")).toBe(2);
});

test("keeps the quotes when the confirmation has expired", async () => {
  seedQuotes();
  const { confirm } = await openDialog();

  const { updates } = await press(
    confirm,
    Date.now() - confirmationTimeout - 1
  );

  expect(updates[0]?.content).toContain("expired");
  expect(countGuildQuotes("guild")).toBe(2);
});
