import { createFileRoute, notFound } from "@tanstack/react-router";

import { ArticleLayout } from "@/components/content/ArticleLayout";
import { DraftView } from "@/components/content/DraftView";
import { pagePath } from "@/config/site";
import { getPage, isPreviewOnly, loadBody } from "@/content/registry";
import type { PageMeta } from "@/content/types";
import { articleLd, breadcrumbLd, buildHead, webPageLd, type Crumb } from "@/lib/seo";
import { getSiteEnv } from "@/lib/site-env";

function crumbsFor(page: PageMeta): Crumb[] {
  const crumbs: Crumb[] = [{ name: "Accueil", path: "/" }];
  const pillar = page.pillar ? getPage(page.pillar) : undefined;
  if (pillar) crumbs.push({ name: pillar.label, path: pagePath(pillar.slug) });
  else if (page.kind !== "institutionnel" && page.kind !== "pilier") {
    crumbs.push({ name: "Guides", path: "/guides/" });
  }
  crumbs.push({ name: page.label, path: pagePath(page.slug) });
  return crumbs;
}

export const Route = createFileRoute("/$slug")({
  loader: async ({ params }) => {
    const page = getPage(params.slug);
    if (!page || page.status === "archive") throw notFound();
    const env = await getSiteEnv();
    // Brouillons et pages en révision n'existent pas en production.
    if (isPreviewOnly(page) && env.production) throw notFound();
    const body = isPreviewOnly(page) ? null : await loadBody(page.slug);
    if (!isPreviewOnly(page) && !body) throw notFound();
    return { slug: page.slug, body };
  },
  head: ({ params, loaderData }) => {
    const page = loaderData ? getPage(params.slug) : undefined;
    if (!page) {
      return { meta: [{ title: "Page introuvable — Agence Reddit" }, { name: "robots", content: "noindex, nofollow" }] };
    }
    const path = pagePath(page.slug);
    const preview = isPreviewOnly(page);
    const article = page.kind !== "institutionnel";
    return buildHead({
      path,
      title: preview ? `[Brouillon] ${page.title}` : page.title,
      description: page.description,
      type: article ? "article" : "website",
      noindex: preview || page.noindex === true,
      publishedAt: page.publishedAt,
      updatedAt: page.updatedAt,
      jsonLd: preview
        ? []
        : [
            webPageLd({ path, title: page.title, description: page.description, publishedAt: page.publishedAt, updatedAt: page.updatedAt }),
            breadcrumbLd(path, crumbsFor(page)),
            ...(article
              ? [articleLd({ path, headline: page.h1, description: page.description, publishedAt: page.publishedAt, updatedAt: page.updatedAt })]
              : []),
          ],
    });
  },
  component: ContentPage,
  notFoundComponent: () => (
    <div className="container-page py-24">
      <p className="kicker">Erreur 404</p>
      <h1 className="mt-4 text-4xl font-bold">Cette page n'existe pas</h1>
      <p className="mt-4 text-muted-foreground">
        <a href="/" className="link-ink">
          Retour au comparatif des agences Reddit
        </a>
      </p>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-page py-24">
      <h1 className="text-3xl font-bold">Cette page n'a pas pu s'afficher</h1>
      <p className="mt-3 text-muted-foreground">{error instanceof Error ? error.message : "Erreur inconnue"}</p>
    </div>
  ),
});

function ContentPage() {
  const { slug, body } = Route.useLoaderData();
  const page = getPage(slug);
  if (!page) return null;
  if (!body) return <DraftView page={page} />;
  return <ArticleLayout page={page} body={body} crumbs={crumbsFor(page)} />;
}
