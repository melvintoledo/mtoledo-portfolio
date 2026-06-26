export type SkillTier = "core" | "working" | "familiar";

export interface SkillGroup {
  tier: SkillTier;
  label: string;
  hint: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  tag?: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  honors: string;
  school: string;
  period: string;
  detail: string;
}

export interface Metric {
  value: string;
  label: string;
}

export type LinkKind = "live" | "code" | "case" | "video" | "template";

export interface ProjectLink {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface Decision {
  choice: string;
  rationale: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  status?: string;
  featured?: boolean;
  stack: string[];
  metrics: Metric[];
  links: ProjectLink[];
  /** Case study fields — optional so a card-only project (no case page) is valid */
  tldr?: string;
  problem?: string;
  role?: string;
  constraints?: string;
  architecture?: string[];
  decisions?: Decision[];
  hardProblem?: string;
  results?: string;
  reflection?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}
