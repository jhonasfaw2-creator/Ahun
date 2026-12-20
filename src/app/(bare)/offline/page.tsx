import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/wordmark";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("offline") };
}

export default async function OfflinePage() {
  const t = await getTranslations("Offline");
  const tc = await getTranslations("Common");
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-6 px-6 py-12">
      <Wordmark href={null} size="lg" ariaLabel={tc("homeAria")} />
      <div>
        <h1 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">{t("title")}</h1>
        <p className="mt-1.5 text-mute">{t("body")}</p>
      </div>
      <a href="/" className="btn self-start">
        {t("retry")}
      </a>
    </main>
  );
}
