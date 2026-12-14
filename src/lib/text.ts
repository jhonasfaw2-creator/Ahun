const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", copy: "©", reg: "®", trade: "™", euro: "€",
  pound: "£", laquo: "«", raquo: "»", middot: "·", bull: "•", times: "×", deg: "°",
};

export function decodeEntities(input: string): string {
  return input.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (match, entity: string) => {
    if (entity[0] === "#") {
      const hex = entity[1] === "x" || entity[1] === "X";
      const code = hex ? Number.parseInt(entity.slice(2), 16) : Number.parseInt(entity.slice(1), 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return match;
      try {
        return String.fromCodePoint(code);
      } catch {
        return match;
      }
    }
    return NAMED[entity.toLowerCase()] ?? match;
  });
}

/** HTML or escaped HTML to single-line plain text. */
export function stripHtml(html: string): string {
  const hasMarkup = (s: string) => /<\/?[a-z][^>]*>/i.test(s) || /&lt;\/?[a-z][^&]*&gt;/i.test(s);
  let out = html;
  // Some feeds escape their markup once or twice (&amp;lt;p&amp;gt;), so repeat until it is plain text.
  for (let pass = 0; pass < 3; pass++) {
    out = decodeEntities(
      out
        .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
        .replace(/<br\s*\/?>|<\/(p|div|li|h\d)>/gi, " ")
        .replace(/<[^>]*>/g, " "),
    );
    if (!hasMarkup(out)) break;
  }
  return out.replace(/\s+/g, " ").trim();
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

export function firstImageUrl(html: string): string | undefined {
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? decodeEntities(m[1]) : undefined;
}

export function isHttpUrl(value: string | undefined | null): value is string {
  if (!value) return false;
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

const TRACKING = /^(utm_.+|fbclid|gclid|dclid|msclkid|mc_cid|mc_eid|igshid|ref|ref_src|ref_url|cmp|cmpid|ocid|ito|at_medium|at_campaign|xtor|taid|share|source|spm|_hsenc|_hsmi|s_cid|sr_share|rss|feedType|feedName|partner)$/i;

/** Normalise a URL so the same article from different feeds compares equal. */
export function canonicalizeUrl(raw: string): string {
  try {
    const u = new URL(raw.trim());
    const host = u.hostname.toLowerCase().replace(/^(www|m|amp|mobile)\./, "");
    const params = [...u.searchParams.entries()].filter(([k]) => !TRACKING.test(k)).sort(([a], [b]) => a.localeCompare(b));
    let pathname = u.pathname.replace(/\/{2,}/g, "/");
    if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "");
    pathname = pathname.replace(/\/amp$/i, "");
    const q = params.length ? `?${params.map(([k, v]) => `${k}=${v}`).join("&")}` : "";
    return `${host}${pathname}${q}`;
  } catch {
    return raw.trim().toLowerCase();
  }
}

// ---------------------------------------------------------------------------
// Title tokens used for clustering
// ---------------------------------------------------------------------------

const STOP = new Set(
  `a an the and or but nor of to in on at by for from with without into onto over under about after before between during against
   as is are was were be been being am do does did done has have had having it its this that these those there here he she they them his her their
   we our you your i me my us who whom whose which what when where why how not no yes can could will would shall should may might must than then so such very just also still
   new says said say report reports reported amid per via vs live latest update updates breaking`
    .split(/\s+/)
    .filter(Boolean),
);

/** Remove a trailing " - Outlet Name" or " | Outlet" from a headline. */
export function stripSourceSuffix(title: string): string {
  const m = title.match(/^(.{20,}?)\s+(?:[-–—|•·]|::)\s+([^-–—|•·]{2,40})$/);
  if (!m) return title;
  if (m[2].trim().split(/\s+/).length > 5) return title;
  return m[1].trim();
}

function stem(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 5 && /(ches|shes|sses|xes|zes)$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") && !word.endsWith("us")) return word.slice(0, -1);
  return word;
}

/**
 * Tokenise a headline for similarity. Entity-like words (capitalised mid-sentence, acronyms,
 * numbers) are prefixed with "^" and count double in the similarity score.
 */
export function titleTokens(title: string): string[] {
  const cleaned = decodeEntities(stripSourceSuffix(title))
    .replace(/[’‘]s\b/gi, "")
    .replace(/['’‘`]/g, "");
  const words = cleaned.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const capitalised = words.filter((w) => /^\p{Lu}/u.test(w)).length;
  const titleCase = words.length > 3 && capitalised / words.length > 0.6;
  const upperCase = cleaned === cleaned.toUpperCase();

  const found = new Map<string, boolean>();
  words.forEach((w, i) => {
    const lower = w.toLowerCase();
    const hasDigit = /\p{N}/u.test(w);
    if (hasDigit) {
      if (w.length < 2 || /^(19|20)\d\d$/.test(w)) return;
    } else if (lower.length < 3 || STOP.has(lower)) {
      return;
    }
    const acronym = !upperCase && w.length >= 2 && w === w.toUpperCase() && /\p{L}/u.test(w);
    const capitalisedMid = !titleCase && !upperCase && i > 0 && /^\p{Lu}/u.test(w);
    const entity = hasDigit || acronym || capitalisedMid;
    const token = hasDigit ? lower : stem(lower);
    found.set(token, (found.get(token) ?? false) || entity);
  });
  return [...found.entries()].map(([t, e]) => (e ? `^${t}` : t));
}

export function cleanTitle(raw: string): string {
  return decodeEntities(raw.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

/** Wire-service boilerplate that adds nothing to a summary. */
export function cleanSummary(raw: string, title: string): string {
  let s = stripHtml(raw);
  s = s
    .replace(/\s*The post .{0,200}? appeared first on .{0,100}$/i, "")
    .replace(/\s*(\[…\]|\[\.\.\.\]|…|\.\.\.)\s*(Read more|Continue reading|The post).*$/i, "")
    .replace(/\s*(Read more|Continue reading|Click here|Comments)\s*(»|›|>)?\s*$/i, "")
    .trim();
  if (s.toLowerCase() === title.toLowerCase()) return "";
  if (s.toLowerCase().startsWith(title.toLowerCase()) && s.length - title.length < 30) return "";
  return truncate(s, 420);
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
