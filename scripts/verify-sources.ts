import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { sources, topics } from "@/db/schema";
import { fetchSource } from "@/ingest/fetchers";
import { describeError } from "@/ingest/safe-fetch";

// Usage: npm run verify-sources [-- --topic ai] [--all]
// Fetches every built-in feed once (without saving anything) and reports which ones work.
const args = process.argv.slice(2);
const topicFilter = args.includes("--topic") ? args[args.indexOf("--topic") + 1] : undefined;
const includeCustom = args.includes("--all");

const db = await readyDb();
const names = new Map((await db.select().from(topics)).map((t) => [t.id, t.name]));
const list = (await db
  .select()
  .from(sources)
  )
  .filter((s) => (includeCustom || s.builtin) && (!topicFilter || s.topicId === topicFilter));

console.log(`Checking ${list.length} sources...\n`);
const results: Array<{ s: (typeof list)[number]; ok: boolean; note: string }> = [];

let next = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (next < list.length) {
      const s = list[next++];
      try {
        const r = await fetchSource({ ...s, etag: null, lastModified: null });
        const newest = r.items.map((i) => i.publishedAt ?? 0).sort((a, b) => b - a)[0];
        const age = newest ? `${Math.round((Date.now() - newest) / 3_600_000)}h old` : "no dates";
        results.push({ s, ok: r.items.length > 0, note: r.items.length ? `${r.items.length} items, newest ${age}` : "reachable but empty" });
      } catch (err) {
        results.push({ s, ok: false, note: describeError(err) });
      }
    }
  }),
);

results.sort((a, b) => a.s.topicId.localeCompare(b.s.topicId) || a.s.name.localeCompare(b.s.name));
let current = "";
for (const r of results) {
  if (r.s.topicId !== current) {
    current = r.s.topicId;
    console.log(`\n${names.get(current) ?? current}`);
  }
  console.log(`  ${r.ok ? "ok  " : "FAIL"}  ${r.s.name.padEnd(34)} ${r.note}`);
}
const bad = results.filter((r) => !r.ok);
console.log(`\n${results.length - bad.length}/${results.length} sources work.`);
if (bad.length) {
  console.log("To fix a failing built-in source, update its URL in src/packs/catalog.ts (or turn it off on the Sources page).");
}
await closeDb();
process.exit(bad.length ? 1 : 0);
