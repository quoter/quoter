import {
  ApplicationCommandType,
  chatInputApplicationCommandMention,
  inlineCode,
} from "discord.js";
import type { ApplicationCommand } from "discord.js";

const slashCommandIds = new Map<string, string>();

/** Remembers the IDs Discord assigned to our slash commands when they were registered. */
export function setCommandIds(
  registered: Iterable<Pick<ApplicationCommand, "id" | "name" | "type">>
): void {
  slashCommandIds.clear();
  for (const command of registered) {
    if (command.type === ApplicationCommandType.ChatInput) {
      slashCommandIds.set(command.name, command.id);
    }
  }
}

/**
 * Formats a slash command as a clickable mention, e.g. `</export:123>`.
 * Falls back to inline code if the command's ID isn't known yet.
 */
export function commandMention(name: string): string {
  const id = slashCommandIds.get(name);
  return id
    ? chatInputApplicationCommandMention(name, id)
    : inlineCode(`/${name}`);
}
