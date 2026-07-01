import caseStudiesJson from "./case-studies.json";

/**
 * Case studies are content-driven: all copy lives in `case-studies.json`, and
 * each study is composed of typed `blocks`. A block's `type` selects which
 * layout pattern renders it, while its design fields (`background`, `reversed`,
 * `variant`, `columns`) control the look. Adding or reordering a section is a
 * pure JSON edit — no component changes required.
 */

export type BlockBackground =
  | "white"
  | "tinted"
  | "brand"
  | "blue"
  | "light-blue";

export interface HeroMetric {
  value: string;
  label: string;
}

export interface NarrativeBlock {
  type: "narrative";
  label: string;
  title: string;
  body: string[];
  image?: string;
  imageCaption?: string;
  reversed?: boolean;
  background?: BlockBackground;
  bullets?: string[];
}

export interface ListBlock {
  type: "list";
  label: string;
  title?: string;
  items: string[];
  variant?: "check" | "number";
  columns?: 1 | 2;
  background?: BlockBackground;
}

export interface StatsBlock {
  type: "stats";
  label?: string;
  title?: string;
  stats: HeroMetric[];
  background?: BlockBackground;
}

export interface FlowBlock {
  type: "flow";
  label: string;
  title?: string;
  steps: string[];
  background?: BlockBackground;
}

export interface CapabilityRow {
  capability: string;
  value: string;
}

export interface CapabilitiesBlock {
  type: "capabilities";
  label: string;
  title?: string;
  rows: CapabilityRow[];
  background?: BlockBackground;
}

export interface TechStackBlock {
  type: "techStack";
  label: string;
  title?: string;
  items: string[];
  background?: BlockBackground;
}

export interface ShowcaseBlock {
  type: "showcase";
  label?: string;
  title?: string;
  image: string;
  caption?: string;
  background?: BlockBackground;
}

export interface QuoteBlock {
  type: "quote";
  quote: string;
  author?: string;
  role?: string;
  background?: BlockBackground;
}

export type CaseStudyBlock =
  | NarrativeBlock
  | ListBlock
  | StatsBlock
  | FlowBlock
  | CapabilitiesBlock
  | TechStackBlock
  | ShowcaseBlock
  | QuoteBlock;

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[];
  summary: string;
  image: string;
  heroEyebrow?: string;
  heroMetrics?: HeroMetric[];
  featured?: boolean;
  confidentiality?: string;
  blocks: CaseStudyBlock[];
}

interface CaseStudiesFile {
  caseStudies: CaseStudy[];
}

export const caseStudies: CaseStudy[] = (
  caseStudiesJson as unknown as CaseStudiesFile
).caseStudies;

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
