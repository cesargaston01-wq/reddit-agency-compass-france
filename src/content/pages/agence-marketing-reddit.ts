import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Une agence marketing Reddit conçoit et exécute la présence d'une marque sur Reddit : audit des communautés, stratégie, contributions aux discussions, création et animation de subreddits, veille de réputation et parfois publicité. Pour la choisir, vérifiez sa spécialisation réelle, sa transparence sur les comptes utilisés, sa maîtrise de votre langue et la propriété des actifs créés.",
  sections: [
    {
      id: "role",
      title: "Ce que fait une agence marketing Reddit",
      blocks: [
        { t: "p", text: "Reddit obéit à des règles et à des usages que les équipes social media connaissent rarement. L'agence apporte cette connaissance et le temps d'exécution. Elle ne remplace pas l'expertise de votre entreprise : elle l'aide à s'exprimer dans le bon cadre." },
        { t: "p", text: "Les principes du canal sont détaillés dans notre guide [Marketing Reddit](/marketing-reddit/). Cette page se concentre sur le recours à un prestataire." },
      ],
    },
    {
      id: "prestations",
      title: "Les prestations habituelles",
      blocks: [
        { t: "table", caption: "Prestations d'une agence marketing Reddit", head: ["Prestation", "Contenu", "Livrable attendu"], rows: [
          ["Audit", "Communautés pertinentes, discussions existantes sur la marque et ses concurrents", "Cartographie et priorités"],
          ["Stratégie", "Objectifs, comptes, ton, règles de publication", "Plan d'action et charte"],
          ["Contribution organique", "Réponses et publications dans les communautés", "Calendrier et relevé des contributions"],
          ["Communauté", "Création et animation d'un subreddit", "Communauté lancée, règles, modération"],
          ["SEO et GEO", "Travail sur les discussions visibles dans Google et reprises par les IA", "Suivi des requêtes et des mentions"],
          ["Réputation", "Veille et réponses aux critiques", "Alertes et synthèse"],
          ["Reporting", "Indicateurs et enseignements", "Rapport mensuel"],
        ] },
        { t: "p", text: "Peu d'agences couvrent tout. Certaines sont centrées sur la publicité (voir [Agence Reddit Ads](/agence-reddit-ads/)), d'autres sur la visibilité dans la recherche (voir [Agence Reddit SEO](/agence-reddit-seo/)) ou sur les communautés (voir [Agence de création de subreddit](/agence-creation-subreddit/))." },
      ],
    },
    {
      id: "criteres",
      title: "Sept critères pour choisir",
      blocks: [
        { t: "ol", items: [
          "**Des références sur Reddit**, consultables : communautés animées, discussions publiques.",
          "**La transparence sur les comptes :** qui publie, et comment le lien avec la marque est signalé.",
          "**Le respect des règles :** aucune manipulation de votes, aucun faux avis.",
          "**La langue et le marché :** une équipe qui écrit comme votre audience.",
          "**Le périmètre exact :** ce qui est fait en interne, ce qui est sous-traité.",
          "**La mesure :** des indicateurs définis à l'avance, avec leur source.",
          "**La propriété :** comptes, subreddit et données à votre nom, avec une clause de réversibilité.",
        ] },
      ],
    },
    {
      id: "questions",
      title: "Les questions à poser avant de signer",
      blocks: [
        { t: "ul", items: [
          "Pouvez-vous me montrer trois contributions publiées pour un client, et la réaction de la communauté ?",
          "Depuis quels comptes publiez-vous, et que se passe-t-il s'ils sont bannis ?",
          "Comment réagissez-vous si un modérateur supprime une publication ?",
          "Quels indicateurs suivrez-vous, et à quelle fréquence ?",
          "À qui appartiennent les comptes et la communauté à la fin du contrat ?",
          "Quelle est la durée d'engagement et le préavis ?",
        ] },
        { t: "exemple", title: "Un brief qui fait gagner du temps", text: "Une marque de compléments pour sportifs envoie à trois agences le même document : ses trois objectifs classés par priorité, les communautés où elle est déjà citée, le nom de l'expert interne disponible pour répondre et ce qu'elle refuse (comptes anonymes, avis rédigés). Les réponses deviennent comparables, et les agences qui proposent malgré tout des comptes non identifiés s'éliminent d'elles-mêmes. Scénario illustratif." },
      ],
    },
    {
      id: "alertes",
      title: "Les signaux d'alerte",
      blocks: [
        { t: "ul", items: [
          "La promesse d'un nombre de votes, d'une place en tête d'une communauté ou d'une citation par une IA.",
          "La vente de votes, de karma ou de comptes anciens.",
          "Le refus de dire depuis quels comptes les contenus sont publiés.",
          "L'absence d'exemple vérifiable.",
        ] },
        { t: "note", title: "Pourquoi c'est risqué", text: "Les Reddit Rules interdisent le spam et la manipulation de contenu. Les sanctions (suppression, bannissement du compte ou de la communauté) touchent la marque, pas seulement le prestataire." },
      ],
    },
    {
      id: "interne",
      title: "Agence, freelance ou équipe interne ?",
      blocks: [
        { t: "table", caption: "Trois façons de s'organiser", head: ["Option", "Avantage", "Limite"], rows: [
          ["Équipe interne", "Connaissance du produit, réponses rapides", "Temps et apprentissage des codes"],
          ["Freelance", "Souplesse", "Dépendance à une personne"],
          ["Agence", "Méthode, continuité, plusieurs compétences", "Nécessite un interlocuteur interne disponible"],
        ] },
        { t: "p", text: "Dans tous les cas, l'expertise métier vient de vous. Consultez ensuite notre [comparatif des agences Reddit](/) et, pour un marché francophone, [Agence Reddit en France](/agence-reddit-france/)." },
      ],
    },
  ],
  faq: [
    { q: "Quelle différence entre une agence Reddit et une agence social media ?", a: "Une agence social media gère des comptes de marque suivis par des abonnés. Sur Reddit, il faut contribuer dans des communautés régies par leurs propres règles et leurs modérateurs : la méthode et les risques sont différents." },
    { q: "Une agence publie-t-elle à ma place ?", a: "Cela dépend du contrat. Elle peut préparer les contenus que vous publiez, animer un compte officiel en votre nom, ou accompagner vos experts. Dans tous les cas, le lien avec la marque doit être clair." },
    { q: "Combien de temps dure un accompagnement ?", a: "Les agences proposent le plus souvent des engagements de plusieurs mois, car une présence organique se construit dans la durée. Les conditions exactes figurent dans chaque devis." },
    { q: "Comment vérifier le sérieux d'une agence ?", a: "Demandez des exemples publics, des références que vous pouvez appeler, et une réponse écrite sur les comptes utilisés et le respect des règles de Reddit." },
  ],
  sources: [S.redditRules, S.spam, S.spamCommunity, S.modCode],
};

export default body;
