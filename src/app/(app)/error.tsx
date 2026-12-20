"use client";

import { useTranslations } from "next-intl";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("ErrorPage");
  const tc = useTranslations("Common");
  return (
    <div className="max-w-[30rem]">
      <h1 className="text-[1.75rem] font-extrabold tracking-tight">{t("title")}</h1>
      <p className="mt-2 text-mute">{t("body", { digest: error.digest ? t("digest", { digest: error.digest }) : "" })}</p>
      <button type="button" className="btn mt-5" onClick={reset}>
        {tc("tryAgain")}
      </button>
    </div>
  );
}
