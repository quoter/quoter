import {
  afterEach,
  beforeEach,
  expect,
  setSystemTime,
  spyOn,
  test,
} from "bun:test";

import type { Interaction } from "discord.js";

import { closeDatabase, initializeDatabase } from "@/db";
import { interactionCreate, takeCooldown } from "@/events/interaction-create";

beforeEach(() => initializeDatabase());
afterEach(() => {
  setSystemTime();
  closeDatabase();
});

test("reports errors thrown while handling a button", async () => {
  const replies: unknown[] = [];
  const errorLog = spyOn(console, "error").mockImplementation(() => {});
  const interaction = {
    customId: "list-quotes:1:1",
    deferred: false,
    guild: { id: "guild" },
    guildId: "guild",
    isButton: () => true,
    isChatInputCommand: () => false,
    isMessageContextMenuCommand: () => false,
    replied: false,
    reply: (options: unknown) => replies.push(options),
    update: () => {
      throw new Error("button update failed");
    },
    user: { id: "1" },
  } as unknown as Interaction;

  await interactionCreate(interaction);

  expect(replies).toHaveLength(1);
  expect(replies[0]).toMatchObject({
    content: expect.stringContaining("Something went wrong"),
  });
  expect(errorLog).toHaveBeenCalled();
  errorLog.mockRestore();
});

test("cooldowns last until they fully expire", () => {
  const start = Date.now();
  setSystemTime(start);
  expect(takeCooldown("cooldown-test", "1", 2)).toBe(0);

  setSystemTime(start + 1999);
  expect(takeCooldown("cooldown-test", "1", 2)).toBe(1);

  setSystemTime(start + 2000);
  expect(takeCooldown("cooldown-test", "1", 2)).toBe(0);
});
