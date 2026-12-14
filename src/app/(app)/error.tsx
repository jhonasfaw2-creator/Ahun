"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="max-w-[30rem]">
      <h1 className="text-[1.75rem] font-extrabold tracking-tight">This page did not load</h1>
      <p className="mt-2 text-mute">Something went wrong while reading from the database. Try again. If it keeps happening, check the server log{error.digest ? ` for ${error.digest}` : ""}.</p>
      <button type="button" className="btn mt-5" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
