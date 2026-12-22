import {
  InteractionContextType,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";
import { z } from "zod";

import { MAX_AUTHOR_LENGTH } from "@/config";
import { GuildQuoteLimitError, importQuotes } from "@/db";
import { defineSlashCommand } from "@/lib/command";
import { getGuildId, getGuildLimits } from "@/lib/guild";

/** Parses a JSON string, so that malformed JSON is a validation error. */
export const jsonStringSchema = z
  .string()
  .transform((string, context): unknown => {
    try {
      return JSON.parse(string);
    } catch {
      context.addIssue("Malformed JSON");
      return z.NEVER;
    }
  });

export function createImportSchema(maxQuoteLength: number) {
  return z
    .object({
      author: z.string().trim().max(MAX_AUTHOR_LENGTH).nullish(),
      createdTimestamp: z.int().nonnegative().optional(),
      editedTimestamp: z.int().nonnegative().optional(),
      text: z.string().trim().min(1).max(maxQuoteLength),
    })
    .array()
    .nonempty();
}

export const ImportCommand = defineSlashCommand({
  cooldown: 60,
  data: new SlashCommandBuilder()
    .setName("import")
    .setDescription("Import a JSON file to this server's quote book")
    .addAttachmentOption((o) =>
      o
        .setName("file")
        .setDescription("The JSON file to import")
        .setRequired(true)
    )
    .setContexts(InteractionContextType.Guild)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const attachment = interaction.options.getAttachment("file");
    if (attachment === null) {
      throw new Error("File is null");
    }

    if (!attachment.contentType?.startsWith("application/json")) {
      await interaction.reply({
        content: "❌ **|** The file must be a JSON file.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    if (attachment.size > 1024 * 1024 * 2) {
      await interaction.reply({
        content:
          "❌ **|** The file cannot be larger than 2 MB. Please split it into multiple files.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const resp = await fetch(attachment.url, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!resp.ok) {
      throw new Error(`Import download failed: ${resp.status}`);
    }
    const json = await resp.text();
    const guildId = getGuildId(interaction);
    const limits = getGuildLimits(guildId);
    const parsed = jsonStringSchema
      .pipe(createImportSchema(limits.maxQuoteLength))
      .safeParse(json);

    if (!parsed.success) {
      await interaction.reply({
        content:
          "❌ **|** That file is not a valid quote book. Visit [quoter.cc/format](https://quoter.cc/format) for more information.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    try {
      importQuotes(
        guildId,
        parsed.data.map((quote) => ({
          author: quote.author,
          createdAt: quote.createdTimestamp,
          editedAt: quote.editedTimestamp,
          text: quote.text,
        })),
        limits.maxQuotes
      );
    } catch (error) {
      if (error instanceof GuildQuoteLimitError) {
        await interaction.reply({
          content: `❌ **|** That file contains too many quotes. You can only have ${error.limit} quotes in this server.`,
          flags: MessageFlags.Ephemeral,
        });
        return;
      }
      throw error;
    }

    await interaction.reply({
      content: `✅ **|** Imported **${parsed.data.length}** quotes.`,
      flags: MessageFlags.Ephemeral,
    });
  },
});
