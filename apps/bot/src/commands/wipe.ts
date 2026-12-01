import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  InteractionContextType,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";
import type { ButtonInteraction } from "discord.js";

import { countGuildQuotes, wipeGuildQuotes } from "@/db";
import { buildCustomId, defineSlashCommand } from "@/lib/command";
import { getGuildId } from "@/lib/guild";

const commandName = "wipe";

/** How long the confirmation buttons stay usable, in milliseconds. */
export const confirmationTimeout = 60_000;

function quoteCountLabel(count: number): string {
  return `**${count}** ${count === 1 ? "quote" : "quotes"}`;
}

async function handleButtonPress(
  interaction: ButtonInteraction,
  [action]: string[]
): Promise<void> {
  // The dialog is ephemeral, so only the user who ran /wipe can press these
  if (action === "cancel") {
    await interaction.update({
      components: [],
      content: "↩️ **|** Cancelled. No quotes were deleted.",
    });
    return;
  }

  if (action !== "confirm") {
    return;
  }

  if (Date.now() - interaction.message.createdTimestamp > confirmationTimeout) {
    await interaction.update({
      components: [],
      content:
        "⌛ **|** This confirmation has expired. No quotes were deleted. Use `/wipe` again if you still want to wipe this server's quotes.",
    });
    return;
  }

  const deleted = wipeGuildQuotes(getGuildId(interaction));
  await interaction.update({
    components: [],
    content: `✅ **|** Wiped ${quoteCountLabel(deleted)} from this server's quote book.`,
  });
}

export const WipeCommand = defineSlashCommand({
  cooldown: 10,
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(
      "Permanently delete every quote in this server's quote book"
    )
    .setContexts(InteractionContextType.Guild)
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const count = countGuildQuotes(getGuildId(interaction));
    if (count === 0) {
      await interaction.reply({
        content: "❌ **|** This server doesn't have any quotes to wipe.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    await interaction.reply({
      components: [
        new ActionRowBuilder<ButtonBuilder>().addComponents(
          new ButtonBuilder()
            .setCustomId(buildCustomId(commandName, "confirm"))
            .setLabel(`Delete ${count === 1 ? "1 quote" : `${count} quotes`}`)
            .setStyle(ButtonStyle.Danger),
          new ButtonBuilder()
            .setCustomId(buildCustomId(commandName, "cancel"))
            .setLabel("Cancel")
            .setStyle(ButtonStyle.Secondary)
        ),
      ],
      content: `⚠️ **|** This will permanently delete all ${quoteCountLabel(count)} in this server's quote book, and new quotes will start again from #1. This can't be undone, so consider using \`/export\` first to keep a backup.`,
      flags: MessageFlags.Ephemeral,
    });
  },
  onButton: handleButtonPress,
});
