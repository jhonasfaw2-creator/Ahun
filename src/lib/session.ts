import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  country: string | null;
  language: string;
}

/** The signed-in user, or null. Always checks the session in the database, not just the cookie. */
export async function currentUser(): Promise<SessionUser | null> {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session) return null;
  const u = session.user as typeof session.user & { country?: string | null; language?: string };
  return { id: u.id, email: u.email, name: u.name, country: u.country ?? null, language: u.language ?? "en" };
}

/** For pages, actions and route handlers: sends visitors without a session to the sign-in page. */
export async function requireUser(): Promise<SessionUser> {
  const user = await currentUser();
  if (!user) redirect("/login");
  return user;
}
