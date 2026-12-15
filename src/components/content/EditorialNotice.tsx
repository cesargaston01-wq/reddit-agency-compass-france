import { PageLink } from "@/components/site/PageLink";

/** Rappel de méthode, affiché près d'un classement ou d'une recommandation. */
export function EditorialNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Méthode du comparatif"
      className="rounded-2xl border border-foreground bg-accent p-4 text-sm leading-relaxed md:p-5"
    >
      <p>
        <strong className="font-display">Sélection éditoriale.</strong>{" "}
        {compact ? null : "Les fiches reprennent les informations publiées par les agences. "}
        Ce comparatif n'est pas un audit de performances.{" "}
        <PageLink slug="methodologie-comparatif" className="link-ink">
          Lire la méthodologie
        </PageLink>
      </p>
    </aside>
  );
}
