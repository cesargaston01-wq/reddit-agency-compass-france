import { PUBLISHED_PAGES } from "@/content/registry";
import type { Cluster } from "@/content/types";

export interface NavItem {
  label: string;
  slug: string;
  children: { label: string; slug: string }[];
}

const inCluster = (cluster: Cluster) =>
  PUBLISHED_PAGES.filter((page) => page.cluster === cluster).map((page) => ({
    label: page.label,
    slug: page.slug,
  }));

/** Menu principal : Accueil, Agences, Marketing, SEO & IA, Communautés, Ads, Guides. */
export const NAV: NavItem[] = [
  { label: "Accueil", slug: "", children: [] },
  { label: "Agences", slug: "agence-marketing-reddit", children: inCluster("agences") },
  { label: "Marketing", slug: "marketing-reddit", children: [] },
  { label: "SEO & IA", slug: "reddit-seo", children: inCluster("seo-ia") },
  { label: "Communautés", slug: "creation-subreddit", children: inCluster("communautes") },
  { label: "Ads", slug: "reddit-ads", children: [] },
  { label: "Guides", slug: "guides", children: [] },
];
