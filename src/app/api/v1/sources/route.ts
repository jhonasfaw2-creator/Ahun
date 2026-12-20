import { apiUser, unauthorized } from "@/api/http";
import { handleSources } from "@/api/v1";
import { getDb } from "@/db/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await apiUser();
  if (!user) return unauthorized();
  return handleSources(getDb(), user.id);
}
