import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { cfg } from "@/lib/env";
import { ingestIfStale, isIngesting } from "@/ingest/run";
import { recordVisit } from "@/stories/state";

export const dynamic = "force-dynamic";

/** Called when the app opens: remembers the visit and refreshes feeds if they are stale. */
export function POST() {
  const db = getDb();
  recordVisit(db);
  ingestIfStale(cfg().ingestIntervalMin, db);
  return NextResponse.json({ ingesting: isIngesting(db) });
}
