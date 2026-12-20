"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/db/client";
import { EVENT, recordEvent } from "@/events/record";
import { getAuth } from "@/lib/auth";
import { requireUser } from "@/lib/session";
import { USER_SETTING, setUserSetting } from "@/lib/settings";
import { completeOnboarding } from "@/lib/users";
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
  const user = await requireUser();
  const db = getDb();
  if (await setSaved(db, user.id, id, on)) await recordEvent(db, user.id, EVENT.storySaved, { storyId: id, on });
}

export async function readStoryAction(id: number, on: boolean): Promise<void> {
  const user = await requireUser();
  const db = getDb();
  if (await setRead(db, user.id, id, on)) await recordEvent(db, user.id, EVENT.storyRead, { storyId: id, on });
}

export async function hideStoryAction(id: number, on: boolean): Promise<void> {
  const user = await requireUser();
  const db = getDb();
  if (await setDismissed(db, user.id, id, on)) await recordEvent(db, user.id, EVENT.storyHidden, { storyId: id, on });
}

export async function postedStoryAction(id: number, on: boolean): Promise<void> {
  const user = await requireUser();
  const db = getDb();
  if (await setPosted(db, user.id, id, on)) await recordEvent(db, user.id, EVENT.storyPosted, { storyId: id, on });
  revalidatePath("/posted");
}

export async function saveNotesAction(id: number, notes: string): Promise<void> {
  const user = await requireUser();
  await saveNotes(getDb(), user.id, id, notes);
}

export async function makeOutlineAction(id: number): Promise<{ ok: true; outline: Outline } | { ok: false; error: string }> {
  const user = await requireUser();
  const db = getDb();
  const detail = await getStory(db, user.id, id);
  if (!detail) return { ok: false, error: "This story is no longer available." };
  const input: OutlineInput = {
    headline: detail.card.headline,
    topicName: detail.card.topicName,
    notes: detail.notes,
    items: detail.items.slice(0, 8).map((i) => ({ sourceName: i.source.name, title: i.title, url: i.url, summary: i.summary })),
  };
  const outline = await generateOutline(input);
  if (!(await patchState(db, user.id, id, { outline: JSON.stringify(outline) }))) return { ok: false, error: "This story is no longer available." };
  await recordEvent(db, user.id, EVENT.outlineCreated, { storyId: id, generatedBy: outline.generatedBy });
  return { ok: true, outline };
}

// --- Topics and sources --------------------------------------------------------

export async function startAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const user = await requireUser();
  const db = getDb();
  const result = await completeOnboarding(db, user.id, {
    country: String(formData.get("country") ?? ""),
    language: String(formData.get("language") ?? ""),
    topicIds: formData.getAll("topic").map(String),
  });
  if (!result.ok) return { ok: false, message: result.error };
  kickIngest("onboarding");
  refresh();
  redirect("/");
}

export async function toggleTopicAction(id: string, on: boolean): Promise<void> {
  const user = await requireUser();
  await setTopicEnabled(getDb(), user.id, id, on);
  if (on) kickIngest("topic");
  refresh();
}

export async function boostTopicAction(id: string, boost: number): Promise<void> {
  const user = await requireUser();
  await setTopicBoost(getDb(), user.id, id, boost);
  refresh();
}

export async function toggleSourceAction(id: number, on: boolean): Promise<void> {
  const user = await requireUser();
  await setSourceEnabled(getDb(), user.id, id, on);
  refresh();
}

export async function resumeSourceAction(id: number): Promise<void> {
  await requireUser();
  await resumeSource(getDb(), id);
  kickIngest("resume", [id]);
  refresh();
}

export async function removeSourceAction(id: number): Promise<void> {
  const user = await requireUser();
  await removeSource(getDb(), user.id, id);
  refresh();
}

export async function addSourceAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const user = await requireUser();
  const input = String(formData.get("link") ?? "").trim();
  const topic = String(formData.get("topic") ?? "");
  if (!input) return { ok: false, message: "Paste a link first. A website, a YouTube channel, a subreddit or a feed address all work." };
  const db = getDb();
  const result = await addSourceFromInput(db, user.id, input, topic);
  if (!result.ok) return { ok: false, message: result.error };
  await recordEvent(db, user.id, EVENT.sourceAdded, { sourceId: result.source.id, topicId: result.source.topicId, kind: result.source.kind });
  refresh();
  const n = result.preview.count;
  return { ok: true, message: `Added ${result.source.name}. Found ${n} recent ${n === 1 ? "story" : "stories"}.` };
}

export async function importOpmlAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const user = await requireUser();
  const file = formData.get("file");
  const topic = String(formData.get("topic") ?? "");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose an OPML file first." };
  if (file.size > 2_000_000) return { ok: false, message: "That file is larger than 2 MB. Split it into smaller OPML files." };
  try {
    const db = getDb();
    const result = await importOpml(db, user.id, await file.text(), topic);
    if (result.added) {
      await recordEvent(db, user.id, EVENT.opmlImported, { added: result.added, skipped: result.skipped });
      kickIngest("import", result.sourceIds);
    }
    refresh();
    const skipped = result.skipped ? ` ${result.skipped} were already in your sources.` : "";
    return { ok: true, message: `Added ${result.added} ${result.added === 1 ? "source" : "sources"}.${skipped}` };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Could not read that file." };
  }
}

export async function refreshNowAction(): Promise<void> {
  await requireUser();
  kickIngest("manual");
}

// --- Settings ---------------------------------------------------------------------

export async function feedSizeAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const n = Number(formData.get("size"));
  if ([10, 15, 20, 30].includes(n)) await setUserSetting(getDb(), user.id, USER_SETTING.feedSize, String(n));
  refresh();
}

export async function addKeywordAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const action = formData.get("action") === "boost" ? "boost" : "mute";
  await addKeywordRule(getDb(), user.id, action, String(formData.get("keyword") ?? ""));
  refresh();
}

export async function removeKeywordAction(id: number): Promise<void> {
  const user = await requireUser();
  await removeKeywordRule(getDb(), user.id, id);
  refresh();
}

export async function saveDigestAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const user = await requireUser();
  const db = getDb();
  const to = String(formData.get("to") ?? "").trim();
  const time = String(formData.get("time") ?? "");
  if (to && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return { ok: false, message: "That email address does not look right." };
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return { ok: false, message: "Pick a time for the digest." };
  await setUserSetting(db, user.id, USER_SETTING.digestTo, to);
  await setUserSetting(db, user.id, USER_SETTING.digestTime, time);
  await setUserSetting(db, user.id, USER_SETTING.digestEnabled, formData.get("enabled") === "on" ? "1" : "0");
  refresh();
  return { ok: true, message: "Saved." };
}

export async function sendTestDigestAction(): Promise<Notice> {
  const user = await requireUser();
  const result = await sendDigest(getDb(), user.id);
  if (result.sent) return { ok: true, message: `Sent. ${result.count ?? 0} ${result.count === 1 ? "story is" : "stories are"} in today's email.` };
  return { ok: false, message: result.reason ?? "The email could not be sent." };
}

// --- Sign out ---------------------------------------------------------------------

export async function logoutAction(): Promise<void> {
  await requireUser();
  await getAuth().api.signOut({ headers: await headers() });
  redirect("/login");
}
