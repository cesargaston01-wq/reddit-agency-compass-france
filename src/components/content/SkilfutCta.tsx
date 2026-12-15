import { SKILFUT } from "@/config/site";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";

interface Props {
  /** Emplacement de l'encart, pour la mesure d'audience. */
  placement: string;
  /** Slug de la page ("accueil" pour /). */
  page: string;
  title: string;
  text: string;
  tone?: "soft" | "dark";
  /** Page de prestation vérifiée ; à défaut, l'accueil de Skilfut. */
  href?: string | undefined;
  label?: string | undefined;
}

const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-base font-semibold transition-transform hover:-translate-y-0.5";

/** Encart renvoyant vers Skilfut (liens en rel="sponsored", sans libellé visible). */
export function SkilfutCta({ placement, page, title, text, tone = "soft", href, label }: Props) {
  const dark = tone === "dark";
  const properties = { placement, page };

  return (
    <aside
      aria-label="Skilfut"
      className={
        dark
          ? "rounded-3xl bg-foreground p-7 text-background md:p-12"
          : "rounded-3xl border border-foreground bg-accent p-6 md:p-8"
      }
    >
      <p className={`font-display font-bold ${dark ? "text-3xl md:text-4xl" : "text-2xl"}`}>{title}</p>
      <p className={`mt-3 max-w-2xl text-base leading-relaxed ${dark ? "text-background/80" : "text-foreground"}`}>{text}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={href ?? SKILFUT.website.url}
          target="_blank"
          rel="sponsored noopener"
          className={`${BUTTON} bg-primary text-primary-foreground`}
          onClick={() => {
            window.__lovableEvents?.track?.("project.skilfut_website_click", properties);
            sendToThirdPartyAnalytics("skilfut_website_click", properties);
          }}
        >
          {label ?? "Découvrir Skilfut"}
          <span aria-hidden="true">↗</span>
          <span className="sr-only"> (site de Skilfut, nouvel onglet)</span>
        </a>
        {SKILFUT.booking ? (
          <a
            href={SKILFUT.booking.url}
            target="_blank"
            rel="sponsored noopener"
            className={`${BUTTON} border ${dark ? "border-background text-background" : "border-foreground text-foreground"}`}
            onClick={() => {
              window.__lovableEvents?.track?.("project.skilfut_booking_click", properties);
              sendToThirdPartyAnalytics("skilfut_booking_click", properties);
            }}
          >
            Prendre rendez-vous
            <span className="sr-only"> (site de Skilfut, nouvel onglet)</span>
          </a>
        ) : null}
      </div>
    </aside>
  );
}
