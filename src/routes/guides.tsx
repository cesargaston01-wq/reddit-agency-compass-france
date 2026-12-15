import { createFileRoute } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { Art } from "@/components/site/Art";
import { PageLink } from "@/components/site/PageLink";
import { CLUSTER_LABELS, GUIDES_HUB, INDEXABLE_PAGES } from "@/content/registry";
import { UPCOMING } from "@/content/home";
import type { Cluster } from "@/content/types";
import { breadcrumbLd, buildHead, webPageLd, type Crumb } from "@/lib/seo";

const PATH = "/guides/";
const CRUMBS: Crumb[] = [
  { name: "Accueil", path: "/" },
  { name: "Guides", path: PATH },
];
const ORDER: Cluster[] = ["marketing", "seo-ia", "communautes", "ads", "agences", "guides"];

export const Route = createFileRoute("/guides")({
  head: () =>
    buildHead({
      path: PATH,
      title: GUIDES_HUB.title,
      description: GUIDES_HUB.description,
      jsonLd: [webPageLd({ path: PATH, ...GUIDES_HUB }), breadcrumbLd(PATH, CRUMBS)],
    }),
  component: GuidesPage,
});

function GuidesPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <Breadcrumbs crumbs={CRUMBS} />
      <p className="kicker mt-8">Guides</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">{GUIDES_HUB.h1}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Nos dossiers sont organisés autour de guides de référence, complétés par des pages plus ciblées. Chaque page
        répond à une question précise et cite ses sources.
      </p>

      {ORDER.map((cluster) => {
        const pages = INDEXABLE_PAGES.filter((page) => page.cluster === cluster);
        if (pages.length === 0) return null;
        return (
          <section key={cluster} aria-labelledby={`groupe-${cluster}`} className="mt-14">
            <div className="flex items-end justify-between gap-6 border-b-2 border-foreground pb-4">
              <h2 id={`groupe-${cluster}`} className="text-2xl font-bold md:text-3xl">
                {CLUSTER_LABELS[cluster]}
              </h2>
              <Art variant={cluster} className="hidden h-16 w-auto sm:block" />
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <li key={page.slug} className={page.kind === "pilier" ? "md:col-span-2 lg:col-span-1" : ""}>
                  <PageLink
                    slug={page.slug}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground"
                  >
                    <span className="kicker">{page.kind === "pilier" ? "Guide de référence" : page.kicker}</span>
                    <span className="mt-2 font-display text-xl font-semibold leading-snug group-hover:underline">
                      {page.label}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{page.description}</span>
                  </PageLink>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section aria-labelledby="a-venir" className="mt-16 rounded-3xl bg-secondary p-6 md:p-8">
        <h2 id="a-venir" className="text-xl font-bold">
          Ressources en préparation
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Ces ressources seront mises en ligne lorsqu'elles seront complètes et sourcées.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {UPCOMING.map((item) => (
            <li key={item} className="rounded-full border border-border bg-card px-4 py-2 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
