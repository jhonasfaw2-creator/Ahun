import { getDb } from "@/db/client";
import { requireUser } from "@/lib/session";
import { buildOpml } from "@/sources/opml";

export const dynamic = "force-dynamic";

/** Download every source as an OPML file you can import into any other feed reader. */
export async function GET() {
  await requireUser();
  const xml = await buildOpml(getDb());
  return new Response(xml, {
    headers: {
      "Content-Type": "text/x-opml; charset=utf-8",
      "Content-Disposition": 'attachment; filename="ahun-sources.opml"',
      "Cache-Control": "no-store",
    },
  });
}
