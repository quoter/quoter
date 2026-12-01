import { and, asc, count, eq, isNotNull, isNull, lt, sql } from "drizzle-orm";

import { getDatabase, getSqlite } from "@/db/database";
import { guilds, quotes } from "@/db/schema";
import type { GuildSettings, NewQuote, Quote } from "@/db/schema";

export interface QuoteUpdate {
  text: string;
  author?: string | null;
  editorId: string;
  editedAt?: number;
}

export interface QuotePage {
  quotes: Quote[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export class GuildQuoteLimitError extends Error {
  readonly limit: number;

  constructor(limit: number) {
    super(`Guild quote limit of ${limit} reached`);
    this.limit = limit;
    this.name = "GuildQuoteLimitError";
  }
}

export function getSchemaVersion(): number {
  return (
    getSqlite()
      .query<{ count: number }, []>(
        "SELECT COUNT(*) AS count FROM __drizzle_migrations"
      )
      .get()?.count ?? 0
  );
}

export function ensureGuild(guildId: string, now: number = Date.now()): void {
  getDatabase()
    .insert(guilds)
    .values({ createdAt: now, guildId })
    .onConflictDoUpdate({
      set: { leftAt: null },
      setWhere: isNotNull(guilds.leftAt),
      target: guilds.guildId,
    })
    .run();
}

export function markGuildLeft(guildId: string, now: number = Date.now()): void {
  getDatabase()
    .update(guilds)
    .set({ leftAt: now })
    .where(and(eq(guilds.guildId, guildId), isNull(guilds.leftAt)))
    .run();
}

export function reconcileGuilds(
  currentGuildIds: Iterable<string>,
  now: number = Date.now()
): number {
  const current = new Set(currentGuildIds);
  return getDatabase().transaction(() => {
    for (const guildId of current) {
      ensureGuild(guildId, now);
    }
    const stored = getDatabase()
      .select({ guildId: guilds.guildId })
      .from(guilds)
      .where(isNull(guilds.leftAt))
      .all();
    let marked = 0;
    for (const { guildId } of stored) {
      if (!current.has(guildId)) {
        markGuildLeft(guildId, now);
        marked += 1;
      }
    }
    return marked;
  });
}

export function deleteGuildsLeftBefore(cutoff: number): number {
  return getDatabase()
    .delete(guilds)
    .where(lt(guilds.leftAt, cutoff))
    .returning({ guildId: guilds.guildId })
    .all().length;
}

export function getGuildSettings(guildId: string): GuildSettings | null {
  return (
    getDatabase()
      .select()
      .from(guilds)
      .where(eq(guilds.guildId, guildId))
      .get() ?? null
  );
}

export function setGuildLimits(
  guildId: string,
  limits: { maxQuotes?: number | null }
): void {
  ensureGuild(guildId);
  getDatabase()
    .update(guilds)
    .set(limits)
    .where(eq(guilds.guildId, guildId))
    .run();
}

export function getQuote(guildId: string, quoteNumber: number): Quote | null {
  return (
    getDatabase()
      .select()
      .from(quotes)
      .where(
        and(eq(quotes.guildId, guildId), eq(quotes.quoteNumber, quoteNumber))
      )
      .get() ?? null
  );
}

export function getRandomQuote(
  guildId: string,
  author?: string | null
): Quote | null {
  const condition = author
    ? and(
        eq(quotes.guildId, guildId),
        sql`${quotes.author} = ${author} COLLATE NOCASE`
      )
    : eq(quotes.guildId, guildId);
  return (
    getDatabase()
      .select()
      .from(quotes)
      .where(condition)
      .orderBy(sql`random()`)
      .limit(1)
      .get() ?? null
  );
}

export function countGuildQuotes(guildId: string): number {
  return (
    getDatabase()
      .select({ count: count() })
      .from(quotes)
      .where(eq(quotes.guildId, guildId))
      .get()?.count ?? 0
  );
}

export function listQuotes(
  guildId: string,
  page: number,
  pageSize = 10
): QuotePage {
  const total = countGuildQuotes(guildId);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const rows = getDatabase()
    .select()
    .from(quotes)
    .where(eq(quotes.guildId, guildId))
    .orderBy(asc(quotes.quoteNumber))
    .limit(pageSize)
    .offset((safePage - 1) * pageSize)
    .all();
  return { page: safePage, pageSize, quotes: rows, total, totalPages };
}

export function getSearchCandidates(
  guildId: string
): Pick<Quote, "quoteNumber" | "text" | "author">[] {
  return getDatabase()
    .select({
      author: quotes.author,
      quoteNumber: quotes.quoteNumber,
      text: quotes.text,
    })
    .from(quotes)
    .where(eq(quotes.guildId, guildId))
    .orderBy(asc(quotes.quoteNumber))
    .all();
}

export function updateQuote(
  guildId: string,
  quoteNumber: number,
  update: QuoteUpdate
): Quote | null {
  const existing = getQuote(guildId, quoteNumber);
  if (!existing) {
    return null;
  }
  return (
    getDatabase()
      .update(quotes)
      .set({
        author: update.author === undefined ? existing.author : update.author,
        editedAt: update.editedAt ?? Date.now(),
        editorId: update.editorId,
        text: update.text,
      })
      .where(
        and(eq(quotes.guildId, guildId), eq(quotes.quoteNumber, quoteNumber))
      )
      .returning()
      .get() ?? null
  );
}

export function deleteQuote(guildId: string, quoteNumber: number): boolean {
  return Boolean(
    getDatabase()
      .delete(quotes)
      .where(
        and(eq(quotes.guildId, guildId), eq(quotes.quoteNumber, quoteNumber))
      )
      .returning({ quoteNumber: quotes.quoteNumber })
      .get()
  );
}

/**
 * Deletes every quote in a guild and restarts its quote numbering at 1. Other
 * guild settings, like the quote limit, are kept.
 */
export function wipeGuildQuotes(guildId: string): number {
  return getDatabase().transaction(() => {
    const deleted = getDatabase()
      .delete(quotes)
      .where(eq(quotes.guildId, guildId))
      .returning({ quoteNumber: quotes.quoteNumber })
      .all().length;
    getDatabase()
      .update(guilds)
      .set({ nextQuoteNumber: 1 })
      .where(eq(guilds.guildId, guildId))
      .run();
    return deleted;
  });
}

export function countAllQuotes(): number {
  return (
    getDatabase().select({ count: count() }).from(quotes).get()?.count ?? 0
  );
}

export function exportQuotes(guildId: string): Quote[] {
  return getDatabase()
    .select()
    .from(quotes)
    .where(eq(quotes.guildId, guildId))
    .orderBy(asc(quotes.quoteNumber))
    .all();
}

function allocateQuoteNumber(guildId: string): number {
  const allocation = getDatabase()
    .update(guilds)
    .set({ nextQuoteNumber: sql`${guilds.nextQuoteNumber} + 1` })
    .where(eq(guilds.guildId, guildId))
    .returning({ quoteNumber: sql<number>`${guilds.nextQuoteNumber} - 1` })
    .get();
  if (!allocation) {
    throw new Error("Quote number allocation failed");
  }
  return allocation.quoteNumber;
}

function assertQuoteCapacity(
  guildId: string,
  newQuoteCount: number,
  defaultMaxQuotes: number
): void {
  const settings = getGuildSettings(guildId);
  if (!settings) {
    throw new Error("Guild was not created");
  }
  const limit = settings.maxQuotes ?? defaultMaxQuotes;
  if (countGuildQuotes(guildId) + newQuoteCount > limit) {
    throw new GuildQuoteLimitError(limit);
  }
}

function toInsert(
  guildId: string,
  quoteNumber: number,
  quote: NewQuote
): typeof quotes.$inferInsert {
  return {
    author: quote.author ?? null,
    createdAt: quote.createdAt ?? Date.now(),
    editedAt: quote.editedAt ?? null,
    editorId: quote.editorId ?? null,
    guildId,
    originalChannelId: quote.originalChannelId ?? null,
    originalMessageId: quote.originalMessageId ?? null,
    quoteNumber,
    quoterId: quote.quoterId ?? null,
    text: quote.text,
  };
}

export function createQuote(
  guildId: string,
  quote: NewQuote,
  defaultMaxQuotes: number
): Quote {
  return getDatabase().transaction(() => {
    ensureGuild(guildId);
    assertQuoteCapacity(guildId, 1, defaultMaxQuotes);
    const created = getDatabase()
      .insert(quotes)
      .values(toInsert(guildId, allocateQuoteNumber(guildId), quote))
      .returning()
      .get();
    if (!created) {
      throw new Error("Created quote was not returned");
    }
    return created;
  });
}

export function importQuotes(
  guildId: string,
  newQuotes: NewQuote[],
  defaultMaxQuotes: number
): Quote[] {
  return getDatabase().transaction(() => {
    ensureGuild(guildId);
    assertQuoteCapacity(guildId, newQuotes.length, defaultMaxQuotes);
    return newQuotes.map((quote) => {
      const created = getDatabase()
        .insert(quotes)
        .values(toInsert(guildId, allocateQuoteNumber(guildId), quote))
        .returning()
        .get();
      if (!created) {
        throw new Error("Imported quote was not returned");
      }
      return created;
    });
  });
}
