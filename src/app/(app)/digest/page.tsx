import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/db/client";
import { TestDigestButton } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { buildDigest } from "@/digest/build";
import { getDigestConfig } from "@/digest/send";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Digest" };
export default async function DigestPage() {
  const user = await requireUser();
  const db = getDb();
  const c = cfg();
  const conf = await getDigestConfig(db, user.id);
  const digest = await buildDigest(db, user.id, { tz: c.tz, publicUrl: c.publicUrl });

  return (
    <>
      <PageHeader title="Morning digest">
        {conf.enabled ? `Sent to ${conf.to} every day at ${conf.time}.` : "Your top stories in one email, ready when you wake up. It is not switched on yet."}{" "}
        <Link href="/settings#digest" className="font-semibold text-link underline underline-offset-2">
          Change schedule
        </Link>
      </PageHeader>

      <p className="mb-3 text-sm font-semibold">Today’s email would look like this</p>
      <iframe title="Digest preview" srcDoc={digest.html} sandbox="" className="h-[660px] w-full rounded-2xl border border-line-strong bg-white" />
      <div className="mt-6">
        <TestDigestButton disabled={!conf.smtpReady || !conf.to} />
        {(!conf.smtpReady || !conf.to) && (
          <p className="mt-3 max-w-prose text-[0.95rem] text-mute">
            To send emails, set <code className="rounded bg-line px-1.5 py-0.5 text-[0.85em]">SMTP_URL</code> in your environment and add an address in{" "}
            <Link href="/settings#digest" className="font-semibold text-link underline underline-offset-2">
              Settings
            </Link>
            .
          </p>
        )}
      </div>
    </>
  );
}
