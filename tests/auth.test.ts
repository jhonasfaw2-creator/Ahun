import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Db } from "@/db/client";
import { accounts, sessions, users } from "@/db/schema";
import { createAuth } from "@/lib/auth";
import { cfg } from "@/lib/env";
import { resetDb, testDb } from "./db";

let db: Db;
const saved: Record<string, string | undefined> = {};
const setEnv = (k: string, v: string) => {
  if (!(k in saved)) saved[k] = process.env[k];
  process.env[k] = v;
};

const PASSWORD = "correct-horse-9";

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db, { seed: false });
  setEnv("AHUN_AUTH_SECRET", "test-secret-0123456789-0123456789-0123456789");
  setEnv("AHUN_PUBLIC_URL", "http://localhost:3000");
  delete process.env.AHUN_GOOGLE_CLIENT_ID;
  delete process.env.AHUN_GOOGLE_CLIENT_SECRET;
});

afterEach(() => {
  for (const [k, v] of Object.entries(saved)) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  saved.AHUN_GOOGLE_CLIENT_ID = undefined;
  saved.AHUN_GOOGLE_CLIENT_SECRET = undefined;
});

function cookieHeader(headers: Headers): Headers {
  const setCookie = headers.get("set-cookie") ?? "";
  return new Headers({ cookie: setCookie.split(";")[0] });
}

describe("accounts with Better Auth", () => {
  it("signs up and signs in with email and password", async () => {
    const auth = createAuth(db);
    await auth.api.signUpEmail({ body: { email: "a@example.com", password: PASSWORD, name: "A" } });

    const rows = await db.select().from(users);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ email: "a@example.com", name: "A", language: "en", country: null });
    const accountRows = await db.select().from(accounts);
    expect(accountRows).toHaveLength(1);
    expect(accountRows[0]).toMatchObject({ providerId: "credential", userId: rows[0].id });
    expect(accountRows[0].password).toBeTruthy();

    const signIn = await auth.api.signInEmail({ body: { email: "a@example.com", password: PASSWORD }, returnHeaders: true });
    expect(signIn.response.user.email).toBe("a@example.com");
    expect((await db.select().from(sessions)).length).toBeGreaterThan(0);

    const session = await auth.api.getSession({ headers: cookieHeader(signIn.headers) });
    expect(session?.user.email).toBe("a@example.com");
  });

  it("rejects a duplicate email and a short password", async () => {
    const auth = createAuth(db);
    await auth.api.signUpEmail({ body: { email: "a@example.com", password: PASSWORD, name: "A" } });
    await expect(auth.api.signUpEmail({ body: { email: "a@example.com", password: PASSWORD, name: "B" } })).rejects.toThrow();
    await expect(auth.api.signUpEmail({ body: { email: "c@example.com", password: "short", name: "C" } })).rejects.toThrow();
    expect(await db.select().from(users)).toHaveLength(1);
  });

  it("signs out and the session no longer works", async () => {
    const auth = createAuth(db);
    await auth.api.signUpEmail({ body: { email: "a@example.com", password: PASSWORD, name: "A" } });
    const signIn = await auth.api.signInEmail({ body: { email: "a@example.com", password: PASSWORD }, returnHeaders: true });
    const headers = cookieHeader(signIn.headers);
    expect(await auth.api.getSession({ headers })).not.toBeNull();
    await auth.api.signOut({ headers });
    expect(await auth.api.getSession({ headers })).toBeNull();
  });

  it("google provider is configured only with both keys", async () => {
    const without = createAuth(db).options.socialProviders ?? {};
    expect(without.google).toBeUndefined();

    setEnv("AHUN_GOOGLE_CLIENT_ID", "client-id");
    setEnv("AHUN_GOOGLE_CLIENT_SECRET", "client-secret");
    const withBoth = createAuth(db).options.socialProviders ?? {};
    expect(withBoth.google).toMatchObject({ clientId: "client-id", clientSecret: "client-secret" });
  });

  it("new users start in English with no country", async () => {
    const auth = createAuth(db);
    await auth.api.signUpEmail({ body: { email: "a@example.com", password: PASSWORD, name: "A" } });
    const [row] = await db.select().from(users);
    expect(row.language).toBe("en");
    expect(row.country).toBeNull();
  });
});

describe("auth settings", () => {
  it("authSecret defaults in development and reads AHUN_AUTH_SECRET", () => {
    setEnv("AHUN_AUTH_SECRET", "");
    expect(cfg().authSecret).toContain("ahun-insecure-development-secret");
    setEnv("AHUN_AUTH_SECRET", "custom-secret");
    expect(cfg().authSecret).toBe("custom-secret");
  });

  it("google keys are read from the environment", () => {
    setEnv("AHUN_GOOGLE_CLIENT_ID", "id-1");
    setEnv("AHUN_GOOGLE_CLIENT_SECRET", "secret-1");
    expect(cfg().googleClientId).toBe("id-1");
    expect(cfg().googleClientSecret).toBe("secret-1");
  });
});
