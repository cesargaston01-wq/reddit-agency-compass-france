import { SITE, absoluteUrl } from "@/config/site";

export const OG_IMAGE = absoluteUrl("/og/agence-reddit.png");

export interface Crumb {
  name: string;
  path: string;
}

interface HeadInput {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
  publishedAt?: string;
  updatedAt?: string;
}

/** Métadonnées d'une page : canonical absolue, Open Graph, Twitter et données structurées. */
export function buildHead(input: HeadInput) {
  const url = absoluteUrl(input.path);
  const type = input.type ?? "website";
  const meta: Record<string, string>[] = [
    { title: input.title },
    { name: "description", content: input.description },
    { property: "og:title", content: input.title },
    { property: "og:description", content: input.description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: SITE.locale },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${SITE.name} — ${SITE.tagline}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: input.title },
    { name: "twitter:description", content: input.description },
    { name: "twitter:image", content: OG_IMAGE },
  ];
  if (type === "article" && input.publishedAt && input.updatedAt) {
    meta.push(
      { property: "article:published_time", content: input.publishedAt },
      { property: "article:modified_time", content: input.updatedAt },
    );
  }
  if (input.noindex) meta.push({ name: "robots", content: "noindex, nofollow" });
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: (input.jsonLd ?? []).length
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({ "@context": "https://schema.org", "@graph": input.jsonLd }),
          },
        ]
      : [],
  };
}

const ORG_ID = `${SITE.origin}/#organization`;
const SITE_ID = `${SITE.origin}/#website`;

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: `${SITE.origin}/`,
    logo: absoluteUrl("/logo-agence-reddit.png"),
    description: SITE.description,
    publishingPrinciples: absoluteUrl("/politique-editoriale/"),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${SITE.origin}/`,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "fr-FR",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageLd(input: { path: string; title: string; description: string; updatedAt: string; publishedAt: string }) {
  const url = absoluteUrl(input.path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    inLanguage: "fr-FR",
    isPartOf: { "@id": SITE_ID },
    datePublished: input.publishedAt,
    dateModified: input.updatedAt,
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
}

export function articleLd(input: { path: string; headline: string; description: string; updatedAt: string; publishedAt: string }) {
  const url = absoluteUrl(input.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: input.headline,
    description: input.description,
    inLanguage: "fr-FR",
    datePublished: input.publishedAt,
    dateModified: input.updatedAt,
    image: OG_IMAGE,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@type": "Organization", name: SITE.editorialSignature, url: absoluteUrl("/a-propos/") },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(path: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** Liste ordonnée sans note ni avis : le classement est éditorial. */
export function itemListLd(path: string, name: string, items: { name: string; url?: string }[]) {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#classement`,
    name,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { url: item.url } : {}),
    })),
  };
}
