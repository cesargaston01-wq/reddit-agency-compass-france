import type { ReactNode } from "react";

import type { Agency } from "@/content/types";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";

interface Props {
  agency: Agency;
  placement: string;
  className?: string | undefined;
  children: ReactNode;
}

/** Lien vers le site officiel d'une agence. Les liens Skilfut portent rel="sponsored". */
export function AgencyLink({ agency, placement, className, children }: Props) {
  const skilfut = agency.relation === "edition";
  return (
    <a
      href={agency.url}
      target="_blank"
      rel={skilfut ? "sponsored noopener" : "noopener noreferrer"}
      className={className}
      onClick={() => {
        if (skilfut) {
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
        — site officiel de {agency.name} (nouvel onglet)
      </span>
    </a>
  );
}
