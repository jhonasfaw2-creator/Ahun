import Link from "next/link";

/** The mark: a sun resting on the horizon line. The same shape the spread line uses for "first". */
export function Sunmark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 22a9 9 0 0 1 18 0z" fill="var(--sun)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 22h26" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ href = "/", size = "md", ariaLabel = "Ahun, home" }: { href?: string | null; size?: "md" | "lg"; ariaLabel?: string }) {
  const big = size === "lg";
  const inner = (
    <span className="inline-flex items-center gap-2.5">
      <Sunmark size={big ? 40 : 28} />
      <span className="flex items-baseline gap-2">
        <span lang="am" className={`font-bold leading-none tracking-tight ${big ? "text-[2.1rem]" : "text-[1.35rem]"}`}>
          አሁን
        </span>
        <span className={`font-semibold text-mute leading-none ${big ? "text-lg" : "text-[0.95rem]"}`}>Ahun</span>
      </span>
    </span>
  );
  return href ? (
    <Link href={href} aria-label={ariaLabel} className="inline-flex rounded-md">
      {inner}
    </Link>
  ) : (
    inner
  );
}
