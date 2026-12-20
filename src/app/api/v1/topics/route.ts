import { apiUser, unauthorized } from "@/api/http";
import { handleTopics } from "@/api/v1";
import { getDb } from "@/db/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await apiUser();
  if (!user) return unauthorized();
  return handleTopics(getDb(), user.id);
}
