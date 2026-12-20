import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { LOCALE_COOKIE, isLocale, resolveLocale, type Locale } from "@/i18n/config";
import { currentUser } from "@/lib/session";

const loadMessages: Record<Locale, () => Promise<{ default: Record<string, unknown> }>> = {
  en: () => import("../../messages/en.json"),
  am: () => import("../../messages/am.json"),
};

/**
 * Resolve the locale without locale-prefixed routes: an explicit switch cookie wins,
 * otherwise the signed-in reader's saved language, otherwise English.
 */
export default getRequestConfig(async () => {
  const store = await cookies();
  const cookieLocale = store.get(LOCALE_COOKIE)?.value;
  let userLanguage: string | null = null;
  if (!isLocale(cookieLocale)) {
    const user = await currentUser().catch(() => null);
    userLanguage = user?.language ?? null;
  }
  const locale = resolveLocale(cookieLocale, userLanguage);
  const messages = (await loadMessages[locale]()).default;
  return { locale, messages };
});
