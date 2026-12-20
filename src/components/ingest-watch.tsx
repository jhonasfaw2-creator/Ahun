"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { refreshNowAction } from "@/app/actions";
import { Icon } from "@/components/icons";

/** Polls /api/status while feeds are refreshing, then reloads the page data once. */
function useIngestWatcher() {
  const router = useRouter();
  const timer = useRef<number | undefined>(undefined);
  const [busy, setBusy] = useState(false);

  const watch = useCallback(() => {
    window.clearTimeout(timer.current);
    setBusy(true);
    const started = Date.now();
    const tick = async () => {
      try {
        const res = await fetch("/api/status", { cache: "no-store" });
        const json = (await res.json()) as { ingesting: boolean };
        if (!json.ingesting || Date.now() - started > 4 * 60 * 1000) {
          setBusy(false);
          router.refresh();
          return;
        }
      } catch {
        setBusy(false);
        return;
      }
      timer.current = window.setTimeout(tick, 2500);
    };
    timer.current = window.setTimeout(tick, 1500);
  }, [router]);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { busy, watch };
}

/** Mounted on Today: records the visit, triggers a refresh when feeds are stale, and picks up new stories. */
export function AutoRefresh({ expectFetching = false, quiet = false }: { expectFetching?: boolean; quiet?: boolean }) {
  const t = useTranslations("IngestWatch");
  const { busy, watch } = useIngestWatcher();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/visit", { method: "POST" })
      .then((r) => r.json() as Promise<{ ingesting: boolean }>)
      .then((j) => {
        if (!cancelled && (j.ingesting || expectFetching)) watch();
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [expectFetching, watch]);

  return busy && !quiet ? (
    <p role="status" className="mt-3 text-sm text-mute">
      {t("checking")}
    </p>
  ) : null;
}

export function RefreshButton() {
  const t = useTranslations("IngestWatch");
  const { busy, watch } = useIngestWatcher();
  return (
    <button
      type="button"
      className="tool"
      disabled={busy}
      aria-label={t("refreshAria")}
      onClick={async () => {
        await refreshNowAction();
        watch();
      }}
    >
      <Icon name="refresh" size={18} className={busy ? "animate-spin" : ""} />
      {busy ? t("checkingButton") : t("refresh")}
    </button>
  );
}
