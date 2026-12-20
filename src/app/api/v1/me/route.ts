import { apiUser, unauthorized } from "@/api/http";
import { handleMe } from "@/api/v1";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await apiUser();
  if (!user) return unauthorized();
  return handleMe(user);
}
