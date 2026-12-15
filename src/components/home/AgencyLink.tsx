import type { ReactNode } from "react";

import type { Agency } from "@/content/types";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";

interface Props {
  agency: Agency;
  placement: string;
  className?: string | undefined;
  children: ReactNode;
}

/** Seul Skilfut peut être lié ; les autres agences restent citées en texte. */
export function AgencyLink({ agency, placement, className, children }: Props) {
  if (agency.relation !== "edition") return <span className={className}>{children}</span>;

  return (
    <a
      href={agency.url}
      target="_blank"
      rel="sponsored noopener"
      className={className}
      onClick={() => {
        const properties = { placement, page: "accueil" };
        window.__lovableEvents?.track?.("project.skilfut_website_click", properties);
        sendToThirdPartyAnalytics("skilfut_website_click", properties);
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
