/** Modèle de contenu léger (CMS en fichiers). */
export type Status = "brouillon" | "revision" | "publie" | "archive";
export type Kind = "pilier" | "satellite" | "guide" | "institutionnel";
export type Cluster = "agences" | "marketing" | "seo-ia" | "communautes" | "ads" | "guides" | "site";

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; caption: string; head: string[]; rows: string[][] }
  | { t: "note"; title: string; text: string }
  | { t: "exemple"; title: string; text: string }
  | { t: "def"; term: string; text: string };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Source {
  title: string;
  publisher: string;
  /** Absente pour une référence citée en texte, sans lien sortant. */
  url?: string;
  /** Date de publication ou de mise à jour indiquée par la source, si elle en affiche une. */
  date?: string;
  /** Date ISO de consultation par la rédaction. */
  accessed: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface PageBody {
  /** Réponse directe affichée en tête de page. */
  answer: string;
  sections: Section[];
  faq: Faq[];
  sources: Source[];
}

export interface Brief {
  intent: string;
  angle: string;
  outline: string[];
}

export interface PageMeta {
  slug: string;
  status: Status;
  kind: Kind;
  cluster: Cluster;
  /** Libellé court pour les menus et les listes. */
  label: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  /** Intention de recherche couverte, pour éviter la cannibalisation. */
  intent: string;
  publishedAt: string;
  updatedAt: string;
  /** Slug de la page pilier de rattachement. */
  pillar?: string;
  related: string[];
  /** Encart Skilfut contextualisé. */
  cta?: { title: string; text: string; /** Page de prestation Skilfut vérifiée (clé de `SKILFUT.services`). */ service?: "seo" };
  /** Page servie mais exclue de l'index et du sitemap (ex. page légale incomplète). */
  noindex?: boolean;
  /** Brouillon fusionné dans une autre page (intention redondante). */
  mergedInto?: string;
  /** Fiche de cadrage d'un brouillon. */
  brief?: Brief;
}

export type CommercialRelation = "edition" | "aucune";

export interface Agency {
  rank: number;
  slug: string;
  name: string;
  url: string;
  /** Page de l'offre Reddit consultée pour la vérification. */
  offerUrl: string;
  specialty: string;
  market: string;
  support: string;
  summary: string;
  services: string[];
  goodFor: string;
  watch: string;
  needs: Need[];
  relation: CommercialRelation;
  verifiedAt: string;
}

export type Need = "organique" | "seo-geo" | "subreddit" | "ads";
