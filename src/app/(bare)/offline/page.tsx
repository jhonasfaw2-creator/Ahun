import type { Metadata } from "next";
import { Wordmark } from "@/components/wordmark";

export const metadata: Metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-6 px-6 py-12">
      <Wordmark href={null} size="lg" />
      <div>
        <h1 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">You are offline</h1>
        <p className="mt-1.5 text-mute">Stories you opened before are still on this device. Go back and open one, or reconnect to see today’s feed.</p>
      </div>
      <a href="/" className="btn self-start">
        Try again
      </a>
    </main>
  );
}
