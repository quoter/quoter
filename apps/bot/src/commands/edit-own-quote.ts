import {
  Colors,
  EmbedBuilder,
  InteractionContextType,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { MAX_AUTHOR_LENGTH } from "@/config";
import { getQuote, updateQuote } from "@/db";
import { defineSlashCommand } from "@/lib/command";
import { commandMention } from "@/lib/command-mentions";
import { getGuildId, getGuildLimits } from "@/lib/guild";
import { cleanString, mentionParse, trimQuotes } from "@/lib/utils";

export const EditOwnQuoteCommand = defineSlashCommand({
  cooldown: 10,
  data: new SlashCommandBuilder()
    .setName("edit-own-quote")
    .setDescription("Edit a quote that you created")
    .addIntegerOption((o) =>
      o
        .setName("id")
        .setDescription("The ID of the quote to edit")
        .setRequired(true)
    )
    .addStringOption((o) =>
      o
        .setName("text")
        .setDescription("The updated text of the quote")
        .setRequired(true)
    )
    .addStringOption((o) =>
      o
        .setName("author")
        .setDescription("The updated author of the quote")
        .setMaxLength(MAX_AUTHOR_LENGTH)
    )
    .setContexts(InteractionContextType.Guild),
  async execute(interaction) {
    const id = interaction.options.getInteger("id");
    if (id === null) {
      throw new Error("ID is null");
    }

    const guildId = getGuildId(interaction);
    const quote = getQuote(guildId, id);

    if (!quote) {
      await interaction.reply({
        content: "❌ **|** I couldn't find a quote with that ID.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    if (quote.quoterId !== interaction.user.id) {
      await interaction.reply({
        content: `❌ **|** You can only edit quotes that you created. If you have permission to use ${commandMention("edit-quote")}, you can use that to edit any quote.`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    let author = interaction.options.getString("author");
    author &&= await mentionParse(author, interaction.client);

    const textInput = interaction.options.getString("text");
    if (textInput === null) {
      throw new Error("Text input is null");
    }
    const text = trimQuotes(textInput);

    const { maxQuoteLength } = getGuildLimits(guildId);
    if (text.length > maxQuoteLength) {
      await interaction.reply({
        content: `❌ **|** Quotes cannot be longer than ${maxQuoteLength} characters.`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    updateQuote(guildId, id, {
      author: author ?? undefined,
      editorId: interaction.user.id,
      text,
    });

    await interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setTitle("✅ Edited quote")
          .setColor(Colors.Green)
          .setDescription(
            `"${cleanString(text, false)}"${
              author ? ` - ${cleanString(author, false)}` : ""
            }`
          )
          .setFooter({ text: `Quote #${id}` }),
      ],
    });
  },
});
