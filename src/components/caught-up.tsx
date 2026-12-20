import Link from "next/link";
import { getTranslations } from "next-intl/server";

export async function CaughtUp({ readCount, refreshMin }: { readCount: number; refreshMin: number }) {
  const t = await getTranslations("CaughtUp");
  return (
    <section aria-labelledby="caught-up" className="mt-14 flex flex-col items-center text-center">
      <svg width="132" height="76" viewBox="0 0 132 76" aria-hidden="true" className="overflow-visible">
        <g className="sunrise">
          <path d="M26 60a40 40 0 0 1 80 0z" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        </g>
        <path d="M4 60h124" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="12" cy="60" r="0" />
      </svg>
      <h2 id="caught-up" className="mt-6 text-[1.75rem] font-extrabold tracking-[-0.03em]">
        {t("title")}
      </h2>
      <p className="mt-2 max-w-[28rem] text-mute">{t("body", { minutes: refreshMin })}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {readCount > 0 && (
          <Link href="/?view=read" className="btn btn-quiet">
            {t("seeRead", { count: readCount })}
          </Link>
        )}
        <Link href="/topics" className="btn btn-quiet">
          {t("followMore")}
        </Link>
      </div>
    </section>
  );
}
