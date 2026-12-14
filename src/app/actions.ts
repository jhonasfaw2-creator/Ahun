"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/db/client";
import { topics } from "@/db/schema";
import { SESSION_COOKIE, SESSION_MAX_AGE_MS, checkPassword, loginAllowed, loginFailed, loginSucceeded, signSession } from "@/lib/auth";
import { cfg } from "@/lib/env";
import { safeNext } from "@/lib/format";
import { SETTING, setSetting } from "@/lib/settings";
import { generateOutline, type Outline, type OutlineInput } from "@/creator/outline";
import { sendDigest } from "@/digest/send";
import { kickIngest } from "@/ingest/run";
import { importOpml } from "@/sources/opml";
import { addSourceFromInput, removeSource, resumeSource, setSourceEnabled, setTopicBoost, setTopicEnabled } from "@/sources/service";
import { getStory } from "@/stories/queries";
import { addKeywordRule, patchState, removeKeywordRule, saveNotes, setDismissed, setPosted, setRead, setSaved } from "@/stories/state";

const refresh = () => revalidatePath("/", "layout");

export interface Notice {
  ok: boolean;
  message: string;
}

// --- Stories -----------------------------------------------------------------
// Read, hide and save do not revalidate: the row on screen keeps an Undo button until you leave the page.

export async function saveStoryAction(id: number, on: boolean): Promise<void> {
  await setSaved(getDb(), id, on);
}

export async function readStoryAction(id: number, on: boolean): Promise<void> {
  await setRead(getDb(), id, on);
}

export async function hideStoryAction(id: number, on: boolean): Promise<void> {
  await setDismissed(getDb(), id, on);
}

export async function postedStoryAction(id: number, on: boolean): Promise<void> {
  await setPosted(getDb(), id, on);
  revalidatePath("/posted");
}

export async function saveNotesAction(id: number, notes: string): Promise<void> {
  await saveNotes(getDb(), id, notes);
}

export async function makeOutlineAction(id: number): Promise<{ ok: true; outline: Outline } | { ok: false; error: string }> {
  const db = getDb();
  const detail = await getStory(db, id);
  if (!detail) return { ok: false, error: "This story is no longer available." };
  const input: OutlineInput = {
    headline: detail.card.headline,
    topicName: detail.card.topicName,
    notes: detail.notes,
    items: detail.items.slice(0, 8).map((i) => ({ sourceName: i.source.name, title: i.title, url: i.url, summary: i.summary })),
  };
  const outline = await generateOutline(input);
  await patchState(db, id, { outline: JSON.stringify(outline) });
  return { ok: true, outline };
}

// --- Topics and sources --------------------------------------------------------

export async function startAction(formData: FormData): Promise<void> {
  const db = getDb();
  const known = new Set((await db.select({ id: topics.id }).from(topics)).map((t) => t.id));
  const picked = formData.getAll("topic").map(String).filter((id) => known.has(id));
  if (!picked.length) redirect("/?pick=none");
  for (const id of picked) await setTopicEnabled(db, id, true);
  await setSetting(db, SETTING.onboarded, "1");
  kickIngest("onboarding");
  refresh();
  redirect("/");
}

export async function toggleTopicAction(id: string, on: boolean): Promise<void> {
  await setTopicEnabled(getDb(), id, on);
  if (on) kickIngest("topic");
  refresh();
}

export async function boostTopicAction(id: string, boost: number): Promise<void> {
  await setTopicBoost(getDb(), id, boost);
  refresh();
}

export async function toggleSourceAction(id: number, on: boolean): Promise<void> {
  await setSourceEnabled(getDb(), id, on);
  refresh();
}

export async function resumeSourceAction(id: number): Promise<void> {
  await resumeSource(getDb(), id);
  kickIngest("resume", [id]);
  refresh();
}

export async function removeSourceAction(id: number): Promise<void> {
  await removeSource(getDb(), id);
  refresh();
}

export async function addSourceAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const input = String(formData.get("link") ?? "").trim();
  const topic = String(formData.get("topic") ?? "");
  if (!input) return { ok: false, message: "Paste a link first. A website, a YouTube channel, a subreddit or a feed address all work." };
  const result = await addSourceFromInput(getDb(), input, topic);
  if (!result.ok) return { ok: false, message: result.error };
  refresh();
  const n = result.preview.count;
  return { ok: true, message: `Added ${result.source.name}. Found ${n} recent ${n === 1 ? "story" : "stories"}.` };
}

export async function importOpmlAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const file = formData.get("file");
  const topic = String(formData.get("topic") ?? "");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose an OPML file first." };
  if (file.size > 2_000_000) return { ok: false, message: "That file is larger than 2 MB. Split it into smaller OPML files." };
  try {
    const result = await importOpml(getDb(), await file.text(), topic);
    if (result.added) kickIngest("import", result.sourceIds);
    refresh();
    const skipped = result.skipped ? ` ${result.skipped} were already in your sources.` : "";
    return { ok: true, message: `Added ${result.added} ${result.added === 1 ? "source" : "sources"}.${skipped}` };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Could not read that file." };
  }
}

export async function refreshNowAction(): Promise<void> {
  kickIngest("manual");
}

// --- Settings ---------------------------------------------------------------------

export async function feedSizeAction(formData: FormData): Promise<void> {
  const n = Number(formData.get("size"));
  if ([10, 15, 20, 30].includes(n)) await setSetting(getDb(), SETTING.feedSize, String(n));
  refresh();
}

export async function addKeywordAction(formData: FormData): Promise<void> {
  const action = formData.get("action") === "boost" ? "boost" : "mute";
  await addKeywordRule(getDb(), action, String(formData.get("keyword") ?? ""));
  refresh();
}

export async function removeKeywordAction(id: number): Promise<void> {
  await removeKeywordRule(getDb(), id);
  refresh();
}

export async function saveDigestAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const db = getDb();
  const to = String(formData.get("to") ?? "").trim();
  const time = String(formData.get("time") ?? "");
  if (to && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return { ok: false, message: "That email address does not look right." };
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return { ok: false, message: "Pick a time for the digest." };
  await setSetting(db, SETTING.digestTo, to);
  await setSetting(db, SETTING.digestTime, time);
  await setSetting(db, SETTING.digestEnabled, formData.get("enabled") === "on" ? "1" : "0");
  refresh();
  return { ok: true, message: "Saved." };
}

export async function sendTestDigestAction(): Promise<Notice> {
  const result = await sendDigest(getDb());
  if (result.sent) return { ok: true, message: `Sent. ${result.count ?? 0} ${result.count === 1 ? "story is" : "stories are"} in today's email.` };
  return { ok: false, message: result.reason ?? "The email could not be sent." };
}

// --- Sign in ------------------------------------------------------------------------

export async function loginAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const h = await headers();
  const key = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "local").trim();
  if (!loginAllowed(key)) return { ok: false, message: "Too many attempts. Wait ten minutes, then try again." };
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    loginFailed(key);
    return { ok: false, message: "That password is not right." };
  }
  loginSucceeded(key);
  (await cookies()).set(SESSION_COOKIE, signSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: cfg().publicUrl.startsWith("https://"),
    path: "/",
    maxAge: Math.floor(SESSION_MAX_AGE_MS / 1000),
  });
  redirect(safeNext(String(formData.get("next") ?? "/")));
}

export async function logoutAction(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
