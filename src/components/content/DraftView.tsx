import { PageLink } from "@/components/site/PageLink";
import { getPage } from "@/content/registry";
import type { PageMeta } from "@/content/types";

/** Fiche de cadrage d'un brouillon : visible hors production uniquement, jamais indexable. */
export function DraftView({ page }: { page: PageMeta }) {
  const target = page.mergedInto ? getPage(page.mergedInto) : undefined;
  const pillar = page.pillar ? getPage(page.pillar) : undefined;

  return (
    <div className="container-page max-w-3xl py-12">
      <p className="inline-flex rounded-full bg-foreground px-4 py-1.5 font-display text-sm font-semibold text-background">
        Brouillon · non publié · non indexable
      </p>
      <h1 className="mt-6 text-4xl font-bold">{page.h1}</h1>
      <dl className="mt-8 grid gap-5 rounded-2xl border border-border bg-card p-6 text-base">
        <div>
          <dt className="kicker">Adresse prévue</dt>
          <dd className="mt-1 font-mono text-sm">/{page.slug}/</dd>
        </div>
        <div>
          <dt className="kicker">Titre prévu</dt>
          <dd className="mt-1">{page.title}</dd>
        </div>
        <div>
          <dt className="kicker">Intention</dt>
          <dd className="mt-1">{page.intent}</dd>
        </div>
        {pillar ? (
          <div>
            <dt className="kicker">Page pilier</dt>
            <dd className="mt-1">
              <PageLink slug={pillar.slug} className="link-ink">
                {pillar.label}
              </PageLink>
            </dd>
          </div>
        ) : null}
      </dl>

      {target ? (
        <div className="mt-6 rounded-2xl border-l-4 border-primary bg-accent p-5">
          <p className="font-display font-semibold">Intention fusionnée</p>
          <p className="mt-1.5">
            Cette page ne sera pas rédigée : son intention est couverte par{" "}
            <PageLink slug={target.slug} className="link-ink">
              {target.label}
            </PageLink>
            , pour éviter que deux pages se concurrencent.
            {target.status === "publie" ? " En production, cette adresse redirige (301) vers cette page." : ""}
          </p>
        </div>
      ) : null}

      {page.brief ? (
        <section className="mt-10">
          <h2 className="text-2xl font-bold">Fiche de cadrage</h2>
          <p className="mt-4">
            <strong>Intention :</strong> {page.brief.intent}
          </p>
          <p className="mt-2">
            <strong>Angle :</strong> {page.brief.angle}
          </p>
          <h3 className="mt-6 text-lg font-semibold">Plan prévu</h3>
          <ol className="mt-3 grid list-decimal gap-2 pl-6">
            {page.brief.outline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
      ) : null}

      <p className="mt-10">
        <PageLink slug="brouillons" className="link-ink">
          ← Tous les brouillons
        </PageLink>
      </p>
    </div>
  );
}
