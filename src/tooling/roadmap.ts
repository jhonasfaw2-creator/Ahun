// Progress bars for docs/ROADMAP.md. Pure functions; scripts/progress.ts does the file I/O.

export interface PhaseCount {
  label: string;
  done: number;
  total: number;
}

const START = "<!-- progress:start -->";
const END = "<!-- progress:end -->";

/** Tasks are `- [ ]` / `- [x]` lines under a `## Phase ` heading, until the next `## ` heading. */
export function countPhases(md: string): PhaseCount[] {
  const phases: PhaseCount[] = [];
  let current: PhaseCount | null = null;
  for (const line of md.split("\n")) {
    if (line.startsWith("## ")) {
      current = line.startsWith("## Phase ") ? { label: line.slice("## Phase ".length).trim(), done: 0, total: 0 } : null;
      if (current) phases.push(current);
      continue;
    }
    if (!current) continue;
    const m = /^- \[( |x|X)\] /.exec(line);
    if (!m) continue;
    current.total++;
    if (m[1] !== " ") current.done++;
  }
  return phases;
}

export function bar(done: number, total: number, width = 20): string {
  const filled = total > 0 ? Math.round((done / total) * width) : 0;
  return "█".repeat(filled) + "░".repeat(width - filled);
}

export function percent(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

const row = (label: string, done: number, total: number) =>
  `| ${label} | \`${bar(done, total)}\` ${percent(done, total)}% | ${done} / ${total} |`;

export function renderProgress(md: string): string {
  const s = md.indexOf(START);
  const e = md.indexOf(END);
  if (s === -1 || e === -1 || e < s) throw new Error("ROADMAP progress markers not found");
  const phases = countPhases(md);
  const done = phases.reduce((n, p) => n + p.done, 0);
  const total = phases.reduce((n, p) => n + p.total, 0);
  const table = [
    "| Phase | Progress | Done |",
    "| --- | --- | --- |",
    row("**Overall**", done, total),
    ...phases.map((p) => row(p.label, p.done, p.total)),
  ].join("\n");
  return md.slice(0, s + START.length) + "\n" + table + "\n" + md.slice(e);
}
