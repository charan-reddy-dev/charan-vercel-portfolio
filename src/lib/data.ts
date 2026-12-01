// Typed access to the portfolio catalogue. All content lives in src/data/catalogue.json:
// edit that file to update copy, roles, projects and links.
import catalogue from "@/data/catalogue.json";

export const categories = ["All", "AI & Agents", "Distributed Systems / SDE", "Data & ML"] as const;
export type Category = (typeof categories)[number];

export type Kpi = { value: string; label: string; detail: string };

export type Role = {
  company: string;
  short: string;
  title: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  categories: Exclude<Category, "All">[];
  metrics: string[];
  tags: string[];
  repos: { label: string; url: string }[];
  /** Shown in the initial "All" view; the rest appear after "Show all". */
  featured: boolean;
  span: 2 | 3 | 4 | 6;
  /** Architecture flow: each stage is a column of nodes, rendered left → right. */
  flow: { stage: string; nodes: string[] }[];
  decisions: string[];
  /** Honesty qualifiers from the repo README (synthetic data, prototype, local benchmark…). */
  note?: string;
};

/** Smaller repos listed compactly under the bento grid. */
export type MoreRepo = { name: string; url: string; description: string; tags: string[] };

export type StackDomain = { code: string; title: string; items: string[]; certs?: string[] };

export const profile = catalogue.profile;
export const socials = catalogue.socials;
export const kpis: Kpi[] = catalogue.kpis;
export const roles: Role[] = catalogue.roles;
export const projects = catalogue.projects as Project[];
export const moreRepos: MoreRepo[] = catalogue.moreRepos;
export const stack: StackDomain[] = catalogue.stack;
