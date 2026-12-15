import { createFileRoute, notFound } from "@tanstack/react-router";

import { PageLink } from "@/components/site/PageLink";
import { CLUSTER_LABELS, DRAFT_PAGES, getPage } from "@/content/registry";
import { buildHead } from "@/lib/seo";
import { getSiteEnv } from "@/lib/site-env";

export const Route = createFileRoute("/brouillons")({
  loader: async () => {
    const env = await getSiteEnv();
    // La liste des brouillons n'existe pas sur le domaine de production.
    if (env.production) throw notFound();
    return { ok: true };
  },
  head: () =>
    buildHead({
      path: "/brouillons/",
      title: "Brouillons — Agence Reddit",
      description: "Pages en préparation, non publiées et non indexables.",
      noindex: true,
    }),
  component: DraftsPage,
  notFoundComponent: () => (
    <div className="container-page py-24">
      <h1 className="text-4xl font-bold">Cette page n'existe pas</h1>
    </div>
  ),
  errorComponent: () => (
    <div className="container-page py-24">
      <h1 className="text-3xl font-bold">Cette page n'a pas pu s'afficher</h1>
    </div>
  ),
});

function DraftsPage() {
  return (
    <div className="container-page py-12">
      <p className="inline-flex rounded-full bg-foreground px-4 py-1.5 font-display text-sm font-semibold text-background">
        Espace de préparation · non indexable
      </p>
      <h1 className="mt-6 text-4xl font-bold">Brouillons</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        {DRAFT_PAGES.length} pages préparées, absentes du sitemap et invisibles sur le domaine de production tant
        qu'elles ne sont pas publiées.
      </p>
      <div className="mt-8 rounded-2xl border border-border bg-card p-4 md:p-6">
        <table className="table-stack">
          <caption>Pages en préparation et décision éditoriale</caption>
          <thead>
            <tr>
              <th scope="col">Page</th>
              <th scope="col">Rubrique</th>
              <th scope="col">Intention</th>
              <th scope="col">Décision</th>
            </tr>
          </thead>
          <tbody>
            {DRAFT_PAGES.map((page) => {
              const target = page.mergedInto ? getPage(page.mergedInto) : undefined;
              return (
                <tr key={page.slug}>
                  <th scope="row">
                    <PageLink slug={page.slug} className="link-ink">
                      /{page.slug}/
                    </PageLink>
                  </th>
                  <td data-label="Rubrique">{CLUSTER_LABELS[page.cluster]}</td>
                  <td data-label="Intention">{page.intent}</td>
                  <td data-label="Décision">{target ? `Fusionnée dans « ${target.label} »` : "À rédiger"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
