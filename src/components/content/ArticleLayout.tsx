import { Art } from "@/components/site/Art";
import { PageLink } from "@/components/site/PageLink";
import { SITE, SKILFUT } from "@/config/site";
import { getPage } from "@/content/registry";
import type { PageBody, PageMeta } from "@/content/types";
import { formatDate } from "@/lib/dates";
import type { Crumb } from "@/lib/seo";

import { Blocks } from "./Blocks";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqList } from "./FaqList";
import { RelatedArticles } from "./RelatedArticles";
import { RichText } from "./RichText";
import { SkilfutCta } from "./SkilfutCta";
import { SourceList } from "./SourceList";

export function ArticleLayout({ page, body, crumbs }: { page: PageMeta; body: PageBody; crumbs: Crumb[] }) {
  const pillar = page.pillar ? getPage(page.pillar) : undefined;
  const editorial = page.kind !== "institutionnel";
  const service = page.cta?.service ? SKILFUT.services[page.cta.service] : null;
  const toc = [
    ...body.sections.map((section) => ({ id: section.id, title: section.title })),
    ...(body.faq.length ? [{ id: "faq", title: "Questions fréquentes" }] : []),
    ...(body.sources.length ? [{ id: "references", title: "Sources" }] : []),
  ];

  return (
    <article>
      <header className="border-b border-border">
        <div className="container-page grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:py-14">
          <div className="min-w-0">
            <Breadcrumbs crumbs={crumbs} />
            <p className="kicker mt-8">{page.kicker}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.08] md:text-5xl">{page.h1}</h1>
            <p className="mt-6 text-sm text-muted-foreground">
              Par la{" "}
              <PageLink slug="a-propos" className="link-ink">
                {SITE.editorialSignature}
              </PageLink>{" "}
              · Publié le <time dateTime={page.publishedAt}>{formatDate(page.publishedAt)}</time> · Mis à jour le{" "}
              <time dateTime={page.updatedAt}>{formatDate(page.updatedAt)}</time>
            </p>
          </div>
          {editorial ? <Art variant={page.cluster} className="hidden h-auto w-64 md:block lg:w-80" /> : null}
        </div>
      </header>

      <div className="container-page grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:py-14">
        <div className="min-w-0 max-w-3xl">
          <div className="rounded-2xl border-2 border-foreground bg-card p-5 md:p-7">
            <p className="kicker">En bref</p>
            <p className="mt-2 text-lg leading-relaxed md:text-xl">
              <RichText text={body.answer} />
            </p>
          </div>

          <nav aria-label="Sommaire" className="mt-8 rounded-2xl bg-secondary p-5 lg:hidden">
            <h2 className="font-display text-base font-semibold">Sommaire</h2>
            <ol className="mt-3 grid list-decimal gap-2 pl-5 text-sm">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="underline-offset-4 hover:underline">
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {body.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titre`} className="mt-12">
              <h2 id={`${section.id}-titre`} className="mb-5 text-2xl font-bold md:text-3xl">
                {section.title}
              </h2>
              <Blocks blocks={section.blocks} />
            </section>
          ))}

          {page.cta ? (
            <div className="mt-12">
              <SkilfutCta
                placement="article"
                page={page.slug}
                title={page.cta.title}
                text={page.cta.text}
                href={service?.url}
                label={service ? "Voir l'offre de Skilfut" : undefined}
              />
            </div>
          ) : null}

          {body.faq.length ? (
            <section id="faq" aria-labelledby="faq-titre" className="mt-14">
              <h2 id="faq-titre" className="mb-5 text-2xl font-bold md:text-3xl">
                Questions fréquentes
              </h2>
              <FaqList items={body.faq} />
            </section>
          ) : null}

          {body.sources.length ? (
            <section id="references" aria-labelledby="references-titre" className="mt-14">
              <h2 id="references-titre" className="mb-2 text-2xl font-bold">
                Sources
              </h2>
              <p className="mb-5 text-sm text-muted-foreground">
                Sources primaires consultées par la rédaction, avec leur date lorsqu'elle est indiquée.
              </p>
              <SourceList sources={body.sources} />
            </section>
          ) : null}

          {page.related.length ? (
            <section aria-labelledby="lies-titre" className="mt-14">
              <h2 id="lies-titre" className="mb-5 text-2xl font-bold">
                À lire ensuite
              </h2>
              <RelatedArticles from={page.slug} slugs={page.related} />
              {editorial ? (
                <p className="mt-6 text-base">
                  Vous cherchez un prestataire ? Consultez notre{" "}
                  <PageLink slug="" className="link-ink">
                    comparatif des agences Reddit
                  </PageLink>
                  .
                </p>
              ) : null}
            </section>
          ) : null}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 grid gap-6">
            <nav aria-label="Sommaire" className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Sommaire
              </h2>
              <ol className="mt-4 grid gap-2.5 text-sm">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="leading-snug underline-offset-4 hover:underline">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {editorial ? (
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="kicker">Comparatif</p>
                <PageLink slug="" className="mt-2 block font-display text-lg font-semibold underline-offset-4 hover:underline">
                  Top 6 des agences Reddit
                </PageLink>
              </div>
            ) : null}
            {pillar ? (
              <div className="rounded-2xl bg-accent p-5">
                <p className="kicker">Guide de référence</p>
                <PageLink slug={pillar.slug} className="mt-2 block font-display text-lg font-semibold underline-offset-4 hover:underline">
                  {pillar.label}
                </PageLink>
              </div>
            ) : null}
          </div>
        </aside>
      </div>
    </article>
  );
}
