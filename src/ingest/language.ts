import { and, eq, gt } from "drizzle-orm";
import type { Db } from "@/db/client";
import { items } from "@/db/schema";
import { detectLanguage, UNKNOWN_LANGUAGE } from "@/lib/language";

/** Detect the language of freshly parsed rows in place. */
export async function assignItemLanguages(rows: Array<{ title: string; summary: string; language: string }>): Promise<void> {
  await Promise.all(
    rows.map(async (row) => {
      row.language = await detectLanguage(`${row.title} ${row.summary}`);
    }),
  );
}

export interface BackfillResult {
  updated: number;
}

/**
 * Fill `items.language` for rows that still say "und". Never overwrites a detected language.
 * Idempotent; remaining "und" rows are retried on the next run.
 */
export async function backfillItemLanguages(db: Db, opts: { batchSize?: number } = {}): Promise<BackfillResult> {
  const batchSize = Math.max(1, opts.batchSize ?? 200);
  let after = 0;
  let updated = 0;
  for (;;) {
    const rows = await db
      .select({ id: items.id, title: items.title, summary: items.summary })
      .from(items)
      .where(and(eq(items.language, UNKNOWN_LANGUAGE), gt(items.id, after)))
      .orderBy(items.id)
      .limit(batchSize);
    if (rows.length === 0) break;
    for (const row of rows) {
      after = row.id;
      const language = await detectLanguage(`${row.title} ${row.summary}`);
      if (language === UNKNOWN_LANGUAGE) continue;
      await db
        .update(items)
        .set({ language })
        .where(and(eq(items.id, row.id), eq(items.language, UNKNOWN_LANGUAGE)));
      updated += 1;
    }
  }
  return { updated };
}
