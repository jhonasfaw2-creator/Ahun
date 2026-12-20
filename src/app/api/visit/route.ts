import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { ingestIfStale, isIngesting } from "@/ingest/run";
import { recordVisit } from "@/stories/state";

export const dynamic = "force-dynamic";

/** Called when the app opens: remembers the visit and refreshes feeds if they are stale. */
export async function POST() {
  const user = await requireUser();
  const db = getDb();
  await recordVisit(db, user.id);
  await ingestIfStale(cfg().ingestIntervalMin, db);
  return NextResponse.json({ ingesting: await isIngesting(db) });
}
