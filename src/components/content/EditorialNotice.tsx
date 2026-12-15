import { PageLink } from "@/components/site/PageLink";

/** Mention de transparence, affichée près d'un classement ou d'une recommandation. */
export function EditorialNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Transparence éditoriale"
      className="rounded-2xl border border-foreground bg-accent p-4 text-sm leading-relaxed md:p-5"
    >
      <p>
        <strong className="font-display">Transparence éditoriale.</strong> Agence Reddit est un média édité avec
        Skilfut, classée en première position.{" "}
        {compact ? null : "Les autres fiches reprennent les informations publiées par les agences. "}
        Ce comparatif n'est pas un audit de performances.{" "}
        <PageLink slug="methodologie-comparatif" className="link-ink">
          Lire la méthodologie
        </PageLink>
      </p>
    </aside>
  );
}
