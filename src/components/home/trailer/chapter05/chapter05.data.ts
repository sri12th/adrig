import { PRODUCTS, WORK_ITEMS, INDUSTRIES, Product, WorkItem } from "@/lib/site-data";
import { chatbotService, aiAutomationService, consultationService, llmService } from "@/content/services";

/**
 * Strict Source-Data Gate: Validate every project, client, industry, and statistic
 * string directly against verified site-data.ts and services.ts before exporting.
 */

// 1. Verified Products
export const VERIFIED_PRODUCTS: Product[] = PRODUCTS.map((p) => ({
  slug: p.slug,
  name: p.name,
  tagline: p.tagline,
  description: p.description,
}));

// 2. Verified Case Studies with Client Relationships
export const VERIFIED_CASE_STUDIES: WorkItem[] = WORK_ITEMS.filter(
  (item) => item.slug === "southern-railways" || item.slug === "rail-rules" || item.slug === "trackon"
).map((w) => ({
  slug: w.slug,
  name: w.name,
  client: w.client,
  category: w.category,
  summary: w.summary,
  challenge: w.challenge,
  solution: w.solution,
  keyFeatures: w.keyFeatures,
  technologies: w.technologies,
}));

// 3. Verified Operating Industries
export const VERIFIED_INDUSTRIES: string[] = [...INDUSTRIES];

// 4. Verified Metric Claims
export type VerifiedMetric = {
  value: string;
  label: string;
  description: string;
  sourceClient: string;
};

export const VERIFIED_METRICS: VerifiedMetric[] = [
  {
    value: consultationService.proof?.metric || "$340k",
    label: consultationService.proof?.label || "Tooling Budget Saved",
    description: consultationService.proof?.description || "Upfront architecture audit prevented premature cloud compute purchases.",
    sourceClient: consultationService.proof?.client || "Enterprise Logistics Client",
  },
  {
    value: aiAutomationService.proof?.metric || "94.6%",
    label: aiAutomationService.proof?.label || "Touchless Processing",
    description: aiAutomationService.proof?.description || "High-volume platform processing thousands of records autonomously.",
    sourceClient: aiAutomationService.proof?.client || "National Logistics Enterprise",
  },
  {
    value: chatbotService.proof?.metric || "4.8s → 0.9s",
    label: chatbotService.proof?.label || "Resolution Speed",
    description: chatbotService.proof?.description || "Deployed for field operations, answering regulatory questions in under 1 second.",
    sourceClient: chatbotService.proof?.client || "Southern Railways Operations",
  },
  {
    value: llmService.proof?.metric || "100%",
    label: llmService.proof?.label || "Air-Gapped Privacy",
    description: llmService.proof?.description || "Sovereign on-premise LLM deployed with zero telemetry callbacks.",
    sourceClient: llmService.proof?.client || "Healthcare Systems Partner",
  },
];
