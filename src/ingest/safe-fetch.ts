import dns from "node:dns";
import net from "node:net";
import { Agent, fetch as undiciFetch } from "undici";
import { cfg } from "@/lib/env";

export type FetchErrorCode = "bad_url" | "blocked" | "timeout" | "http" | "too_large" | "network";

export class FetchError extends Error {
  constructor(
    public code: FetchErrorCode,
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = "FetchError";
  }
}

// ---------------------------------------------------------------------------
// SSRF protection: never connect to private, loopback or link-local addresses.
// ---------------------------------------------------------------------------

const blocked = new net.BlockList();
for (const [net4, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
] as const) {
  blocked.addSubnet(net4, prefix, "ipv4");
}
for (const [net6, prefix] of [
  ["::", 128],
  ["::1", 128],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8],
  ["2001:db8::", 32],
  ["64:ff9b::", 96],
] as const) {
  blocked.addSubnet(net6, prefix, "ipv6");
}

/** Extract the IPv4 address from an IPv4-mapped IPv6 address, if it is one. */
function mappedV4(ip: string): string | null {
  const m = ip.toLowerCase().match(/^(?:0:0:0:0:0:ffff:|::ffff:)(.+)$/);
  if (!m) return null;
  const rest = m[1];
  if (net.isIPv4(rest)) return rest;
  const hex = rest.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (!hex) return null;
  const hi = Number.parseInt(hex[1], 16);
  const lo = Number.parseInt(hex[2], 16);
  return `${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`;
}

export function isPrivateAddress(ip: string): boolean {
  const bare = ip.replace(/^\[|\]$/g, "").split("%")[0];
  const v4 = mappedV4(bare);
  if (v4) return blocked.check(v4, "ipv4");
  if (net.isIPv4(bare)) return blocked.check(bare, "ipv4");
  if (net.isIPv6(bare)) return blocked.check(bare, "ipv6");
  return true; // not an IP at all: refuse
}

type LookupCallback = (err: NodeJS.ErrnoException | null, address: string | dns.LookupAddress[], family?: number) => void;

function guardedLookup(hostname: string, options: dns.LookupOptions, callback: LookupCallback): void {
  dns.lookup(hostname, options, (err, address, family) => {
    if (err) return callback(err, address as string, family);
    const list = Array.isArray(address) ? address : [{ address, family: family ?? 4 }];
    for (const entry of list) {
      if (isPrivateAddress(entry.address)) {
        const e = new Error(`Blocked: ${hostname} resolves to a private address`) as NodeJS.ErrnoException;
        e.code = "EBLOCKED";
        return callback(e, "", 0);
      }
    }
    return callback(null, address, family);
  });
}

let guardedAgent: Agent | undefined;
let openAgent: Agent | undefined;
function agentFor(allowPrivate: boolean): Agent {
  if (allowPrivate) return (openAgent ??= new Agent({ connect: { timeout: 10_000 } }));
  return (guardedAgent ??= new Agent({
    connect: { timeout: 10_000, lookup: guardedLookup as never },
  }));
}

// ---------------------------------------------------------------------------

export interface SafeFetchOptions {
  maxBytes?: number;
  timeoutMs?: number;
  headers?: Record<string, string>;
  maxRedirects?: number;
}

export interface SafeFetchResult {
  status: number;
  finalUrl: string;
  contentType: string;
  etag: string | null;
  lastModified: string | null;
  body: string;
  notModified: boolean;
}

function decodeBody(bytes: Buffer, contentType: string): string {
  let charset = contentType.match(/charset=["']?([\w-]+)/i)?.[1];
  if (!charset) {
    const head = bytes.subarray(0, 300).toString("latin1");
    charset = head.match(/<\?xml[^>]*encoding=["']([\w-]+)["']/i)?.[1] ?? head.match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1];
  }
  try {
    return new TextDecoder(charset ?? "utf-8").decode(bytes);
  } catch {
    return bytes.toString("utf8");
  }
}

export function assertFetchableUrl(raw: string): URL {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new FetchError("bad_url", `Not a valid URL: ${raw}`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new FetchError("bad_url", "Only http and https URLs are allowed");
  }
  if (url.username || url.password) throw new FetchError("bad_url", "URLs with credentials are not allowed");
  if (!cfg().allowPrivateFetch) {
    const host = url.hostname.replace(/^\[|\]$/g, "");
    if (net.isIP(host) && isPrivateAddress(host)) throw new FetchError("blocked", "That address is not allowed");
    if (/^localhost$|\.localhost$|\.local$|\.internal$/i.test(host)) throw new FetchError("blocked", "That address is not allowed");
  }
  return url;
}

/**
 * fetch() for user-supplied URLs: validates every redirect hop, refuses private addresses
 * (checked again at connect time to defeat DNS rebinding), caps size and time.
 */
export async function safeFetch(rawUrl: string, opts: SafeFetchOptions = {}): Promise<SafeFetchResult> {
  const maxBytes = opts.maxBytes ?? 3 * 1024 * 1024;
  const timeoutMs = opts.timeoutMs ?? 12_000;
  const maxRedirects = opts.maxRedirects ?? 5;
  const allowPrivate = cfg().allowPrivateFetch;
  const dispatcher = agentFor(allowPrivate);
  const headers = {
    "user-agent": cfg().userAgent,
    accept: "application/rss+xml, application/atom+xml, application/feed+json, application/json;q=0.9, application/xml;q=0.9, text/xml;q=0.8, text/html;q=0.7, */*;q=0.5",
    "accept-language": "en",
    ...opts.headers,
  };

  let current = assertFetchableUrl(rawUrl);
  const signal = AbortSignal.timeout(timeoutMs);

  for (let hop = 0; hop <= maxRedirects; hop++) {
    let res;
    try {
      res = await undiciFetch(current, { headers, redirect: "manual", signal, dispatcher });
    } catch (err) {
      const e = err as { name?: string; code?: string; cause?: { code?: string; message?: string }; message?: string };
      if (e.name === "TimeoutError" || e.name === "AbortError") throw new FetchError("timeout", `Timed out after ${timeoutMs / 1000}s`);
      const code = e.cause?.code ?? e.code;
      if (code === "EBLOCKED" || e.cause?.message?.includes("private address")) {
        throw new FetchError("blocked", "That address is not allowed");
      }
      throw new FetchError("network", `Could not connect (${code ?? e.cause?.message ?? e.message ?? "network error"})`);
    }

    if (res.status >= 300 && res.status < 400 && res.status !== 304) {
      const location = res.headers.get("location");
      await res.body?.cancel().catch(() => undefined);
      if (!location) throw new FetchError("http", `Redirect without a location (HTTP ${res.status})`, res.status);
      if (hop === maxRedirects) throw new FetchError("http", "Too many redirects");
      current = assertFetchableUrl(new URL(location, current).toString());
      continue;
    }

    const contentType = res.headers.get("content-type") ?? "";
    const base = {
      status: res.status,
      finalUrl: current.toString(),
      contentType,
      etag: res.headers.get("etag"),
      lastModified: res.headers.get("last-modified"),
    };

    if (res.status === 304) {
      await res.body?.cancel().catch(() => undefined);
      return { ...base, body: "", notModified: true };
    }
    if (res.status < 200 || res.status >= 300) {
      await res.body?.cancel().catch(() => undefined);
      throw new FetchError("http", `HTTP ${res.status}`, res.status);
    }

    const declared = Number(res.headers.get("content-length"));
    if (Number.isFinite(declared) && declared > maxBytes) {
      await res.body?.cancel().catch(() => undefined);
      throw new FetchError("too_large", "Response is too large");
    }

    const chunks: Buffer[] = [];
    let total = 0;
    try {
      const reader = res.body?.getReader();
      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel().catch(() => undefined);
          throw new FetchError("too_large", "Response is too large");
        }
        chunks.push(Buffer.from(value));
      }
    } catch (err) {
      if (err instanceof FetchError) throw err;
      const e = err as { name?: string };
      if (e.name === "TimeoutError" || e.name === "AbortError") throw new FetchError("timeout", `Timed out after ${timeoutMs / 1000}s`);
      throw new FetchError("network", "Connection dropped while downloading");
    }
    return { ...base, body: decodeBody(Buffer.concat(chunks), contentType), notModified: false };
  }
  throw new FetchError("http", "Too many redirects");
}

/** Short, human-friendly text for a failed fetch. */
export function describeError(err: unknown): string {
  if (err instanceof FetchError) return err.message;
  if (err instanceof Error) return err.message.slice(0, 200);
  return "Unknown error";
}
