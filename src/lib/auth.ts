import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { nextCookies } from "better-auth/next-js";
import { getDb, type Db } from "@/db/client";
import * as schema from "@/db/schema";
import { cfg } from "@/lib/env";

/** Google sign-in shows up only when both keys are set. */
export function googleEnabled(): boolean {
  const c = cfg();
  return c.googleClientId.length > 0 && c.googleClientSecret.length > 0;
}

export function createAuth(db: Db = getDb()) {
  const c = cfg();
  return betterAuth({
    secret: c.authSecret,
    baseURL: c.publicUrl,
    database: drizzleAdapter(db, { provider: "pg", schema, usePlural: true }),
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    socialProviders: googleEnabled()
      ? { google: { clientId: c.googleClientId, clientSecret: c.googleClientSecret } }
      : {},
    user: {
      additionalFields: {
        // Set by onboarding, never by sign-up input.
        country: { type: "string", required: false, input: false },
        language: { type: "string", required: false, defaultValue: "en", input: false },
      },
    },
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;

const ref = globalThis as unknown as { __ahunAuth?: { db: Db; auth: Auth } };

/** Process-wide Better Auth instance on the process database. */
export function getAuth(): Auth {
  const db = getDb();
  if (!ref.__ahunAuth || ref.__ahunAuth.db !== db) ref.__ahunAuth = { db, auth: createAuth(db) };
  return ref.__ahunAuth.auth;
}
