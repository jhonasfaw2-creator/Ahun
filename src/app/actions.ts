"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { getDb } from "@/db/client";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, isLocale } from "@/i18n/config";
import { EVENT, recordEvent } from "@/events/record";
import { getAuth } from "@/lib/auth";
import { requireUser } from "@/lib/session";
import { USER_SETTING, setUserSetting } from "@/lib/settings";
import { completeOnboarding, setUserLanguage } from "@/lib/users";
import { generateOutline, type Outline, type OutlineInput } from "@/creator/outline";
import { sendDigest } from "@/digest/send";
import { getLocalEmbedderOrNull } from "@/embeddings/local";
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
  const gone = (await getTranslations("Creator"))("storyGone");
  if (!detail) return { ok: false, error: gone };
  const input: OutlineInput = {
    headline: detail.card.headline,
    topicName: detail.card.topicName,
    notes: detail.notes,
    items: detail.items.slice(0, 8).map((i) => ({ sourceName: i.source.name, title: i.title, url: i.url, summary: i.summary })),
  };
  const outline = await generateOutline(input);
  if (!(await patchState(db, user.id, id, { outline: JSON.stringify(outline) }))) return { ok: false, error: gone };
  await recordEvent(db, user.id, EVENT.outlineCreated, { storyId: id, generatedBy: outline.generatedBy });
  return { ok: true, outline };
}

// --- Topics and sources --------------------------------------------------------

export async function startAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const user = await requireUser();
  const db = getDb();
  const language = String(formData.get("language") ?? "");
  const result = await completeOnboarding(db, user.id, {
    country: String(formData.get("country") ?? ""),
    language,
    topicIds: formData.getAll("topic").map(String),
  });
  if (!result.ok) return { ok: false, message: await (await getTranslations("Onboarding.errors"))(result.code) };
  if (isLocale(language)) {
    const store = await cookies();
    store.set(LOCALE_COOKIE, language, { maxAge: LOCALE_COOKIE_MAX_AGE, path: "/", sameSite: "lax" });
  }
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
  const t = await getTranslations("Actions");
  if (!input) return { ok: false, message: t("pasteLink") };
  const db = getDb();
  const result = await addSourceFromInput(db, user.id, input, topic, { embedder: await getLocalEmbedderOrNull() });
  if (!result.ok) {
    const reason = (code: string | undefined) => {
      if (code === "timeout") return t("fetchTimeout");
      if (code === "blocked") return t("fetchBlocked");
      if (code === "http") return t("fetchHttp", { status: result.status ?? "" });
      if (code === "too_large") return t("fetchTooLarge");
      if (code === "bad_url") return t("fetchBadUrl");
      return t("fetchNetwork");
    };
    const message =
      result.code === "topic"
        ? t("chooseTopicForSource")
        : result.code === "duplicate"
          ? t("alreadySource", { name: result.name ?? "" })
          : result.code === "empty"
            ? t("pasteLink")
            : result.code === "scheme"
              ? t("httpsOnly")
              : result.code === "bad_url"
                ? t("badLink")
                : result.code === "youtube"
                  ? t("youtubeChannel")
                  : result.code === "no_feed"
                    ? t("noFeed")
                    : result.code === "unreadable"
                      ? t("unreadableFeed")
                      : result.code === "unreachable"
                        ? t("couldNotReach", { reason: reason(result.fetchCode) })
                        : t("somethingWrong");
    return { ok: false, message };
  }
  await recordEvent(db, user.id, EVENT.sourceAdded, { sourceId: result.source.id, topicId: result.source.topicId, kind: result.source.kind });
  refresh();
  return { ok: true, message: t("addedSource", { name: result.source.name, count: result.preview.count }) };
}

export async function importOpmlAction(_prev: Notice | undefined, formData: FormData): Promise<Notice> {
  const user = await requireUser();
  const file = formData.get("file");
  const topic = String(formData.get("topic") ?? "");
  const t = await getTranslations("Actions");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: t("chooseFile") };
  if (file.size > 2_000_000) return { ok: false, message: t("fileTooLarge") };
  try {
    const db = getDb();
    const result = await importOpml(db, user.id, await file.text(), topic);
    if (result.added) {
      await recordEvent(db, user.id, EVENT.opmlImported, { added: result.added, skipped: result.skipped });
      kickIngest("import", result.sourceIds);
    }
    refresh();
    const skipped = result.skipped ? t("importedSkipped", { count: result.skipped }) : "";
    return { ok: true, message: t("imported", { count: result.added, skipped }) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    return { ok: false, message: message.includes("OPML") ? t("invalidOpml") : message.includes("Unknown topic") ? t("unknownTopic") : t("couldNotReadFile") };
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
  const t = await getTranslations("Actions");
  if (to && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return { ok: false, message: t("badEmail") };
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return { ok: false, message: t("pickTime") };
  await setUserSetting(db, user.id, USER_SETTING.digestTo, to);
  await setUserSetting(db, user.id, USER_SETTING.digestTime, time);
  await setUserSetting(db, user.id, USER_SETTING.digestEnabled, formData.get("enabled") === "on" ? "1" : "0");
  refresh();
  return { ok: true, message: t("saved") };
}

export async function sendTestDigestAction(): Promise<Notice> {
  const user = await requireUser();
  const t = await getTranslations("Actions");
  const result = await sendDigest(getDb(), user.id);
  if (result.sent) return { ok: true, message: t("digestSent", { count: result.count ?? 0 }) };
  const reason =
    result.reason === "SMTP_URL is not set."
      ? t("smtpMissing")
      : result.reason === "No recipient address is set."
        ? t("noRecipient")
        : (result.reason ?? t("digestNotSent"));
  return { ok: false, message: reason };
}

// --- Language ---------------------------------------------------------------------

export async function setLanguageAction(locale: string): Promise<void> {
  const user = await requireUser();
  if (!isLocale(locale)) return;
  await setUserLanguage(getDb(), user.id, locale);
  const store = await cookies();
  store.set(LOCALE_COOKIE, locale, { maxAge: LOCALE_COOKIE_MAX_AGE, path: "/", sameSite: "lax" });
  refresh();
}

// --- Sign out ---------------------------------------------------------------------

export async function logoutAction(): Promise<void> {
  await requireUser();
  await getAuth().api.signOut({ headers: await headers() });
  const store = await cookies();
  store.delete(LOCALE_COOKIE);
  redirect("/login");
}
