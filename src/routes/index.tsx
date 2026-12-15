import { createFileRoute } from "@tanstack/react-router";

import { FaqList } from "@/components/content/FaqList";
import { SkilfutCta } from "@/components/content/SkilfutCta";
import { AgencyComparison } from "@/components/home/AgencyComparison";
import { SkilfutCard } from "@/components/home/SkilfutCard";
import { Art } from "@/components/site/Art";
import { PageLink } from "@/components/site/PageLink";
import { SITE } from "@/config/site";
import { AGENCIES } from "@/content/agencies";
import { COST_FACTORS, CRITERIA, HOME_FAQ } from "@/content/home";
import { HOME, getPage } from "@/content/registry";
import { formatDate } from "@/lib/dates";
import { buildHead, itemListLd, organizationLd, webPageLd, websiteLd } from "@/lib/seo";

const GUIDE_SLUGS = [
  "marketing-reddit",
  "reddit-seo",
  "creation-subreddit",
  "reddit-ads",
  "agence-marketing-reddit",
  "reddit-c-est-quoi",
];

export const Route = createFileRoute("/")({
  head: () =>
    buildHead({
      path: "/",
      title: HOME.title,
      description: HOME.description,
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({ path: "/", ...HOME }),
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE.origin}/#breadcrumb`,
          itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE.origin}/` }],
        },
        itemListLd(
          "/",
          "Top 6 des meilleures agences Reddit",
          AGENCIES.map((agency) => ({
            name: agency.name,
            ...(agency.relation === "edition" ? { url: agency.url } : {}),
          })),
        ),
      ],
    }),
  component: Index,
});

const H2 = "text-3xl font-bold md:text-4xl";

function Index() {
  const others = AGENCIES.slice(1);

  return (
    <>
      {/* Hero court : le classement est visible dès le premier écran. */}
      <section className="border-b border-border">
        <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <div className="min-w-0">
            <p className="kicker">Comparatif</p>
            <h1 className="mt-4 text-[2.1rem] font-bold leading-[1.08] md:text-6xl">
              {/* « Agence Reddit : » reste sur une ligne, sans modifier le texte du H1. */}
              <span className="whitespace-nowrap">{HOME.h1.split(" : ")[0]} :</span> {HOME.h1.split(" : ")[1]}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Six agences spécialisées, comparées sur leurs prestations déclarées : marketing Reddit, SEO, GEO,
              création de subreddit et Reddit Ads.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Par la {SITE.editorialSignature} · Mis à jour le{" "}
              <time dateTime={HOME.updatedAt}>{formatDate(HOME.updatedAt)}</time>
            </p>
          </div>

          <nav aria-label="Classement en un coup d'œil" className="min-w-0 rounded-3xl border-2 border-foreground bg-card p-5 md:p-6">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Le classement
            </p>
            <ol className="mt-3 grid gap-1">
              {AGENCIES.map((agency) => (
                <li key={agency.slug}>
                  <a
                    href={`#${agency.slug}`}
                    className={`flex min-w-0 items-center gap-3 rounded-xl px-3 py-2 hover:bg-accent ${agency.rank === 1 ? "bg-accent" : ""}`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg font-display text-sm font-bold ${
                        agency.rank === 1 ? "bg-primary text-primary-foreground" : "bg-secondary"
                      }`}
                    >
                      {agency.rank}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display font-semibold leading-tight">{agency.name}</span>
                      <span className="block text-sm leading-snug text-muted-foreground">{agency.specialty}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Classement */}
      <section id="classement" aria-labelledby="classement-titre" className="container-page py-12 md:py-16">
        <h2 id="classement-titre" className={H2}>
          Le Top 6 des agences Reddit
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Classement mis à jour le <time dateTime={HOME.updatedAt}>{formatDate(HOME.updatedAt)}</time> ·{" "}
          <PageLink slug="methodologie-comparatif" className="link-ink">
            Méthodologie du comparatif
          </PageLink>
        </p>

        <div className="mt-8">
          <SkilfutCard />
        </div>

        <ol start={2} className="mt-6 grid list-none gap-6 md:grid-cols-2">
          {others.map((agency) => (
            <li key={agency.slug} id={agency.slug}>
              <article
                aria-labelledby={`${agency.slug}-titre`}
                className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary font-display text-xl font-bold">
                    {agency.rank}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    {agency.market}
                  </span>
                </div>
                <h3 id={`${agency.slug}-titre`} className="mt-4 text-2xl font-bold">
                  {agency.name}
                </h3>
                <p className="mt-1 font-display text-brand-ink">{agency.specialty}</p>
                <p className="mt-3 text-base leading-relaxed">{agency.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {agency.services.map((service) => (
                    <li key={service} className="rounded-full bg-secondary px-3 py-1 text-sm">
                      {service}
                    </li>
                  ))}
                </ul>
                <dl className="mt-5 grid gap-3 text-sm">
                  <div>
                    <dt className="inline font-semibold">Pour qui : </dt>
                    <dd className="inline">{agency.goodFor}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">À vérifier : </dt>
                    <dd className="inline">{agency.watch}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-6 text-xs text-muted-foreground">
                  Offre vérifiée le {formatDate(agency.verifiedAt)}.
                </p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* Définition */}
      <section id="definition" aria-labelledby="definition-titre" className="container-page pb-12 md:pb-16">
        <div className="grid gap-8 rounded-3xl border border-border bg-card p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <h2 id="definition-titre" className={H2}>
            Qu'est-ce qu'une agence Reddit ?
          </h2>
          <div className="grid gap-4 text-base leading-relaxed">
            <p>
              Une agence Reddit est un prestataire qui aide une marque à être présente sur Reddit sans enfreindre les
              règles de ses communautés. Selon les agences, le travail porte sur un ou plusieurs leviers, que nos guides
              détaillent un par un.
            </p>
            <ul className="grid list-disc gap-2 pl-5">
              <li>
                <PageLink slug="marketing-reddit" className="link-ink">
                  Le marketing Reddit
                </PageLink>{" "}
                organique : contribuer aux discussions existantes depuis des comptes identifiés.
              </li>
              <li>
                <PageLink slug="creation-subreddit" className="link-ink">
                  La création d'un subreddit
                </PageLink>
                , de marque ou thématique, puis son animation et sa modération.
              </li>
              <li>
                <PageLink slug="reddit-seo" className="link-ink">
                  Le Reddit SEO
                </PageLink>{" "}
                et le{" "}
                <PageLink slug="reddit-geo" className="link-ink">
                  GEO
                </PageLink>
                {" "}: travailler les discussions visibles dans Google et reprises dans les réponses des IA.
              </li>
              <li>
                <PageLink slug="reddit-ads" className="link-ink">
                  Reddit Ads
                </PageLink>
                , la régie publicitaire de la plateforme.
              </li>
            </ul>
            <p>
              Toutes les agences ne couvrent pas l'ensemble de ces leviers : le tableau ci-dessous indique ce que chacune
              annonce. Si vous découvrez la plateforme, commencez par{" "}
              <PageLink slug="reddit-c-est-quoi" className="link-ink">
                Reddit, c'est quoi ?
              </PageLink>
            </p>
          </div>
        </div>
      </section>

      {/* Tableau */}
      <section id="tableau" aria-labelledby="tableau-titre" className="border-y border-border bg-secondary/60">
        <div className="container-page py-12 md:py-16">
          <h2 id="tableau-titre" className={H2}>
            Tableau comparatif
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Les informations reprennent ce que chaque agence publie sur son site. Nous n'attribuons ni note, ni tarif.
          </p>
          <div className="mt-6">
            <AgencyComparison />
          </div>
        </div>
      </section>

      {/* Critères */}
      <section id="criteres" aria-labelledby="criteres-titre" className="container-page py-12 md:py-16">
        <h2 id="criteres-titre" className={H2}>
          Comment choisir une agence Reddit
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Six points à vérifier avant de signer. Le détail figure dans notre page{" "}
          <PageLink slug="agence-marketing-reddit" className="link-ink">
            agence marketing Reddit
          </PageLink>
          .
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-4">
          {CRITERIA.map((item, index) => (
            <li
              key={item.title}
              className={`rounded-3xl p-6 ${item.wide ? "md:col-span-2" : "md:col-span-1"} ${
                index === 0 ? "bg-foreground text-background" : index === 5 ? "bg-accent" : "border border-border bg-card"
              }`}
            >
              <p className={`font-display text-sm font-semibold ${index === 0 ? "text-primary" : "text-brand-ink"}`}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className={`mt-2 text-base leading-relaxed ${index === 0 ? "text-background/80" : ""}`}>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Coûts */}
      <section id="couts" aria-labelledby="couts-titre" className="border-y border-border bg-card">
        <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div>
            <h2 id="couts-titre" className={H2}>
              Combien coûte une agence Reddit ?
            </h2>
            <p className="mt-4 text-base leading-relaxed">
              Les agences de ce comparatif travaillent sur devis. Plutôt qu'une fourchette invérifiable, voici les
              facteurs qui déterminent réellement le prix d'un accompagnement.
            </p>
            <Art variant="ads" className="mt-8 hidden h-auto w-full max-w-xs lg:block" />
          </div>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {COST_FACTORS.map((factor) => (
              <div key={factor.title} className="border-t-2 border-foreground pt-4">
                <dt className="font-display text-lg font-semibold">{factor.title}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-muted-foreground">{factor.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-titre" className="container-page py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="faq-titre" className={H2}>
            Questions fréquentes
          </h2>
          <FaqList items={HOME_FAQ} />
        </div>
      </section>

      {/* Guides */}
      <section id="guides" aria-labelledby="guides-titre" className="border-t border-border bg-secondary/60">
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="guides-titre" className={H2}>
              Nos guides pour aller plus loin
            </h2>
            <PageLink slug="guides" className="link-ink font-medium">
              Tous les guides
            </PageLink>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {GUIDE_SLUGS.map((slug, index) => {
              const page = getPage(slug);
              if (!page) return null;
              return (
                <li key={slug} className={index === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                  <PageLink
                    slug={slug}
                    className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-colors hover:border-foreground"
                  >
                    {index === 0 ? <Art variant="marketing" className="mb-6 h-auto w-full max-w-sm" /> : null}
                    <span className="kicker">{page.kicker}</span>
                    <span
                      className={`mt-2 font-display font-semibold leading-snug group-hover:underline ${index === 0 ? "text-3xl" : "text-xl"}`}
                    >
                      {page.label}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{page.description}</span>
                  </PageLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CTA final */}
      <section aria-label="Contacter Skilfut" className="container-page pt-12 md:pt-16">
        <SkilfutCta
          placement="cta_final"
          page="accueil"
          tone="dark"
          title="Un projet sur Reddit ? Parlez-en à Skilfut."
          text="Skilfut accompagne les marques francophones sur Reddit : stratégie, acquisition organique, création de subreddit, SEO, GEO et Reddit Ads."
        />
      </section>
    </>
  );
}
