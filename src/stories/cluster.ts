import { and, eq, gte, inArray } from "drizzle-orm";
import type { Db } from "@/db/client";
import { items, sources, stories, storyState } from "@/db/schema";
import { cosineSimilarity } from "@/embeddings/math";
import { stripSourceSuffix } from "@/lib/text";

// ---------------------------------------------------------------------------
// Similarity
// ---------------------------------------------------------------------------

/** Token signature: bare token -> weight (entities count double). */
export interface Sig {
  map: Map<string, number>;
  total: number;
}

export function makeSig(tokens: string[]): Sig {
  const map = new Map<string, number>();
  let total = 0;
  for (const t of tokens) {
    const entity = t.startsWith("^");
    const bare = entity ? t.slice(1) : t;
    const w = entity ? 2 : 1;
    const prev = map.get(bare);
    if (prev === undefined) {
      map.set(bare, w);
      total += w;
    } else if (w > prev) {
      map.set(bare, w);
      total += w - prev;
    }
  }
  return { map, total };
}

export interface Similarity {
  score: number;
  shared: number;
  sharedEntities: number;
}

/** Weighted cosine similarity of two token signatures. */
export function compareSigs(a: Sig, b: Sig): Similarity {
  const [small, large] = a.map.size <= b.map.size ? [a, b] : [b, a];
  let weight = 0;
  let shared = 0;
  let sharedEntities = 0;
  for (const [tok, w] of small.map) {
    const other = large.map.get(tok);
    if (other === undefined) continue;
    const m = Math.max(w, other);
    weight += m;
    shared += 1;
    if (m === 2) sharedEntities += 1;
  }
  const denom = Math.sqrt(a.total * b.total);
  return { score: denom === 0 ? 0 : weight / denom, shared, sharedEntities };
}

export function similarity(a: string[], b: string[]): Similarity {
  return compareSigs(makeSig(a), makeSig(b));
}

/**
 * Decide whether two items describe the same event.
 *
 * Generic news words ("police arrest man after shooting in city") are not enough on their own,
 * so a match needs shared names/numbers/acronyms, or a very high overlap of ordinary words.
 * When both items carry a title embedding, a high cosine similarity is also enough. Cross-language
 * pairs use a lower threshold because translated headlines sit closer together than paraphrases.
 */
export const EMBED_THRESHOLD_SAME = 0.95;
export const EMBED_THRESHOLD_CROSS = 0.86;

export interface MatchOptions {
  /** Override the same-language cosine threshold. 1.01 turns the embedding rule off. */
  sameThreshold?: number;
  /** Override the cross-language cosine threshold. 1.01 turns it off. */
  crossThreshold?: number;
}

export interface MatchItem {
  canonicalUrl: string;
  sig: Sig;
  /** L2-normalized title embedding, when one has been stored. */
  embedding?: ArrayLike<number> | null;
  /** ISO 639-1 code, or "und" when the detector was unsure. */
  language?: string;
}

/** A known language difference is the only case that gets the cross-language threshold. */
function isCrossLanguage(a?: string, b?: string): boolean {
  return !!a && !!b && a !== "und" && b !== "und" && a !== b;
}

export function isSameStory(a: MatchItem, b: MatchItem, opts: MatchOptions = {}): boolean {
  if (a.canonicalUrl === b.canonicalUrl) return true;
  const s = compareSigs(a.sig, b.sig);
  if (s.sharedEntities >= 2 && s.shared >= 2 && s.score >= 0.6) return true;
  if (s.sharedEntities >= 1 && s.shared >= 3 && s.score >= 0.5) return true;
  if (s.shared >= 4 && s.score >= 0.7) return true;
  if (a.embedding && b.embedding) {
    const threshold = isCrossLanguage(a.language, b.language)
      ? (opts.crossThreshold ?? EMBED_THRESHOLD_CROSS)
      : (opts.sameThreshold ?? EMBED_THRESHOLD_SAME);
    if (cosineSimilarity(a.embedding, b.embedding) >= threshold) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Clustering new items into stories
// ---------------------------------------------------------------------------

const WINDOW_MS = 72 * 60 * 60 * 1000;

interface Member {
  itemId: number;
  storyId: number;
  canonicalUrl: string;
  sig: Sig;
  embedding: number[] | null;
  language: string;
  publishedAt: number;
}

export interface ClusterResult {
  created: number;
  merged: number;
  touched: number[];
}

async function mergeState(db: Db, keep: number, drop: number, now: number): Promise<void> {
  const [k] = await db.select().from(storyState).where(eq(storyState.storyId, keep)).limit(1);
  const [d] = await db.select().from(storyState).where(eq(storyState.storyId, drop)).limit(1);
  if (!d) return;
  if (!k) {
    await db.update(storyState).set({ storyId: keep }).where(eq(storyState.storyId, drop));
    return;
  }
  await db
    .update(storyState)
    .set({
      savedAt: k.savedAt ?? d.savedAt,
      readAt: k.readAt ?? d.readAt,
      dismissedAt: k.dismissedAt ?? d.dismissedAt,
      postedAt: k.postedAt ?? d.postedAt,
      notes: [k.notes, d.notes].filter(Boolean).join("\n\n"),
      outline: k.outline ?? d.outline,
      updatedAt: now,
    })
    .where(eq(storyState.storyId, keep));
}

/**
 * Assign freshly inserted items to stories: join an existing story when the headline or URL
 * matches, merge stories that turn out to be the same event, otherwise start a new story.
 */
export async function clusterItems(db: Db, itemIds: number[], now = Date.now(), opts: MatchOptions = {}): Promise<ClusterResult> {
  const result: ClusterResult = { created: 0, merged: 0, touched: [] };
  if (!itemIds.length) return result;
  const touched = new Set<number>();

  const fresh = await db.select().from(items).where(inArray(items.id, itemIds)).orderBy(items.id);
  const byTopic = new Map<string, typeof fresh>();
  for (const it of fresh) {
    if (it.storyId !== null) continue;
    (byTopic.get(it.topicId) ?? byTopic.set(it.topicId, []).get(it.topicId)!).push(it);
  }

  await db.transaction(async (tx) => {
    const txDb = tx as unknown as Db;
    for (const [topicId, list] of byTopic) {
      list.sort((a, b) => a.publishedAt - b.publishedAt);
      const oldest = list[0].publishedAt - WINDOW_MS;

      // Existing members of recent stories in this topic, indexed by token for fast lookup.
      const members: Member[] = (
        await tx
          .select({
            itemId: items.id,
            storyId: items.storyId,
            canonicalUrl: items.canonicalUrl,
            tokens: items.tokens,
            embedding: items.embedding,
            language: items.language,
            publishedAt: items.publishedAt,
          })
          .from(items)
          .where(and(eq(items.topicId, topicId), gte(items.publishedAt, oldest)))
          .orderBy(items.id)
      )
        .filter((r) => r.storyId !== null)
        .map((r) => ({
          itemId: r.itemId,
          storyId: r.storyId as number,
          canonicalUrl: r.canonicalUrl,
          sig: makeSig(r.tokens.split(" ").filter(Boolean)),
          embedding: r.embedding,
          language: r.language,
          publishedAt: r.publishedAt,
        }));

      const byToken = new Map<string, Member[]>();
      const byUrl = new Map<string, Member[]>();
      const add = (m: Member) => {
        for (const tok of m.sig.map.keys()) (byToken.get(tok) ?? byToken.set(tok, []).get(tok)!).push(m);
        (byUrl.get(m.canonicalUrl) ?? byUrl.set(m.canonicalUrl, []).get(m.canonicalUrl)!).push(m);
      };
      members.forEach(add);

      for (const item of list) {
        const probe = {
          canonicalUrl: item.canonicalUrl,
          sig: makeSig(item.tokens.split(" ").filter(Boolean)),
          embedding: item.embedding,
          language: item.language,
        };
        const candidates = new Set<Member>(byUrl.get(item.canonicalUrl) ?? []);
        for (const tok of probe.sig.map.keys()) for (const m of byToken.get(tok) ?? []) candidates.add(m);
        // Embedded items also compare against every embedded member of the topic in the time window.
        if (item.embedding) {
          for (const m of members) {
            if (m.embedding && Math.abs(m.publishedAt - item.publishedAt) <= WINDOW_MS) candidates.add(m);
          }
        }

        const matched = new Set<number>();
        for (const m of candidates) {
          if (Math.abs(m.publishedAt - item.publishedAt) > WINDOW_MS) continue;
          if (isSameStory(probe, m, opts)) matched.add(m.storyId);
        }

        let target: number;
        if (matched.size === 0) {
          const [row] = await tx
            .insert(stories)
            .values({ topicId, headline: item.title, firstAt: item.publishedAt, lastAt: item.publishedAt, createdAt: now, updatedAt: now })
            .returning({ id: stories.id });
          target = row.id;
          result.created += 1;
        } else {
          const ids = [...matched].sort((a, b) => a - b);
          target = ids[0];
          for (const other of ids.slice(1)) {
            await tx.update(items).set({ storyId: target }).where(eq(items.storyId, other));
            await mergeState(txDb, target, other, now);
            await tx.delete(stories).where(eq(stories.id, other));
            for (const m of members) if (m.storyId === other) m.storyId = target;
            touched.delete(other);
            result.merged += 1;
          }
        }

        await tx.update(items).set({ storyId: target }).where(eq(items.id, item.id));
        const member: Member = {
          itemId: item.id,
          storyId: target,
          canonicalUrl: item.canonicalUrl,
          sig: probe.sig,
          embedding: item.embedding,
          language: item.language,
          publishedAt: item.publishedAt,
        };
        members.push(member);
        add(member);
        touched.add(target);
      }
    }
  });

  for (const id of touched) await refreshStory(db, id, now);
  result.touched = [...touched];
  return result;
}

// ---------------------------------------------------------------------------
// Story statistics
// ---------------------------------------------------------------------------

/** Recompute headline, lead item, coverage and timestamps from a story's items. */
export async function refreshStory(db: Db, storyId: number, now = Date.now()): Promise<void> {
  const rows = await db
    .select({ item: items, weight: sources.weight })
    .from(items)
    .innerJoin(sources, eq(items.sourceId, sources.id))
    .where(eq(items.storyId, storyId))
    .orderBy(items.id);

  if (rows.length === 0) {
    await db.delete(stories).where(eq(stories.id, storyId));
    return;
  }

  const lead = rows.slice().sort((a, b) => {
    if (b.weight !== a.weight) return b.weight - a.weight;
    const sa = a.item.summary ? 1 : 0;
    const sb = b.item.summary ? 1 : 0;
    if (sb !== sa) return sb - sa;
    return a.item.publishedAt - b.item.publishedAt;
  })[0];

  const perSource = new Map<number, number>();
  for (const r of rows) perSource.set(r.item.sourceId, Math.max(perSource.get(r.item.sourceId) ?? 0, r.weight));
  const coverage = [...perSource.values()].reduce((a, b) => a + b, 0);

  const summary =
    lead.item.summary ||
    rows
      .map((r) => r.item.summary)
      .sort((a, b) => b.length - a.length)[0] ||
    "";
  const imageUrl = lead.item.imageUrl ?? rows.find((r) => r.item.imageUrl)?.item.imageUrl ?? null;

  // Rising detection: story gains new outlets within a 10-minute window.
  // A story is "rising" if it gains at least 2 new outlets within 10 minutes of its first appearance.
  const tenMinMs = 10 * 60 * 1000;
  let risingAt: number | null = null;
  let risingVelocity = 0;

  if (rows.length >= 2) {
    // Get the published times of the first two items
    const firstPublishedAt = rows[0].item.publishedAt;
    const secondPublishedAt = rows[1].item.publishedAt;
    // Check if the second item was published within 10 minutes of the first
    const timeSinceFirst = firstPublishedAt - secondPublishedAt;
    if (timeSinceFirst <= tenMinMs && timeSinceFirst >= 0) {
      // Story is rising - gained a new outlet quickly
      risingAt = firstPublishedAt;
      risingVelocity = 1; // at least one new outlet within 10 min
    }
  }

  await db
    .update(stories)
    .set({
      headline: stripSourceSuffix(lead.item.title),
      leadItemId: lead.item.id,
      summary,
      imageUrl,
      firstAt: Math.min(...rows.map((r) => r.item.publishedAt)),
      lastAt: Math.max(...rows.map((r) => r.item.publishedAt)),
      itemCount: rows.length,
      sourceCount: perSource.size,
      coverage,
      maxPoints: Math.max(0, ...rows.map((r) => r.item.points)),
      risingAt,
      updatedAt: now,
    })
    .where(eq(stories.id, storyId));
}
