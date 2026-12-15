/**
 * Configuration centrale du site. Toute destination externe « Skilfut » passe par ce fichier :
 * une destination à `null` n'est jamais affichée.
 */
export const SITE = {
  name: "Agence Reddit",
  domain: "agencereddit.com",
  /** Origine canonique : HTTPS, sans www. */
  origin: "https://agencereddit.com",
  lang: "fr",
  locale: "fr_FR",
  tagline: "Le média francophone du marketing sur Reddit",
  description:
    "Comparatifs d'agences et guides en français sur le marketing Reddit, le SEO, le GEO, la création de subreddit et Reddit Ads.",
  editorialSignature: "Rédaction Agence Reddit",
  /** Date de la dernière vérification éditoriale globale (offres et URLs des agences). */
  lastVerified: "2026-12-15",
} as const;

export interface Destination {
  url: string;
  /** Date ISO de la dernière vérification manuelle de l'URL. */
  verifiedAt: string;
}

/** Destinations Skilfut confirmées par l'éditeur. Toute autre URL doit être vérifiée avant ajout. */
export const SKILFUT: {
  name: string;
  website: Destination;
  booking: Destination | null;
  caseStudies: Destination | null;
  /** Pages de prestation vérifiées. `null` : le bouton pointe vers l'accueil de Skilfut. */
  services: { seo: Destination | null };
} = {
  name: "Skilfut",
  website: { url: "https://skilfut.com/", verifiedAt: "2026-12-15" },
  // Lien de prise de rendez-vous validé par l'éditeur (affiché sur skilfut.com). `null` masque le bouton.
  booking: { url: "https://calendly.com/cesar31/cesar", verifiedAt: "2026-12-15" },
  // À renseigner après validation : page d'études de cas. Masquée tant que `null`.
  caseStudies: null,
  // Page « Agence Reddit référencement » : HTTP 200 et contenu vérifiés le 15/12/2026.
  services: { seo: { url: "https://skilfut.com/agence-reddit-referencement/", verifiedAt: "2026-12-15" } },
};

/** Mesure d'audience tierce optionnelle. Aucun identifiant n'est fourni par défaut. */
export const ANALYTICS = {
  ga4MeasurementId: (import.meta.env["VITE_GA4_MEASUREMENT_ID"] as string | undefined) || null,
};

export function absoluteUrl(path: string): string {
  return `${SITE.origin}${path}`;
}

export function pagePath(slug: string): string {
  return slug === "" ? "/" : `/${slug}/`;
}
