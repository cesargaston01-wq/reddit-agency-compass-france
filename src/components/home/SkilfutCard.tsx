import { SKILFUT } from "@/config/site";
import { AGENCIES, SKILFUT_CASES } from "@/content/agencies";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";
import { formatDate } from "@/lib/dates";

import { AgencyLink } from "./AgencyLink";

const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-base font-semibold transition-transform hover:-translate-y-0.5";

/** Carte développée du n°1. */
export function SkilfutCard() {
  const agency = AGENCIES[0];
  if (!agency) return null;

  return (
    <article
      id={agency.slug}
      aria-labelledby="skilfut-titre"
      className="overflow-hidden rounded-3xl border-2 border-foreground bg-card shadow-card"
    >
      <div className="grid gap-px bg-border lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="bg-card p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-primary font-display text-2xl font-bold text-primary-foreground">
              1
            </span>
          </div>
          <h3 id="skilfut-titre" className="mt-5 text-3xl font-bold md:text-4xl">
            Skilfut — agence marketing Reddit, SEO, GEO et Reddit Ads
          </h3>
          <p className="mt-1 font-display text-lg text-brand-ink">{agency.specialty}</p>
          <p className="mt-4 text-base leading-relaxed">{agency.summary}</p>
          <p className="mt-4 rounded-xl border border-primary bg-accent px-4 py-3 font-display font-semibold">
            Skilfut gère aussi vos campagnes Reddit Ads.
          </p>

          <h4 className="kicker mt-7">Prestations</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {agency.services.map((service) => (
              <li key={service} className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm">
                {service}
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="kicker">Pour qui</dt>
              <dd className="mt-1.5 leading-relaxed">{agency.goodFor}</dd>
            </div>
            <div>
              <dt className="kicker">À vérifier</dt>
              <dd className="mt-1.5 leading-relaxed">{agency.watch}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <AgencyLink agency={agency} placement="carte_skilfut" className={`${BUTTON} bg-primary text-primary-foreground`}>
              Visiter skilfut.com <span aria-hidden="true">↗</span>
            </AgencyLink>
            {SKILFUT.booking ? (
              <a
                href={SKILFUT.booking.url}
                target="_blank"
                rel="sponsored noopener"
                className={`${BUTTON} border border-foreground`}
                onClick={() => {
                  const properties = { placement: "carte_skilfut", page: "accueil" };
                  window.__lovableEvents?.track?.("project.skilfut_booking_click", properties);
                  sendToThirdPartyAnalytics("skilfut_booking_click", properties);
                }}
              >
                Prendre rendez-vous<span className="sr-only"> avec Skilfut (nouvel onglet)</span>
              </a>
            ) : null}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Offre vérifiée sur le site officiel le {formatDate(agency.verifiedAt)}.
          </p>
        </div>

        <div className="bg-accent p-6 md:p-9">
          <h4 className="font-display text-xl font-bold">Quatre communautés communiquées par Skilfut</h4>
          <p className="mt-2 text-sm leading-relaxed">
            Chiffres déclarés par Skilfut, non audités par la rédaction. Ils décrivent des communautés passées ou en
            cours et ne constituent pas une promesse de résultat.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {SKILFUT_CASES.map((item) => (
              <li key={item.id} className="rounded-2xl border border-foreground/15 bg-card p-4">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-lg font-semibold underline decoration-primary decoration-2 underline-offset-4"
                  onClick={() => {
                    const properties = { case: item.id, placement: "carte_skilfut" };
                    window.__lovableEvents?.track?.("project.skilfut_case_study_click", properties);
                    sendToThirdPartyAnalytics("skilfut_case_study_click", properties);
                  }}
                >
                  {item.name}
                  <span className="sr-only"> sur Reddit (nouvel onglet)</span>
                </a>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{item.type}</p>
                <p className="mt-2 text-sm leading-relaxed">{item.note}</p>
                <dl className="mt-3 grid gap-1 text-sm">
                  <div>
                    <dt className="sr-only">Membres</dt>
                    <dd className="font-medium">{item.members}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Impressions</dt>
                    <dd>{item.impressions}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
