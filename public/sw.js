/* Ahun service worker: installable app, offline reading of pages you have opened. */
const VERSION = "ahun-v1";
const STATIC = `${VERSION}-static`;
const PAGES = `${VERSION}-pages`;
const MAX_PAGES = 60;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.add(new Request("/offline", { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// The sign-in page asks for everything to be forgotten, so a shared device keeps no old stories.
self.addEventListener("message", (event) => {
  if (event.data === "clear") {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).then(() => caches.open(PAGES)).then((c) => c.add(new Request("/offline", { cache: "reload" }))),
    );
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname === "/sw.js") return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(cacheFirst(req));
    return;
  }
  if (req.mode === "navigate") event.respondWith(networkFirstPage(req));
});

async function cacheFirst(req) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

async function networkFirstPage(req) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(req);
    const isHtml = (res.headers.get("content-type") || "").includes("text/html");
    if (res.ok && !res.redirected && isHtml && !new URL(req.url).pathname.startsWith("/login")) {
      cache.put(req, res.clone());
      trim(cache);
    }
    return res;
  } catch {
    return (await cache.match(req)) || (await cache.match("/offline")) || Response.error();
  }
}

async function trim(cache) {
  const keys = await cache.keys();
  const removable = keys.filter((k) => !k.url.endsWith("/offline"));
  for (const k of removable.slice(0, Math.max(0, removable.length - MAX_PAGES))) await cache.delete(k);
}
