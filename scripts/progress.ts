import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { countPhases, percent, renderProgress } from "@/tooling/roadmap";

// Usage: npm run progress
// Recounts the ticked boxes in docs/ROADMAP.md and rewrites its progress table.
const file = path.resolve(import.meta.dirname, "..", "docs", "ROADMAP.md");

try {
  const md = readFileSync(file, "utf8");
  const out = renderProgress(md);
  writeFileSync(file, out);
  const phases = countPhases(out);
  const done = phases.reduce((n, p) => n + p.done, 0);
  const total = phases.reduce((n, p) => n + p.total, 0);
  console.log(`Overall: ${done} / ${total} (${percent(done, total)}%)`);
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
