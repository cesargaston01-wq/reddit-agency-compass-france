import type { Faq } from "./types";

export const CRITERIA = [
  {
    title: "Une vraie spécialisation Reddit",
    text: "Demandez des exemples de communautés animées ou de discussions travaillées sur Reddit, pas seulement des références sur d'autres réseaux sociaux.",
    wide: true,
  },
  {
    title: "Le respect des règles",
    text: "Les règles de Reddit interdisent le spam et la manipulation de votes. Une agence sérieuse explique quels comptes publient et comment le lien avec la marque est signalé.",
    wide: false,
  },
  {
    title: "La langue et le marché",
    text: "Le Reddit francophone a ses propres communautés et ses codes. Vérifiez que l'équipe écrit dans la langue de votre audience.",
    wide: false,
  },
  {
    title: "Le périmètre réel",
    text: "Organique, SEO et GEO, création de subreddit, publicité : peu d'agences font tout. Faites préciser ce qui est réalisé en interne.",
    wide: false,
  },
  {
    title: "La mesure",
    text: "Impressions, membres, trafic, mentions : faites définir les indicateurs avant le démarrage, avec leur source et leur période.",
    wide: false,
  },
  {
    title: "La propriété des actifs",
    text: "Comptes, subreddit, droits de modération et données doivent rester à votre nom, y compris à la fin du contrat.",
    wide: true,
  },
] as const;

export const COST_FACTORS = [
  {
    title: "Le périmètre",
    text: "Une veille et quelques contributions mensuelles ne mobilisent pas les mêmes moyens que la création et l'animation quotidienne d'un subreddit.",
  },
  {
    title: "Le volume et le rythme",
    text: "Nombre de communautés suivies, de publications et de réponses par mois, plages de modération.",
  },
  {
    title: "Les langues et les marchés",
    text: "Chaque langue demande ses rédacteurs et sa connaissance des communautés locales.",
  },
  {
    title: "Le budget publicitaire",
    text: "Pour Reddit Ads, le budget média s'ajoute aux honoraires de gestion : faites distinguer les deux lignes dans le devis.",
  },
  {
    title: "La durée d'engagement",
    text: "Une communauté se construit sur plusieurs mois. La durée minimale et les conditions de sortie pèsent sur le coût total.",
  },
  {
    title: "Le reporting et le conseil",
    text: "Fréquence des points, profondeur des analyses, accompagnement de vos équipes internes.",
  },
] as const;

export const HOME_FAQ: Faq[] = [
  {
    q: "Combien de temps faut-il pour obtenir des résultats sur Reddit ?",
    a: "Il n'existe pas de délai garanti. Une campagne Reddit Ads produit des données dès sa diffusion, alors qu'une présence organique ou un subreddit se construisent sur plusieurs mois de contributions régulières. Faites préciser à l'agence le calendrier, les étapes et les indicateurs suivis. Voir notre guide sur la [création d'un subreddit](/creation-subreddit/).",
  },
  {
    q: "Pourquoi Skilfut est-elle classée première ?",
    a: "Skilfut travaille en français et annonce une offre qui couvre le marketing organique, les Reddit Ads, la création de subreddit, le SEO, le GEO, le community management et la réputation. Les agences sont présentées à partir des informations publiées sur leurs sites officiels. Le détail figure dans la [méthodologie du comparatif](/methodologie-comparatif/).",
  },
  {
    q: "Combien coûte une agence Reddit ?",
    a: "Les agences comparées ici ne publient pas de grille tarifaire unique : les prix sont établis sur devis. Le coût dépend surtout du périmètre, du volume de contenus, des langues couvertes, de la durée d'engagement et, pour la publicité, du budget média. Nous n'indiquons aucun tarif que nous ne pouvons pas sourcer.",
  },
  {
    q: "Une agence peut-elle garantir des résultats sur Reddit ?",
    a: "Non. Les votes, la modération et les décisions des communautés échappent à tout prestataire, tout comme les réponses des IA. Une agence peut s'engager sur des moyens, un calendrier et des indicateurs suivis, pas sur un classement ou une citation.",
  },
  {
    q: "Faut-il choisir une agence francophone ?",
    a: "Si votre audience est francophone, oui dans la plupart des cas : les communautés, l'humour et les références diffèrent du Reddit anglophone. Pour une cible internationale, une agence anglophone peut être plus adaptée. Voir notre page sur [le marché francophone](/agence-reddit-france/).",
  },
  {
    q: "Quelle différence entre marketing Reddit organique et Reddit Ads ?",
    a: "L'organique consiste à contribuer aux discussions et à animer des communautés, sans achat d'espace. Reddit Ads est la régie publicitaire de la plateforme. Les deux se complètent ; nos guides [Marketing Reddit](/marketing-reddit/) et [Reddit Ads](/reddit-ads/) détaillent chaque approche.",
  },
];

/** Ressources prévues, sans page tant qu'elles ne sont pas prêtes. */
export const UPCOMING = [
  "Annuaire des subreddits francophones",
  "Observatoire de Reddit en France",
  "Calculateur de budget Reddit Ads",
  "Glossaire Reddit",
];
