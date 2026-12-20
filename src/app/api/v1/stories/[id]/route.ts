import { apiUser, unauthorized } from "@/api/http";
import { handleStory } from "@/api/v1";
import { getDb } from "@/db/client";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const user = await apiUser();
  if (!user) return unauthorized();
  return handleStory(getDb(), user.id, (await params).id);
}
