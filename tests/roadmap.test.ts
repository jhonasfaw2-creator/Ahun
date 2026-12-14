import { describe, expect, it } from "vitest";
import { bar, countPhases, percent, renderProgress } from "@/tooling/roadmap";

const fixture = `# Roadmap

<!-- progress:start -->
old table
<!-- progress:end -->

## Phase 0 · A

- [x] first
- [ ] second

## Phase 1 · B

- [ ] third

## Other

- [ ] not a task
`;

describe("countPhases", () => {
  it("counts done and total tasks per phase, ignoring other sections", () => {
    expect(countPhases(fixture)).toEqual([
      { label: "0 · A", done: 1, total: 2 },
      { label: "1 · B", done: 0, total: 1 },
    ]);
  });
  it("counts upper-case [X] as done", () => {
    expect(countPhases("## Phase 9 · Z\n- [X] a\n")).toEqual([{ label: "9 · Z", done: 1, total: 1 }]);
  });
});

describe("bar", () => {
  it("fills in proportion", () => {
    expect(bar(0, 6)).toBe("░".repeat(20));
    expect(bar(3, 6)).toBe("█".repeat(10) + "░".repeat(10));
    expect(bar(6, 6)).toBe("█".repeat(20));
  });
  it("bar handles zero total", () => {
    expect(bar(0, 0)).toBe("░".repeat(20));
    expect(percent(0, 0)).toBe(0);
  });
});

describe("renderProgress", () => {
  it("replaces the table between the markers and nothing else", () => {
    const out = renderProgress(fixture);
    expect(out).toContain("| Phase | Progress | Done |\n| --- | --- | --- |");
    expect(out).toContain("| **Overall** | `███████░░░░░░░░░░░░░` 33% | 1 / 3 |");
    expect(out).toContain("| 0 · A | `██████████░░░░░░░░░░` 50% | 1 / 2 |");
    expect(out).not.toContain("old table");
    const [before] = fixture.split("<!-- progress:start -->");
    const [, after] = fixture.split("<!-- progress:end -->");
    expect(out.startsWith(before + "<!-- progress:start -->")).toBe(true);
    expect(out.endsWith("<!-- progress:end -->" + after)).toBe(true);
  });
  it("throws when markers are missing", () => {
    expect(() => renderProgress("# x")).toThrow("ROADMAP progress markers not found");
  });
});
