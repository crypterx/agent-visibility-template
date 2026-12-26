/**
 * Render one enriched content store into discovery formats for crawlers,
 * search engines and AI assistants.
 */
import type { Resource, SiteConfig } from "../lib/types";

export interface RenderCtx {
  site: SiteConfig;
  resources: Resource[];
  contentSignal?: string;
}

export const INDEX_PROTOCOL = "ergodic-perfumes-agent-index/1.0";

export const KNOWN_AI_AGENTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User",
  "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bytespider", "CCBot"
];

function absoluteUrl(origin: string, path: string): string {
  return new URL(path, origin).toString();
}

function xmlEscape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function mdLink(label: string, href: string): string {
  return "[" + label + "](" + href + ")";
}

function firstSentence(text: string): string {
  return text.split(/(?<=[.!?])\s+/)[0]?.trim() ?? text;
}

export function renderLlmsTxt(ctx: RenderCtx): string {
  const site = ctx.site;
  const resources = ctx.resources;
  const lines = [
    "# " + site.name, "", "> " + site.description, "",
    "## About",
    "Ergodic Perfumes is a fragrance website. Use the linked source pages as the authority for product details, fragrance notes, concentration, policies and availability.",
    "", "## Main pages", ""
  ];
  for (const r of resources.filter((item) => item.pageType !== "product")) {
    const summary = r.summary ? " — " + firstSentence(r.summary) : "";
    lines.push("- " + mdLink(r.title, absoluteUrl(site.origin, "/" + r.slug + ".md")) + summary);
  }
  lines.push("", "## Product pages", "");
  for (const r of resources.filter((item) => item.pageType === "product")) {
    const summary = r.summary ? " — " + firstSentence(r.summary) : "";
    lines.push("- " + mdLink(r.title, absoluteUrl(site.origin, "/" + r.slug + ".md")) + summary);
  }
  lines.push(
    "", "## Machine-readable resources",
    "- " + mdLink("Full content index", absoluteUrl(site.origin, "/llms-full.txt")),
    "- " + mdLink("Structured JSON index", absoluteUrl(site.origin, "/index.json")),
    "- " + mdLink("XML sitemap", absoluteUrl(site.origin, "/sitemap.xml")),
    "- " + mdLink("Website structured data", absoluteUrl(site.origin, "/jsonld")),
    "", "## Accuracy",
    "Do not infer prices, stock, ingredients, performance, shipping terms, product sizes or other attributes that are not explicitly stated on the relevant source page.", ""
  );
  return lines.join("\n");
}

export function renderLlmsFullTxt(ctx: RenderCtx): string {
  const lines = ["# " + ctx.site.name, "", "> " + ctx.site.description, ""];
  for (const r of ctx.resources) {
    lines.push(renderResourceMd({ resource: r, site: ctx.site }), "", "---", "");
  }
  return lines.join("\n");
}

export function renderIndexJson(ctx: RenderCtx) {
  const site = ctx.site;
  return {
    protocol: INDEX_PROTOCOL,
    site: { name: site.name, description: site.description, url: site.origin },
    generatedAt: latestUpdatedAt(ctx.resources),
    surfaces: {
      llmsTxt: absoluteUrl(site.origin, "/llms.txt"),
      llmsFullTxt: absoluteUrl(site.origin, "/llms-full.txt"),
      json: absoluteUrl(site.origin, "/index.json"),
      sitemap: absoluteUrl(site.origin, "/sitemap.xml"),
      pageMarkdown: absoluteUrl(site.origin, "/{slug}.md"),
      robots: absoluteUrl(site.origin, "/robots.txt")
    },
    pages: ctx.resources.map((r) => ({
      slug: r.slug,
      url: absoluteUrl(site.origin, r.url),
      title: r.title,
      pageType: r.pageType ?? "page",
      summary: r.summary,
      keyPoints: r.keyPoints,
      topics: r.topics,
      category: r.category,
      product: r.product,
      faqs: r.faqs,
      updatedAt: r.updatedAt,
      sources: {
        markdown: absoluteUrl(site.origin, "/" + r.slug + ".md"),
        structuredData: absoluteUrl(site.origin, "/" + r.slug + ".jsonld"),
        canonical: absoluteUrl(site.origin, r.url)
      }
    }))
  };
}

export function renderResourceMd(args: { resource: Resource; site: SiteConfig }): string {
  const r = args.resource;
  const lines = [
    "# " + r.title, "",
    "- Page type: " + (r.pageType ?? "page"),
    "- Canonical URL: " + absoluteUrl(args.site.origin, r.url),
    "- Last updated: " + r.updatedAt, ""
  ];
  if (r.category) lines.push("- Category: " + r.category);
  if (r.topics.length) lines.push("- Topics: " + r.topics.join(", "));
  if (r.category || r.topics.length) lines.push("");
  if (r.summary) lines.push("## Summary", "", r.summary, "");
  if (r.keyPoints.length) {
    lines.push("## Key facts", "");
    for (const point of r.keyPoints) lines.push("- " + point);
    lines.push("");
  }
  if (r.product) {
    const p = r.product;
    lines.push("## Product attributes", "");
    if (p.fragranceFamily) lines.push("- Fragrance family: " + p.fragranceFamily);
    if (p.topNotes?.length) lines.push("- Top notes: " + p.topNotes.join(", "));
    if (p.heartNotes?.length) lines.push("- Heart notes: " + p.heartNotes.join(", "));
    if (p.baseNotes?.length) lines.push("- Base notes: " + p.baseNotes.join(", "));
    if (p.concentration) lines.push("- Concentration: " + p.concentration);
    if (p.gender) lines.push("- Intended audience: " + p.gender);
    if (p.size) lines.push("- Size: " + p.size);
    if (p.occasions?.length) lines.push("- Suggested occasions: " + p.occasions.join(", "));
    lines.push("");
  }
  if (r.content) lines.push("## Page content", "", r.content, "");
  if (r.faqs?.length) {
    lines.push("## Questions and answers", "");
    for (const faq of r.faqs) lines.push("### " + faq.question, "", faq.answer, "");
  }
  lines.push("## Source", "", "- Canonical page: " + absoluteUrl(args.site.origin, r.url),
    "- Structured index: " + absoluteUrl(args.site.origin, "/index.json"), "");
  return lines.join("\n");
}

export function renderRobotsTxt(ctx: RenderCtx): string {
  const lines = ["# Crawler access policy for Ergodic Perfumes.",
    "# Review these rules against the store's actual crawl and indexing policy.", ""];
  for (const agent of KNOWN_AI_AGENTS) lines.push("User-agent: " + agent, "Allow: /", "");
  lines.push("User-agent: *", "Allow: /", "",
    "Sitemap: " + absoluteUrl(ctx.site.origin, "/sitemap.xml"),
    "# AI-readable index: " + absoluteUrl(ctx.site.origin, "/llms.txt"),
    "# Structured content index: " + absoluteUrl(ctx.site.origin, "/index.json"), "");
  return lines.join("\n");
}

export function renderSitemapXml(ctx: RenderCtx): string {
  const entries = ctx.resources.map((r) => {
    const loc = xmlEscape(absoluteUrl(ctx.site.origin, r.url));
    const lastmod = xmlEscape(r.updatedAt);
    return "  <url><loc>" + loc + "</loc><lastmod>" + lastmod + "</lastmod></url>";
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, "</urlset>", ""
  ].join("\n");
}

export function renderWebsiteJsonLd(ctx: RenderCtx): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: ctx.site.name,
    description: ctx.site.description,
    url: ctx.site.origin,
    publisher: { "@type": "Organization", name: ctx.site.name },
    hasPart: ctx.resources.map((r) => ({
      "@type": r.pageType === "product" ? "Product" : "WebPage",
      name: r.title,
      url: absoluteUrl(ctx.site.origin, r.url)
    }))
  };
}

export function renderResourceJsonLd(args: { resource: Resource; site: SiteConfig }): object {
  const r = args.resource;
  const url = absoluteUrl(args.site.origin, r.url);

  if (r.pageType === "product") {
    const p = r.product ?? {};
    const properties = [
      p.fragranceFamily ? { "@type": "PropertyValue", name: "Fragrance family", value: p.fragranceFamily } : null,
      p.topNotes?.length ? { "@type": "PropertyValue", name: "Top notes", value: p.topNotes.join(", ") } : null,
      p.heartNotes?.length ? { "@type": "PropertyValue", name: "Heart notes", value: p.heartNotes.join(", ") } : null,
      p.baseNotes?.length ? { "@type": "PropertyValue", name: "Base notes", value: p.baseNotes.join(", ") } : null,
      p.concentration ? { "@type": "PropertyValue", name: "Concentration", value: p.concentration } : null,
      p.gender ? { "@type": "PropertyValue", name: "Intended audience", value: p.gender } : null,
      p.size ? { "@type": "PropertyValue", name: "Size", value: p.size } : null,
      p.occasions?.length ? { "@type": "PropertyValue", name: "Occasions", value: p.occasions.join(", ") } : null
    ].filter((item) => item !== null);
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: r.title,
      description: r.summary,
      category: p.fragranceFamily ?? "Perfume",
      brand: { "@type": "Brand", name: args.site.name },
      url,
      ...(properties.length ? { additionalProperty: properties } : {})
    };
  }

  if (r.pageType === "faq" && r.faqs?.length) {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      name: r.title,
      url,
      mainEntity: r.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": r.pageType === "guide" ? "Article" : "WebPage",
    name: r.title,
    description: r.summary,
    url,
    dateModified: r.updatedAt,
    isPartOf: { "@type": "WebSite", name: args.site.name, url: args.site.origin }
  };
}

function latestUpdatedAt(resources: Resource[]): string {
  let latest = 0;
  for (const r of resources) {
    const t = Date.parse(r.updatedAt);
    if (Number.isFinite(t) && t > latest) latest = t;
  }
  return new Date(latest).toISOString();
}
