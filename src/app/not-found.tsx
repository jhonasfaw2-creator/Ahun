import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-start justify-center gap-5 px-6">
      <Wordmark />
      <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight">That page is not here</h1>
      <p className="text-mute">The story may have been cleaned up after 30 days, or the link is mistyped. Saved stories are never cleaned up.</p>
      <Link href="/" className="btn">
        Go to Today
      </Link>
    </main>
  );
}
