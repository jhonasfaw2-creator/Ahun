import { getLIDModel } from "fasttext.wasm.js";

/** Stored when the text is too short or the model is not confident enough. */
export const UNKNOWN_LANGUAGE = "und";

/** Below this many Unicode letters a prediction is not trusted (short Latin tokens score ~0.12). */
const MIN_LETTERS = 10;
/** fastText returns very low probabilities for noise and short Latin text. */
const MIN_CONFIDENCE = 0.5;
const MAX_CHARS = 400;
const LETTER = /\p{L}/gu;
const URL = /\bhttps?:\/\/\S+/gi;

type LidModel = Awaited<ReturnType<typeof getLIDModel>>;
let loading: Promise<LidModel> | undefined;

async function model(): Promise<LidModel> {
  loading ??= (async () => {
    const lid = await getLIDModel();
    await lid.load();
    return lid;
  })().catch((err) => {
    // Let the next call retry instead of caching a failed load forever.
    loading = undefined;
    throw err;
  });
  return loading;
}

/** Detect an ISO 639-1 language code from text. Uses the bundled fastText LID model; no network. */
export async function detectLanguage(text: string): Promise<string> {
  const clean = text.replace(URL, " ").replace(/\s+/g, " ").trim().slice(0, MAX_CHARS);
  if ((clean.match(LETTER)?.length ?? 0) < MIN_LETTERS) return UNKNOWN_LANGUAGE;
  const lid = await model();
  const result = await lid.identify(clean);
  if (!result.alpha2 || result.possibility < MIN_CONFIDENCE) return UNKNOWN_LANGUAGE;
  return result.alpha2.toLowerCase();
}
