/**
 * Shared source and enriched content types for Ergodic Perfumes.
 */
export type PageType = "home" | "about" | "collection" | "product" | "guide" | "faq" | "policy" | "contact";

export interface ProductDetails {
  fragranceFamily?: string;
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  concentration?: string;
  gender?: string;
  size?: string;
  occasions?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RawResource {
  slug: string;
  url: string;
  title?: string;
  body: string;
  pageType?: PageType;
  product?: ProductDetails;
  faqs?: FaqItem[];
}

export interface Resource {
  slug: string;
  url: string;
  title: string;
  summary: string;
  keyPoints: string[];
  topics: string[];
  category: string | null;
  content: string;
  updatedAt: string;
  model: string;
  pageType?: PageType;
  product?: ProductDetails;
  faqs?: FaqItem[];
}

export interface SiteConfig {
  name: string;
  description: string;
  origin: string;
}

export interface Env {
  AI: Ai;
  VISIBILITY_CACHE: KVNamespace;
  SITE_NAME: string;
  SITE_DESCRIPTION: string;
  AI_MODEL: string;
  ENRICHMENT_CACHE_TTL: string;
  CONTENT_SIGNAL: string;
  ENABLE_WEB_BOT_AUTH: string;
  ADMIN_TOKEN?: string;
}
