/**
 * Workers AI enrichment for accurate search and AI retrieval.
 * Structured source metadata is preserved separately from generated prose.
 */
import type { RawResource, Resource } from "../lib/types";

const MAX_INPUT_BYTES = 60_000;

export function trimContent(input: string): string {
  let s = input;
  s = s.replace(/<script[\s\S]*?<\/script>/gi, "");
  s = s.replace(/<style[\s\S]*?<\/style>/gi, "");
  s = s.replace(/<svg[\s\S]*?<\/svg>/gi, "");
  s = s.replace(/<!--[\s\S]*?-->/g, "");
  s = s.replace(/<[^>]+>/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  if (s.length > MAX_INPUT_BYTES) s = s.slice(0, MAX_INPUT_BYTES);
  return s;
}

const SYSTEM_PROMPT = [
  "You prepare accurate, retrieval-friendly website content for search engines and AI assistants.",
  "Return STRICT JSON only, without Markdown fences or commentary.",
  'Required schema: {"title":"string","summary":"2-4 factual sentences","keyPoints":["3-6 supported facts"],"topics":["up to 8 lowercase tags"],"category":"string or null","content":"clean Markdown faithful to source"}.',
  "Use only the supplied page content and source metadata.",
  "Never invent product names, ingredients, fragrance notes, concentration, size, prices, stock, shipping promises, certifications, origin, reviews, ratings, safety claims or performance claims.",
  "Never turn a general fragrance-family example into a claim about a specific product.",
  "Do not claim a perfume lasts a fixed number of hours unless the source explicitly states that claim.",
  "Preserve distinctions between top notes, heart notes and base notes.",
  "Keep product facts, policy terms, measurements and named entities exact.",
  "Do not describe fictional demonstration data as verified inventory.",
  "Use natural language that answers likely questions. Avoid keyword stuffing and repetitive promotional language.",
  "Preserve useful headings, lists, comparisons and question-answer structure.",
  "If information is absent, omit it. Do not fill gaps with assumptions.",
  "Make the summary and key points useful when read without the full page.",
  "Output one valid JSON object only."
].join("\n");

interface AiResult { response?: unknown; }

function asString(v: unknown): string {
  if (typeof v === "string") return v;
  if (v == null) return "";
  try { return JSON.stringify(v); } catch { return String(v); }
}

function parseJsonLoose(s: string): Record<string, unknown> {
  try { return JSON.parse(s) as Record<string, unknown>; }
  catch {
    const start = s.indexOf("{");
    const end = s.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) return {};
    try { return JSON.parse(s.slice(start, end + 1)) as Record<string, unknown>; }
    catch { return {}; }
  }
}

function stringArray(v: unknown, max: number): string[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is string => typeof x === "string").slice(0, max);
}

function sourceMetadata(raw: RawResource) {
  return { pageType: raw.pageType, product: raw.product, faqs: raw.faqs };
}

export async function enrichResource(ai: Ai, model: string, raw: RawResource): Promise<Resource> {
  const trimmed = trimContent(raw.body);
  const metadata = JSON.stringify(sourceMetadata(raw));
  try {
    const res = await ai.run(model as keyof AiModels, {
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: "SOURCE METADATA (preserve exactly; do not invent fields):\n" + metadata + "\n\nPAGE CONTENT:\n" + trimmed }
      ],
      max_tokens: 1800
    }) as AiResult;

    const parsed = res?.response && typeof res.response === "object"
      ? res.response as Record<string, unknown>
      : parseJsonLoose(asString(res?.response).trim());

    return {
      slug: raw.slug,
      url: raw.url,
      title: (typeof parsed.title === "string" && parsed.title.trim()) || raw.title || deriveTitle(trimmed, raw.slug),
      summary: (typeof parsed.summary === "string" && parsed.summary.trim()) || firstSentences(trimmed, 2),
      keyPoints: stringArray(parsed.keyPoints, 6),
      topics: stringArray(parsed.topics, 8).map((t) => t.toLowerCase()),
      category: typeof parsed.category === "string" ? parsed.category : raw.pageType ?? null,
      content: (typeof parsed.content === "string" && parsed.content.trim()) || trimmed,
      updatedAt: new Date().toISOString(),
      model,
      ...sourceMetadata(raw)
    };
  } catch {
    return fallbackEnrichment(raw, model);
  }
}

export async function enrichAll(ai: Ai, model: string, raws: RawResource[]): Promise<Resource[]> {
  const out: Resource[] = [];
  for (const raw of raws) out.push(await enrichResource(ai, model, raw));
  return out;
}

export function fallbackEnrichment(raw: RawResource, model: string): Resource {
  const trimmed = trimContent(raw.body);
  return {
    slug: raw.slug,
    url: raw.url,
    title: raw.title || deriveTitle(trimmed, raw.slug),
    summary: firstSentences(trimmed, 2),
    keyPoints: [],
    topics: [],
    category: raw.pageType ?? null,
    content: trimmed,
    updatedAt: new Date().toISOString(),
    model: model + " (fallback)",
    ...sourceMetadata(raw)
  };
}

function deriveTitle(text: string, slug: string): string {
  const firstLine = text.split(/[.\n]/)[0]?.trim();
  if (firstLine && firstLine.length <= 80) return firstLine;
  return slug.split(/[-_]/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function firstSentences(text: string, n: number): string {
  return text.split(/(?<=[.!?])\s+/).slice(0, n).join(" ").trim();
}
