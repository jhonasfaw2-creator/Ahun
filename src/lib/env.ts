import path from "node:path";

export type AiProvider = "anthropic" | "openai" | "openai-compatible" | "";

export interface Config {
  /** Postgres connection string, or memory:// for in-process PGlite (tests). */
  databaseUrl: string;
  migrationsDir: string;
  /** Signs session cookies. Production must set AHUN_AUTH_SECRET. */
  authSecret: string;
  googleClientId: string;
  googleClientSecret: string;
  tz: string;
  ingestIntervalMin: number;
  embedWorker: boolean;
  digestTime: string;
  digestTo: string;
  smtpUrl: string;
  smtpFrom: string;
  publicUrl: string;
  aiProvider: AiProvider;
  aiKey: string;
  aiModel: string;
  aiBaseUrl: string;
  allowPrivateFetch: boolean;
  userAgent: string;
  /** Local ONNX embedding model for grouping (Transformers.js model id). */
  embedModel: string;
  /** Where downloaded model files are cached; gitignored. */
  modelCacheDir: string;
}

/** Fixed development secret. Never use it on a public server. */
export const DEV_AUTH_SECRET = "ahun-insecure-development-secret-change-me-0123456789";

/** Default grouping model; selected by `npm run eval:embeddings` against the dev fixture. */
export const DEFAULT_EMBED_MODEL = "Xenova/multilingual-e5-small";
export const DEFAULT_MODEL_CACHE_DIR = "data/models";

function flag(v: string | undefined): boolean | undefined {
  if (v === undefined || v === "") return undefined;
  return ["1", "true", "yes", "on"].includes(v.toLowerCase());
}

function int(v: string | undefined, fallback: number, min = 1): number {
  const n = Number.parseInt(v ?? "", 10);
  return Number.isFinite(n) && n >= min ? n : fallback;
}

/** Read configuration from the environment. Evaluated on every call so tests can change it. */
export function cfg(): Config {
  const e = process.env;

  let aiProvider = (e.AHUN_AI_PROVIDER ?? "").trim().toLowerCase() as AiProvider;
  if (!["anthropic", "openai", "openai-compatible"].includes(aiProvider)) aiProvider = "";
  if (!aiProvider) {
    if (e.ANTHROPIC_API_KEY) aiProvider = "anthropic";
    else if (e.OPENAI_API_KEY) aiProvider = "openai";
  }
  const aiKey =
    e.AHUN_AI_API_KEY ||
    (aiProvider === "anthropic" ? e.ANTHROPIC_API_KEY : aiProvider === "openai" ? e.OPENAI_API_KEY : "") ||
    "";
  const aiModel =
    e.AHUN_AI_MODEL || (aiProvider === "anthropic" ? "claude-sonnet-5-5" : aiProvider === "openai" ? "gpt-4o-mini" : "");

  const embed = flag(e.AHUN_EMBED_WORKER);

  return {
    databaseUrl: e.AHUN_DATABASE_URL || "postgres://ahun:ahun@localhost:5433/ahun",
    migrationsDir: e.AHUN_MIGRATIONS_DIR || path.join(process.cwd(), "drizzle"),
    authSecret: e.AHUN_AUTH_SECRET || DEV_AUTH_SECRET,
    googleClientId: e.AHUN_GOOGLE_CLIENT_ID ?? "",
    googleClientSecret: e.AHUN_GOOGLE_CLIENT_SECRET ?? "",
    tz: e.AHUN_TZ || "UTC",
    ingestIntervalMin: int(e.AHUN_INGEST_INTERVAL_MIN, 30, 5),
    embedWorker: embed ?? true,
    digestTime: /^\d{2}:\d{2}$/.test(e.DIGEST_TIME ?? "") ? (e.DIGEST_TIME as string) : "07:30",
    digestTo: e.DIGEST_TO ?? "",
    smtpUrl: e.SMTP_URL ?? "",
    smtpFrom: e.SMTP_FROM || "Ahun <ahun@localhost>",
    publicUrl: (e.AHUN_PUBLIC_URL || "http://localhost:3000").replace(/\/$/, ""),
    aiProvider,
    aiKey,
    aiModel,
    aiBaseUrl: (e.AHUN_AI_BASE_URL ?? "").replace(/\/$/, ""),
    allowPrivateFetch: flag(e.AHUN_ALLOW_PRIVATE_FETCH) ?? false,
    userAgent: "Mozilla/5.0 (compatible; Ahun/0.1; +https://github.com/ahun-news/ahun)",
    embedModel: e.AHUN_EMBED_MODEL?.trim() || DEFAULT_EMBED_MODEL,
    modelCacheDir: e.AHUN_MODEL_CACHE?.trim() || DEFAULT_MODEL_CACHE_DIR,
  };
}

export function aiConfigured(): boolean {
  const c = cfg();
  if (!c.aiProvider || !c.aiModel) return false;
  if (c.aiProvider === "openai-compatible") return !!c.aiBaseUrl;
  return !!c.aiKey;
}
