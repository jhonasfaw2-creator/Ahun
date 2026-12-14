import crypto from "node:crypto";
import { cfg } from "@/lib/env";

export const SESSION_COOKIE = "ahun_session";
export const SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export function authEnabled(): boolean {
  return cfg().password.length > 0;
}

function signingKey(): string {
  const { secret, password } = cfg();
  return secret || crypto.createHash("sha256").update(`ahun:${password}`).digest("hex");
}

function mac(payload: string): string {
  return crypto.createHmac("sha256", signingKey()).update(payload).digest("base64url");
}

/** Token format: "<expiry-ms>.<hmac>". */
export function signSession(now = Date.now()): string {
  const exp = String(now + SESSION_MAX_AGE_MS);
  return `${exp}.${mac(exp)}`;
}

export function verifySession(token: string | undefined | null, now = Date.now()): boolean {
  if (!token) return false;
  const dot = token.indexOf(".");
  if (dot < 1) return false;
  const exp = token.slice(0, dot);
  const given = token.slice(dot + 1);
  const expected = mac(exp);
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  const expMs = Number(exp);
  return Number.isFinite(expMs) && expMs > now;
}

export function checkPassword(input: string): boolean {
  const want = crypto.createHash("sha256").update(cfg().password).digest();
  const got = crypto.createHash("sha256").update(input).digest();
  return cfg().password.length > 0 && crypto.timingSafeEqual(want, got);
}

/** Tiny in-memory limiter for login attempts: 8 tries per 10 minutes per key. */
const attempts = new Map<string, { n: number; reset: number }>();
export function loginAllowed(key: string, now = Date.now()): boolean {
  const rec = attempts.get(key);
  if (!rec || rec.reset < now) return true;
  return rec.n < 8;
}
export function loginFailed(key: string, now = Date.now()): void {
  const rec = attempts.get(key);
  if (!rec || rec.reset < now) attempts.set(key, { n: 1, reset: now + 10 * 60 * 1000 });
  else rec.n += 1;
}
export function loginSucceeded(key: string): void {
  attempts.delete(key);
}
