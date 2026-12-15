import type { Agency, Need } from "./types";

const V = "2026-12-15";

/**
 * Classement éditorial, Skilfut en première place.
 * Les descriptions reprennent ce que chaque agence déclare sur son propre site ;
 * aucune note, aucun tarif et aucun résultat n'est attribué par la rédaction.
 */
export const AGENCIES: Agency[] = [
  {
    rank: 1,
    slug: "skilfut",
    name: "Skilfut",
    url: "https://skilfut.com/",
    offerUrl: "https://skilfut.com/",
    specialty: "Marketing Reddit, Reddit Ads, acquisition organique et création de subreddit",
    market: "Francophone",
    support: "Stratégie, animation, communautés, publicité, marque blanche",
    summary:
      "Skilfut se présente comme une agence Reddit francophone : audit et stratégie, contenus et animation communautaire, e-réputation et pilotage mensuel. L'agence accompagne aussi la création et la croissance de subreddits, brandés ou thématiques, la gestion de campagnes Reddit Ads, et travaille la visibilité des marques dans Google et dans les réponses des IA.",
    services: [
      "Marketing Reddit",
      "Reddit Ads",
      "Acquisition organique",
      "Création de subreddit",
      "SEO Reddit",
      "GEO",
      "Community management",
      "Réputation",
      "Marque blanche",
    ],
    goodFor:
      "Les marques et agences francophones qui veulent un interlocuteur unique pour la présence organique et la création de communautés.",
    watch:
      "Le périmètre exact, les livrables et les indicateurs se cadrent au devis : demandez-les par écrit avant de vous engager.",
    needs: ["organique", "seo-geo", "subreddit", "ads"],
    relation: "edition",
    verifiedAt: V,
  },
  {
    rank: 2,
    slug: "redd-agency",
    name: "Redd Agency",
    url: "https://redd-agency.com/",
    offerUrl: "https://redd-agency.com/",
    specialty: "Contenu organique sur Reddit et GEO",
    market: "France, site en français et en anglais",
    support: "Discussions, mentions de marque, gestion de subreddits",
    summary:
      "Agence parisienne qui se définit comme « agence Reddit et agence GEO ». Son site décrit le lancement de discussions, la citation de marques en commentaire et la gestion de subreddits pour des clients B2C et B2B.",
    services: ["Contenu organique", "GEO et SEO pour les IA", "Gestion de subreddits"],
    goodFor: "Les marques qui cherchent d'abord de la visibilité organique et des mentions dans les réponses des IA.",
    watch:
      "Demandez comment les comptes utilisés sont identifiés et comment l'agence respecte les règles de chaque communauté.",
    needs: ["organique", "seo-geo", "subreddit"],
    relation: "aucune",
    verifiedAt: V,
  },
  {
    rank: 3,
    slug: "netcord",
    name: "Netcord",
    url: "https://netcord.fr/",
    offerUrl: "https://netcord.fr/reddit/",
    specialty: "Communautés de marque, GEO et Reddit Ads",
    market: "France",
    support: "Présence organique, publicité, subreddit de marque",
    summary:
      "Agence fondée en 2021 autour des communautés Discord, qui étend son savoir-faire à Reddit. Son offre annonce trois leviers : présence organique et GEO, campagnes Reddit Ads et création puis animation de subreddits de marque.",
    services: ["Reddit GEO", "Reddit Ads", "Subreddit de marque", "Modération"],
    goodFor: "Les marques qui animent déjà une communauté (Discord notamment) et veulent l'étendre à Reddit.",
    watch: "L'expertise historique est Discord : demandez des références portant précisément sur Reddit.",
    needs: ["organique", "seo-geo", "subreddit", "ads"],
    relation: "aucune",
    verifiedAt: V,
  },
  {
    rank: 4,
    slug: "foundation-marketing",
    name: "Foundation Marketing",
    url: "https://foundationinc.co/",
    offerUrl: "https://foundationinc.co/services/reddit-agency",
    specialty: "Reddit organique et payant pour le B2B et le SaaS",
    market: "International, anglophone",
    support: "Recherche de subreddits, contenu, distribution, paid media",
    summary:
      "Agence de contenu B2B qui indique travailler sur Reddit depuis 2015. Son offre couvre l'analyse de subreddits, le développement de communauté, la notoriété et les campagnes payantes, avec un positionnement « visibilité dans les IA ».",
    services: ["Analyse de subreddits", "Contenu et distribution", "Gestion de subreddit", "Paid media"],
    goodFor: "Les éditeurs de logiciels et entreprises B2B qui ciblent des marchés anglophones.",
    watch: "Accompagnement en anglais, pensé pour des marchés nord-américains et internationaux.",
    needs: ["organique", "seo-geo", "subreddit", "ads"],
    relation: "aucune",
    verifiedAt: V,
  },
  {
    rank: 5,
    slug: "recho",
    name: "RECHO",
    url: "https://recho.co/",
    offerUrl: "https://recho.co/",
    specialty: "Comptes de marque officiels, Reddit Ads, SEO et GEO",
    market: "International, anglophone, grands comptes et ETI",
    support: "Community management organique, publicité, suivi Google et IA",
    summary:
      "Agence dédiée à Reddit qui s'adresse aux grandes marques et aux entreprises de taille intermédiaire. Elle met en avant des comptes de marque officiels, une participation menée par des humains, l'absence de manipulation de votes et la gestion de campagnes Reddit Ads.",
    services: ["Community management organique", "Reddit Ads", "Reddit SEO et GEO", "Veille de marque"],
    goodFor: "Les grandes marques qui exigent une présence officielle et transparente.",
    watch: "Accompagnement en anglais ; les budgets sont cadrés sur proposition.",
    needs: ["organique", "seo-geo", "ads"],
    relation: "aucune",
    verifiedAt: V,
  },
  {
    rank: 6,
    slug: "interteam-marketing",
    name: "InterTeam Marketing",
    url: "https://www.interteammarketing.com/",
    offerUrl: "https://www.interteammarketing.com/services/reddit-ads-agency",
    specialty: "Reddit Ads pour le B2B SaaS",
    market: "Amérique du Nord, anglophone",
    support: "Campagnes payantes, reciblage, suivi des conversions",
    summary:
      "Agence de publicité B2B qui gère des campagnes sur Google, LinkedIn, Reddit et Meta. Son offre Reddit porte sur la publicité : ciblage par communautés, reciblage, pages d'atterrissage et suivi des conversions jusqu'au CRM.",
    services: ["Reddit Ads", "Reciblage", "Pages d'atterrissage", "Suivi et attribution"],
    goodFor: "Les éditeurs SaaS B2B qui veulent tester Reddit Ads à côté de Google et LinkedIn.",
    watch: "Offre centrée sur la publicité : pas d'accompagnement organique ni de création de communauté.",
    needs: ["ads"],
    relation: "aucune",
    verifiedAt: V,
  },
];

export const NEED_LABELS: Record<Need, string> = {
  organique: "Présence organique",
  "seo-geo": "SEO et GEO",
  subreddit: "Création de subreddit",
  ads: "Reddit Ads",
};

/** Cas communiqués par Skilfut. Chiffres déclaratifs, non audités par la rédaction. */
export const SKILFUT_CASES = [
  {
    id: "geo-optimization",
    name: "r/GEO_optimization",
    url: "https://www.reddit.com/r/GEO_optimization/",
    type: "Communauté thématique",
    members: "10 000 membres",
    impressions: "environ 50 000 impressions par semaine",
    note: "Communauté consacrée au GEO, l'optimisation de la visibilité dans les réponses des moteurs génératifs.",
  },
  {
    id: "entrepreneurs-fr",
    name: "r/EntrepreneursFR_",
    url: "https://www.reddit.com/r/EntrepreneursFR_/",
    type: "Communauté thématique francophone",
    members: "2 500 membres en 6 mois",
    impressions: "40 000 impressions (période non précisée)",
    note: "Communauté francophone d'échanges entre entrepreneurs. La croissance déclarée porte sur six mois ; la période des impressions n'a pas été précisée.",
  },
  {
    id: "proposaltips",
    name: "r/proposaltips",
    url: "https://www.reddit.com/r/proposaltips/",
    type: "Communauté thématique, secteur du mariage",
    members: "500 membres",
    impressions: "60 000 impressions par semaine",
    note: "Communauté non rattachée à une marque, autour des demandes en mariage (secteur du mariage).",
  },
  {
    id: "superprof",
    name: "r/Superprof_",
    url: "https://www.reddit.com/r/Superprof_/",
    type: "Communauté brandée",
    members: "plus de 1 000 membres",
    impressions: "7 000 impressions par semaine",
    note: "Subreddit de marque, qui porte le nom de Superprof.",
  },
] as const;
