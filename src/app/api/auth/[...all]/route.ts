import { getAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Better Auth endpoints: sign-up, sign-in, Google callback, sign-out, session. */
export async function GET(req: Request) {
  return getAuth().handler(req);
}

export async function POST(req: Request) {
  return getAuth().handler(req);
}
