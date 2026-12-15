import type { ReactNode } from "react";

import type { Agency } from "@/content/types";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";

interface Props {
  agency: Agency;
  placement: string;
  className?: string | undefined;
  children: ReactNode;
}

/** Lien vers le site officiel d'une agence. Le partenaire affilié est marqué rel="sponsored". */
export function AgencyLink({ agency, placement, className, children }: Props) {
  const affiliate = agency.relation === "affiliation";
  return (
    <a
      href={agency.url}
      target="_blank"
      rel={affiliate ? "sponsored noopener" : "noopener noreferrer"}
      className={className}
      onClick={() => {
        if (affiliate) {
          const properties = { placement, page: "accueil" };
          window.__lovableEvents?.track?.("project.skilfut_website_click", properties);
          sendToThirdPartyAnalytics("skilfut_website_click", properties);
        } else {
          const properties = { agency: agency.slug, placement };
          window.__lovableEvents?.track?.("project.agency_website_click", properties);
          sendToThirdPartyAnalytics("agency_website_click", properties);
        }
      }}
    >
      {children}
      <span className="sr-only">
        {" "}
        — site officiel de {agency.name}
        {affiliate ? ", lien sponsorisé" : ""} (nouvel onglet)
      </span>
    </a>
  );
}
