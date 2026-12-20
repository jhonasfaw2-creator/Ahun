import { apiUser, unauthorized } from "@/api/http";
import { handleToday } from "@/api/v1";
import { getDb } from "@/db/client";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await apiUser();
  if (!user) return unauthorized();
  return handleToday(getDb(), user.id, new URL(request.url).searchParams);
}
