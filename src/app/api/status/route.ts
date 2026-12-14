import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { isIngesting } from "@/ingest/run";
import { SETTING, getNumberSetting } from "@/lib/settings";

export const dynamic = "force-dynamic";

export function GET() {
  const db = getDb();
  return NextResponse.json(
    { ingesting: isIngesting(db), lastIngestAt: getNumberSetting(db, SETTING.lastIngestAt, 0) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
