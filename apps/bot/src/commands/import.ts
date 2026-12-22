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

export function createImportSchema(maxQuoteLength: number) {
  const now = Date.now();
  return z
    .object({
      author: z.string().trim().max(MAX_AUTHOR_LENGTH).nullish(),
      createdTimestamp: z.int().nonnegative().max(now).optional(),
      editedTimestamp: z.int().nonnegative().max(now).optional(),
      text: z.string().trim().min(1).max(maxQuoteLength),
    })
    .array()
    .nonempty();
}

/** Parses a response as JSON, or returns undefined if it's malformed. */
export async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch (error) {
    // let download failures, like timeouts, through
    if (!(error instanceof SyntaxError)) {
      throw error;
    }
  }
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

    // downloading the file can take longer than the 3 seconds Discord gives us to
    // reply
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const resp = await fetch(attachment.url, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!resp.ok) {
      throw new Error(`Import download failed: ${resp.status}`);
    }
    const json = await readJson(resp);
    const guildId = getGuildId(interaction);
    const limits = getGuildLimits(guildId);
    const parsed = createImportSchema(limits.maxQuoteLength).safeParse(json);

    if (!parsed.success) {
      await interaction.editReply({
        content:
          "❌ **|** That file is not a valid quote book. Visit [quoter.cc/format](https://quoter.cc/format) for more information.",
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
        await interaction.editReply({
          content: `❌ **|** That file contains too many quotes. You can only have ${error.limit} quotes in this server.`,
        });
        return;
      }
      throw error;
    }

    await interaction.editReply({
      content: `✅ **|** Imported **${parsed.data.length}** quotes.`,
    });
  },
});
