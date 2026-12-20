import { currentUser, type SessionUser } from "@/lib/session";

/** JSON response for `/api/v1`. Every API response is private and must not be cached. */
export function json(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("Cache-Control", "no-store");
  return Response.json(data, { ...init, headers });
}

/** Error body shared by every `/api/v1` endpoint: `{ "error": { "code", "message" } }`. */
export function apiError(status: number, code: string, message: string): Response {
  return json({ error: { code, message } }, { status });
}

export function unauthorized(): Response {
  return apiError(401, "unauthorized", "Sign in to use the API.");
}

/**
 * The signed-in reader from the session cookie, checked in the database. Returns null instead of
 * redirecting, so `/api/v1` can answer with a JSON 401.
 */
export async function apiUser(): Promise<SessionUser | null> {
  return currentUser();
}
