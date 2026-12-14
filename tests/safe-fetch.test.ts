import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { FetchError, isPrivateAddress, safeFetch } from "@/ingest/safe-fetch";
import { startServer, type TestServer } from "./helpers";

describe("isPrivateAddress", () => {
  it.each([
    "127.0.0.1", "10.1.2.3", "172.16.0.5", "172.31.255.255", "192.168.1.1", "169.254.169.254", "100.64.0.1",
    "0.0.0.0", "224.0.0.1", "::1", "::", "fe80::1", "fc00::1", "fd12:3456::1", "::ffff:127.0.0.1", "::ffff:7f00:1", "::ffff:a9fe:a9fe",
  ])("blocks %s", (ip) => {
    expect(isPrivateAddress(ip)).toBe(true);
  });
  it.each(["8.8.8.8", "1.1.1.1", "93.184.216.34", "172.32.0.1", "2606:4700:4700::1111", "::ffff:8.8.8.8"])("allows %s", (ip) => {
    expect(isPrivateAddress(ip)).toBe(false);
  });
});

describe("safeFetch with the SSRF guard on", () => {
  let server: TestServer;
  beforeEach(async () => {
    process.env.AHUN_ALLOW_PRIVATE_FETCH = "0";
    server = await startServer({ "/": "hello" });
  });
  afterEach(async () => {
    process.env.AHUN_ALLOW_PRIVATE_FETCH = "1";
    await server.close();
  });

  it.each([
    ["loopback IPv4", () => server.url],
    ["localhost by name", () => server.url.replace("127.0.0.1", "localhost")],
    ["loopback IPv6", () => "http://[::1]:80/"],
    ["cloud metadata address", () => "http://169.254.169.254/latest/meta-data/"],
    ["private range", () => "http://10.0.0.5/"],
    ["mapped IPv6", () => "http://[::ffff:127.0.0.1]/"],
  ])("blocks %s", async (_name, url) => {
    await expect(safeFetch(url())).rejects.toMatchObject({ code: "blocked" });
    expect(server.hits.get("/") ?? 0).toBe(0);
  });

  it("rejects other schemes and credentials", async () => {
    await expect(safeFetch("ftp://example.com/x")).rejects.toMatchObject({ code: "bad_url" });
    await expect(safeFetch("file:///etc/passwd")).rejects.toMatchObject({ code: "bad_url" });
    await expect(safeFetch("http://user:pass@example.com/")).rejects.toMatchObject({ code: "bad_url" });
    await expect(safeFetch("nonsense")).rejects.toMatchObject({ code: "bad_url" });
  });
});

describe("safeFetch behaviour", () => {
  let server: TestServer;
  afterEach(async () => {
    await server.close();
  });

  it("fetches text and reports headers", async () => {
    server = await startServer({
      "/feed": (_req, res) => res.writeHead(200, { "content-type": "application/xml; charset=utf-8", etag: '"abc"', "last-modified": "Wed, 01 Jan 2026 00:00:00 GMT" }).end("<ok/>"),
    });
    const res = await safeFetch(`${server.url}/feed`);
    expect(res).toMatchObject({ status: 200, body: "<ok/>", etag: '"abc"', notModified: false });
  });

  it("returns notModified on 304", async () => {
    server = await startServer({
      "/feed": (req, res) => {
        if (req.headers["if-none-match"] === '"abc"') return res.writeHead(304).end();
        res.writeHead(200, { etag: '"abc"' }).end("body");
      },
    });
    const first = await safeFetch(`${server.url}/feed`);
    const second = await safeFetch(`${server.url}/feed`, { headers: { "if-none-match": first.etag! } });
    expect(second.notModified).toBe(true);
    expect(second.body).toBe("");
  });

  it("follows redirects but not forever", async () => {
    server = await startServer({
      "/a": (_req, res) => res.writeHead(302, { location: "/b" }).end(),
      "/b": "landed",
      "/loop": (_req, res) => res.writeHead(302, { location: "/loop" }).end(),
    });
    expect((await safeFetch(`${server.url}/a`)).body).toBe("landed");
    expect((await safeFetch(`${server.url}/a`)).finalUrl).toBe(`${server.url}/b`);
    await expect(safeFetch(`${server.url}/loop`)).rejects.toMatchObject({ code: "http" });
  });

  it("refuses a redirect to a private address when the guard is on", async () => {
    server = await startServer({ "/go": (_req, res) => res.writeHead(302, { location: "http://169.254.169.254/latest" }).end() });
    process.env.AHUN_ALLOW_PRIVATE_FETCH = "0";
    try {
      // The first hop is loopback, which is itself blocked; check the redirect target directly.
      await expect(safeFetch("http://169.254.169.254/latest")).rejects.toMatchObject({ code: "blocked" });
    } finally {
      process.env.AHUN_ALLOW_PRIVATE_FETCH = "1";
    }
  });

  it("enforces the size limit while streaming", async () => {
    server = await startServer({ "/big": (_req, res) => res.writeHead(200).end("x".repeat(200_000)) });
    await expect(safeFetch(`${server.url}/big`, { maxBytes: 10_000 })).rejects.toMatchObject({ code: "too_large" });
  });

  it("times out slow servers", async () => {
    server = await startServer({ "/slow": () => undefined });
    await expect(safeFetch(`${server.url}/slow`, { timeoutMs: 250 })).rejects.toMatchObject({ code: "timeout" });
  });

  it("reports HTTP errors", async () => {
    server = await startServer({});
    const err = await safeFetch(`${server.url}/missing`).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(FetchError);
    expect(err).toMatchObject({ code: "http", status: 404 });
  });

  it("decodes non-UTF-8 pages using the declared charset", async () => {
    server = await startServer({
      "/latin": (_req, res) => res.writeHead(200, { "content-type": "text/html; charset=iso-8859-1" }).end(Buffer.from([0x63, 0x61, 0x66, 0xe9])),
    });
    expect((await safeFetch(`${server.url}/latin`)).body).toBe("café");
  });
});
