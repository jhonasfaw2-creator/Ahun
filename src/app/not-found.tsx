import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/wordmark";

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  const tc = await getTranslations("Common");
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-start justify-center gap-5 px-6">
      <Wordmark ariaLabel={tc("homeAria")} />
      <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight">{t("title")}</h1>
      <p className="text-mute">{t("body")}</p>
      <Link href="/" className="btn">
        {t("goToday")}
      </Link>
    </main>
  );
}
