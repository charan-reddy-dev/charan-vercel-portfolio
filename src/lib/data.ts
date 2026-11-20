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
  span: 2 | 3 | 4;
  /** Architecture flow: each stage is a column of nodes, rendered left → right. */
  flow: { stage: string; nodes: string[] }[];
  decisions: string[];
};

export type StackDomain = { code: string; title: string; items: string[]; certs?: string[] };

export const profile = catalogue.profile;
export const socials = catalogue.socials;
export const kpis: Kpi[] = catalogue.kpis;
export const roles: Role[] = catalogue.roles;
export const projects = catalogue.projects as Project[];
export const stack: StackDomain[] = catalogue.stack;
