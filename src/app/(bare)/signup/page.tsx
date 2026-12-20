import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignUpForm } from "@/components/auth-forms";
import { Wordmark } from "@/components/wordmark";
import { googleEnabled } from "@/lib/auth";
import { safeNext } from "@/lib/format";
import { currentUser } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Create account" };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  if (await currentUser()) redirect(next);
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-8 px-6 py-12">
      <Wordmark href={null} size="lg" />
      <div>
        <h1 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">Create your Ahun account</h1>
        <p className="mt-1.5 text-mute">Pick your country, language and topics next. It takes a minute.</p>
      </div>
      <SignUpForm next={next} google={googleEnabled()} />
    </main>
  );
}
