import { cfg } from "@/lib/env";

const TIMEOUT_MS = 45_000;

async function post(url: string, headers: Record<string, string>, body: unknown): Promise<unknown> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    // Never echo request headers (they hold the API key); a short, trimmed body is enough to debug.
    const detail = (await res.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 160);
    throw new Error(`HTTP ${res.status}${detail ? `: ${detail}` : ""}`);
  }
  return res.json();
}

/** Send one prompt to the configured provider and return the reply text. */
export async function callModel(system: string, user: string): Promise<string> {
  const c = cfg();

  if (c.aiProvider === "anthropic") {
    const json = (await post(
      "https://api.anthropic.com/v1/messages",
      { "x-api-key": c.aiKey, "anthropic-version": "2023-06-01" },
      { model: c.aiModel, max_tokens: 1000, system, messages: [{ role: "user", content: user }] },
    )) as { content?: Array<{ type: string; text?: string }> };
    const text = json.content?.filter((b) => b.type === "text").map((b) => b.text ?? "").join("");
    if (!text) throw new Error("empty reply");
    return text;
  }

  if (c.aiProvider === "openai" || c.aiProvider === "openai-compatible") {
    const base = c.aiProvider === "openai" ? "https://api.openai.com/v1" : c.aiBaseUrl;
    if (!base) throw new Error("AHUN_AI_BASE_URL is not set");
    const json = (await post(
      `${base}/chat/completions`,
      c.aiKey ? { authorization: `Bearer ${c.aiKey}` } : {},
      {
        model: c.aiModel,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        ...(c.aiProvider === "openai" ? { max_completion_tokens: 1000 } : { max_tokens: 1000 }),
      },
    )) as { choices?: Array<{ message?: { content?: string } }> };
    const text = json.choices?.[0]?.message?.content;
    if (!text) throw new Error("empty reply");
    return text;
  }

  throw new Error("no AI provider configured");
}
