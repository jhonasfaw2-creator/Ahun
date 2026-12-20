"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLanguageAction } from "@/app/actions";
import { LOCALES } from "@/i18n/config";

/** Settings switch: saves the chosen language for this account and updates the interface. */
export function LanguagePicker() {
  const t = useTranslations("Language");
  const locale = useLocale();
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div role="radiogroup" aria-label={t("label")} className="inline-flex rounded-full border border-line-strong p-0.5">
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          role="radio"
          aria-checked={locale === code}
          disabled={pending}
          onClick={() => {
            if (locale === code) return;
            start(async () => {
              await setLanguageAction(code);
              router.refresh();
            });
          }}
          className={`min-h-10 rounded-full px-3.5 text-sm font-semibold ${locale === code ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
        >
          {t(code)}
        </button>
      ))}
    </div>
  );
}
