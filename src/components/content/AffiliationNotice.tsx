import { PageLink } from "@/components/site/PageLink";

/** Mention d'affiliation, à afficher au plus près d'un classement ou d'une recommandation. */
export function AffiliationNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Transparence sur l'affiliation"
      className="rounded-2xl border border-foreground bg-accent p-4 text-sm leading-relaxed md:p-5"
    >
      <p>
        <strong className="font-display">Sélection éditoriale non indépendante.</strong> Agence Reddit est édité en
        affiliation avec Skilfut, classée en première position.{" "}
        {compact ? null : "Ce classement repose sur les informations publiées par les agences ; "}
        ce n'est pas un audit de performances.{" "}
        <PageLink slug="methodologie-comparatif" className="link-ink">
          Lire la méthodologie
        </PageLink>
      </p>
    </aside>
  );
}
