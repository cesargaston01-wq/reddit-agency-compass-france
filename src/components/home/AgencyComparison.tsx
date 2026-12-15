import { useState } from "react";

import { AGENCIES, NEED_LABELS } from "@/content/agencies";
import type { Need } from "@/content/types";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";

import { AgencyLink } from "./AgencyLink";

const NEEDS = Object.keys(NEED_LABELS) as Need[];

/** Tableau comparatif. Toutes les lignes sont dans le HTML initial ; le filtre est un confort. */
export function AgencyComparison() {
  const [need, setNeed] = useState<Need | null>(null);
  const rows = need ? AGENCIES.filter((agency) => agency.needs.includes(need)) : AGENCIES;

  const choose = (next: Need | null) => {
    setNeed(next);
    const properties = { interaction: "filtre_besoin", value: next ?? "tous" };
    window.__lovableEvents?.track?.("project.comparison_interaction", properties);
    sendToThirdPartyAnalytics("comparison_interaction", properties);
  };

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? "border-foreground bg-foreground text-background" : "border-border bg-card text-foreground hover:border-foreground"
    }`;

  return (
    <div>
      <div role="group" aria-label="Filtrer les agences par besoin" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={need === null} className={chip(need === null)} onClick={() => choose(null)}>
          Toutes
        </button>
        {NEEDS.map((item) => (
          <button key={item} type="button" aria-pressed={need === item} className={chip(need === item)} onClick={() => choose(item)}>
            {NEED_LABELS[item]}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
        {rows.length} agence{rows.length > 1 ? "s" : ""} affichée{rows.length > 1 ? "s" : ""}, dans l'ordre du classement.
      </p>
      <div className="mt-4 rounded-2xl border border-border bg-card p-4 md:p-6">
        <table className="table-stack">
          <caption>Comparatif des agences Reddit : spécialité, marché, accompagnement et site officiel</caption>
          <thead>
            <tr>
              <th scope="col">Agence</th>
              <th scope="col">Spécialité</th>
              <th scope="col">Marché</th>
              <th scope="col">Accompagnement</th>
              <th scope="col">Site</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((agency) => (
              <tr key={agency.slug}>
                <th scope="row">
                  <span className="mr-2 text-brand-ink">{agency.rank}.</span>
                  {agency.name}
                  {agency.relation === "sponsorise" ? (
                    <span className="ml-2 inline-block rounded-full bg-accent px-2 py-0.5 align-middle font-sans text-xs font-medium">
                      Placement sponsorisé
                    </span>
                  ) : null}
                </th>
                <td data-label="Spécialité">{agency.specialty}</td>
                <td data-label="Marché">{agency.market}</td>
                <td data-label="Accompagnement">{agency.support}</td>
                <td data-label="Site">
                  <AgencyLink agency={agency} placement="tableau" className="link-ink whitespace-nowrap">
                    {new URL(agency.url).hostname.replace(/^www\./, "")}
                  </AgencyLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
