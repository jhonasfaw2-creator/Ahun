import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { getDb } from "@/db/client";
import { TestDigestButton } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { buildDigest } from "@/digest/build";
import { getDigestConfig } from "@/digest/send";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("digest") };
}

export default async function DigestPage() {
  const user = await requireUser();
  const db = getDb();
  const c = cfg();
  const t = await getTranslations("DigestPage");
  const locale = await getLocale();
  const conf = await getDigestConfig(db, user.id);
  const digest = await buildDigest(db, user.id, { tz: c.tz, publicUrl: c.publicUrl, locale });

  return (
    <>
      <PageHeader title={t("title")}>
        {conf.enabled ? t("sentTo", { to: conf.to, time: conf.time }) : t("notOn")}{" "}
        <Link href="/settings#digest" className="font-semibold text-link underline underline-offset-2">
          {t("changeSchedule")}
        </Link>
      </PageHeader>

      <p className="mb-3 text-sm font-semibold">{t("previewIntro")}</p>
      <iframe title={t("iframeTitle")} srcDoc={digest.html} sandbox="" className="h-[660px] w-full rounded-2xl border border-line-strong bg-white" />
      <div className="mt-6">
        <TestDigestButton disabled={!conf.smtpReady || !conf.to} />
        {(!conf.smtpReady || !conf.to) && (
          <p className="mt-3 max-w-prose text-[0.95rem] text-mute">
            {t.rich("smtpNote", {
              code: (chunks) => <code className="rounded bg-line px-1.5 py-0.5 text-[0.85em]">{chunks}</code>,
              settings: (chunks) => (
                <Link href="/settings#digest" className="font-semibold text-link underline underline-offset-2">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        )}
      </div>
    </>
  );
}
