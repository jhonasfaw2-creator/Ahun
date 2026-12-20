import type { Db } from "@/db/client";
import { longDay, timeAgo } from "@/lib/time";
import { getToday, type StoryCard } from "@/stories/queries";

export interface Digest {
  subject: string;
  html: string;
  text: string;
  count: number;
  dateLabel: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONT = "'Schibsted Grotesk',-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const INK = "#12163a";
const MUTE = "#545a7e";
const LINE = "#dde1ef";
const SUN = "#ffc21a";

function firstOutlet(card: StoryCard): string {
  return card.sources.slice().sort((a, b) => a.at - b.at)[0]?.name ?? "";
}

function coverageLine(card: StoryCard): string {
  const outlets = `${card.sourceCount} ${card.sourceCount === 1 ? "outlet" : "outlets"}`;
  return card.sourceCount > 1 ? `${outlets}, first ${firstOutlet(card)}` : firstOutlet(card);
}

/** The morning brief: one user's top unread stories as email-safe HTML plus a plain-text twin. */
export async function buildDigest(
  db: Db,
  userId: string,
  opts: { now?: number; tz: string; publicUrl: string; limit?: number },
): Promise<Digest> {
  const now = opts.now ?? Date.now();
  const limit = opts.limit ?? 10;
  const cards = (await getToday(db, userId, { now })).cards.slice(0, limit);
  const dateLabel = longDay(now, opts.tz);
  const link = (c: StoryCard) => `${opts.publicUrl}/story/${c.id}`;

  const subject = cards.length
    ? `Ahun: ${cards.length} ${cards.length === 1 ? "story" : "stories"} for ${dateLabel}`
    : `Ahun: nothing new for ${dateLabel}`;

  const dot = `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${SUN};border:2px solid ${INK};vertical-align:middle;margin-right:6px;"></span>`;

  const rows = cards
    .map(
      (c) => `
      <tr><td style="padding:20px 0;border-top:1px solid ${LINE};">
        <a href="${esc(link(c))}" style="display:block;font:700 20px/1.25 ${FONT};letter-spacing:-0.01em;color:${INK};text-decoration:none;">${esc(c.headline)}</a>
        ${c.summary ? `<div style="margin-top:6px;font:15px/1.5 ${FONT};color:${MUTE};">${esc(c.summary.slice(0, 200))}${c.summary.length > 200 ? "…" : ""}</div>` : ""}
        <div style="margin-top:10px;font:13px/1.4 ${FONT};color:${MUTE};">${dot}<strong style="color:${INK};">${esc(c.topicName)}</strong>&nbsp; ${esc(coverageLine(c))}&nbsp; ${timeAgo(c.lastAt, now)} ago</div>
      </td></tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f2f4fa;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f4fa;"><tr><td align="center" style="padding:24px 12px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;padding:28px 28px 12px;border-radius:14px;">
      <tr><td style="padding-bottom:18px;">
        <div style="font:800 24px/1 ${FONT};letter-spacing:-0.02em;color:${INK};">Ahun</div>
        <div style="margin-top:8px;font:15px/1.3 ${FONT};color:${MUTE};">${esc(dateLabel)}</div>
      </td></tr>
      ${rows || `<tr><td style="padding:28px 0;border-top:1px solid ${LINE};font:16px/1.5 ${FONT};color:${MUTE};">You are all caught up. Nothing new has come in since you last read.</td></tr>`}
      <tr><td style="padding:22px 0 18px;border-top:1px solid ${LINE};">
        <a href="${esc(opts.publicUrl)}" style="display:inline-block;padding:13px 22px;background:${INK};color:#ffffff;border-radius:999px;font:700 15px/1 ${FONT};text-decoration:none;">Open Ahun</a>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;

  const text = [
    `Ahun, ${dateLabel}`,
    "",
    ...(cards.length
      ? cards.flatMap((c, n) => [`${n + 1}. ${c.headline}`, `   ${c.topicName}. ${coverageLine(c)}`, `   ${link(c)}`, ""])
      : ["You are all caught up.", ""]),
    `Open Ahun: ${opts.publicUrl}`,
  ].join("\n");

  return { subject, html, text, count: cards.length, dateLabel };
}
