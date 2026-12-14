import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/forms";
import { Wordmark } from "@/components/wordmark";
import { authEnabled } from "@/lib/auth";
import { safeNext } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (!authEnabled()) redirect("/");
  const next = safeNext((await searchParams).next);
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-8 px-6 py-12">
      <Wordmark href={null} size="lg" />
      <div>
        <h1 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">Sign in to read today’s news</h1>
        <p className="mt-1.5 text-mute">Enter the password you set for this Ahun.</p>
      </div>
      <LoginForm next={next} />
    </main>
  );
}
