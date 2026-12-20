import { createTranslator } from "next-intl";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import en from "../messages/en.json";
import am from "../messages/am.json";
import type { Db } from "@/db/client";
import { COUNTRIES, LANGUAGES } from "@/lib/countries";
import { TOPIC_IDS } from "@/i18n/labels";
import { users } from "@/db/schema";
import { isLocale, resolveLocale } from "@/i18n/config";
import { agoLabel, countryLabel, sourceLabel, topicName } from "@/i18n/labels";
import { setUserLanguage } from "@/lib/users";
import { makeUser, resetDb, testDb } from "./db";

function flatten(value: unknown, prefix = ""): Record<string, string> {
  if (typeof value === "string") return { [prefix]: value };
  const out: Record<string, string> = {};
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    Object.assign(out, flatten(child, prefix ? `${prefix}.${key}` : key));
  }
  return out;
}

describe("locale configuration", () => {
  it("accepts only supported locales and falls back to English", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("am")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(resolveLocale("fr", "am", "en")).toBe("am");
    expect(resolveLocale("fr", null, undefined)).toBe("en");
  });
});

describe("message catalogs", () => {
  const english = flatten(en);
  const amharic = flatten(am);

  it("have the same keys in both languages", () => {
    expect(Object.keys(amharic).sort()).toEqual(Object.keys(english).sort());
  });

  it("have no empty values", () => {
    for (const [key, value] of Object.entries({ ...english, ...amharic })) {
      expect(value.trim(), key).not.toBe("");
    }
  });

  it("translate the Amharic catalog instead of copying English", () => {
    const changed = Object.keys(english).filter((key) => english[key] !== amharic[key]);
    expect(changed.length).toBeGreaterThan(Object.keys(english).length * 0.9);
    expect(amharic["Nav.today"]).toBe("ዛሬ");
    expect(amharic["Settings.title"] ?? amharic["Meta.settings"]).toBe("ቅንብሮች");
  });

  it("exposes localized country, source type, topic and time labels", () => {
    expect(countryLabel("am", "ET")).toBe("ኢትዮጵያ");
    expect(sourceLabel("am", { country: "ET", type: "independent" })).toBe("ኢትዮጵያ, ነጻ");
    expect(topicName("am", "world", "World")).toBe("ዓለም");
    expect(agoLabel("en", 0, 3 * 60 * 60 * 1000)).toBe("3h ago");
    expect(agoLabel("am", 0, 3 * 60 * 60 * 1000)).toBe("ከ3h በፊት");
    expect(countryLabel("en", "ET")).toBe("Ethiopia");
  });

  it("covers every onboarding country, language and topic in both catalogs", () => {
    for (const { code } of COUNTRIES) {
      expect(countryLabel("am", code), code).not.toBe(countryLabel("en", code));
    }
    for (const { code } of LANGUAGES) {
      expect(amharic[`Language.${code}`]).toBeTruthy();
    }
    for (const id of TOPIC_IDS) {
      expect(amharic[`TopicNames.${id}.name`], id).toBeTruthy();
      expect(amharic[`TopicNames.${id}.description`], id).toBeTruthy();
    }
  });

  it("formats every message without ICU syntax errors", () => {
    for (const [locale, catalog] of [["en", english], ["am", amharic]] as const) {
      const t = createTranslator({ locale, messages: locale === "en" ? en : am }) as (key: string, values?: Record<string, unknown>) => string;
      for (const [key, message] of Object.entries(catalog)) {
        const args: Record<string, unknown> = {};
        for (const m of message.matchAll(/\{\s*(\w+)\s*(?:,\s*(plural|select)\b)?/g)) {
          const [, name, kind] = m;
          if (!name) continue;
          args[name] = kind === "plural" ? 2 : "sample";
        }
        for (const m of message.matchAll(/<(\w+)>/g)) {
          const tag = m[1];
          if (tag) args[tag] = (chunks: unknown) => chunks;
        }
        expect(() => t(key, args), `${locale}:${key}`).not.toThrow();
      }
    }
  });
});

describe("setUserLanguage", () => {
  let db: Db;
  let user: string;

  beforeAll(async () => {
    db = await testDb();
  });

  beforeEach(async () => {
    await resetDb(db);
    user = await makeUser(db);
  });

  it("persists supported locales and ignores unsupported ones", async () => {
    expect(await setUserLanguage(db, user, "am")).toBe(true);
    expect((await db.select().from(users).where(eq(users.id, user)))[0]?.language).toBe("am");
    expect(await setUserLanguage(db, user, "fr")).toBe(false);
    expect((await db.select().from(users).where(eq(users.id, user)))[0]?.language).toBe("am");
  });
});
