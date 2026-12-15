import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Reddit Ads est la régie publicitaire de Reddit. Elle permet de diffuser des publications sponsorisées auprès d'audiences ciblées par communautés, centres d'intérêt, mots-clés ou zones géographiques. On choisit un objectif de campagne, qui détermine l'optimisation et le mode de facturation, puis un budget : la documentation indique un budget quotidien d'au moins 5 dollars.",
  sections: [
    {
      id: "fonctionnement",
      title: "Comment fonctionne Reddit Ads",
      blocks: [
        { t: "p", text: "Une campagne standard s'organise en trois niveaux, selon la documentation de Reddit Ads." },
        { t: "table", caption: "Structure d'une campagne Reddit Ads", head: ["Niveau", "Ce qu'on y règle"], rows: [
          ["Campagne", "L'objectif et, en option, un plafond de dépense"],
          ["Groupe d'annonces", "Le ciblage, le calendrier, l'enchère"],
          ["Annonce", "Le texte, l'image ou la vidéo, la page de destination"],
        ] },
        { t: "p", text: "Avant de commencer, il faut un compte Reddit Ads avec un moyen de paiement, des créations adaptées au mobile et, pour les objectifs de ventes ou de leads, le Reddit Pixel ou l'API de conversions installés sur le site." },
      ],
    },
    {
      id: "objectifs",
      title: "Objectifs de campagne et facturation",
      blocks: [
        { t: "p", text: "L'objectif choisi définit ce que Reddit optimise et ce que vous payez." },
        { t: "table", caption: "Objectifs de campagne d'après la documentation Reddit Ads", head: ["Objectif", "But", "Facturation"], rows: [
          ["Notoriété et considération", "Faire connaître une marque, obtenir des vues de vidéo", "Au CPM (mille impressions) ou au CPV (vue)"],
          ["Trafic", "Amener des visiteurs sur un site ou une publication", "Au CPC (clic) ou au CPM selon le réglage"],
          ["Ventes", "Obtenir des achats ou d'autres actions sur le site", "oCPM (CPM optimisé) ou CPC selon la stratégie d'enchère"],
          ["Génération de leads", "Recueillir des contacts", "Selon la stratégie d'enchère"],
          ["Promotion d'application", "Obtenir des installations", "Selon l'objectif d'optimisation"],
        ] },
        { t: "note", title: "Changement annoncé", text: "La documentation indique qu'à compter du 10 février 2027, la stratégie d'enchère « cost cap » ne sera plus disponible pour les objectifs de ventes et de génération de leads." },
      ],
    },
    {
      id: "formats",
      title: "Les formats d'annonces",
      blocks: [
        { t: "ul", items: [
          "**Image :** un visuel, un titre, un bouton d'action.",
          "**Vidéo :** seul format disponible pour les objectifs de vues de vidéo.",
          "**Carrousel :** plusieurs visuels à faire défiler.",
          "**Format libre (free-form) :** une publication riche mêlant texte et médias, proche d'une publication classique.",
        ] },
        { t: "p", text: "Les annonces apparaissent comme des publications sponsorisées dans les fils et les conversations. Un ton proche de celui des communautés visées est généralement mieux accepté qu'un visuel publicitaire classique." },
      ],
    },
    {
      id: "ciblage",
      title: "Le ciblage",
      blocks: [
        { t: "p", text: "La particularité de Reddit est le ciblage par communautés : vous choisissez les subreddits dont les membres verront vos annonces. La documentation mentionne aussi le ciblage par zones géographiques et par audiences." },
        { t: "exemple", title: "Un logiciel de comptabilité pour indépendants", text: "Plutôt qu'un ciblage large « entrepreneurs », la campagne vise quelques communautés de freelances et de créateurs d'entreprise, avec un message reprenant une question réellement posée dans ces communautés. Scénario illustratif." },
        { t: "p", text: "L'estimation d'audience affichée par l'outil est une portée potentielle, pas un nombre d'utilisateurs actifs : la documentation le précise." },
      ],
    },
    {
      id: "budget",
      title: "Budget et enchères",
      blocks: [
        { t: "ul", items: [
          "**Budget quotidien minimum :** 5 dollars, selon le guide de démarrage de Reddit Ads.",
          "**Dépassement possible :** la dépense réelle d'un jour peut dépasser le budget quotidien de 20 % au plus.",
          "**Plafond de campagne :** montant maximal sur toute la durée, facultatif et jamais dépassé.",
          "**Budget quotidien ou à vie :** au choix.",
          "**Optimisation du budget de campagne (CBO) :** Reddit répartit le budget entre les groupes d'annonces selon leurs performances.",
          "**Campagnes Max (bêta) :** un type de campagne automatisé qui ajuste enchères et créations.",
        ] },
        { t: "note", title: "Pas de coût moyen fiable", text: "Reddit ne publie pas de coût par clic ou par mille « moyen ». Les coûts dépendent du ciblage, de la concurrence, du pays et de la qualité des annonces. Nous n'en indiquons donc pas." },
      ],
    },
    {
      id: "mesure",
      title: "Mesurer les résultats",
      blocks: [
        { t: "ol", items: [
          "Installez le Reddit Pixel ou l'API de conversions avant le lancement.",
          "Définissez les événements suivis : visite, inscription, lead, achat.",
          "Ajoutez des paramètres de suivi à vos liens pour retrouver le trafic dans votre outil de mesure.",
          "Comparez la qualité des leads, pas seulement leur coût.",
          "Testez une variable à la fois : communauté, message ou visuel.",
        ] },
        { t: "p", text: "Pour savoir quand confier ce travail à un prestataire, lisez [Agence Reddit Ads](/agence-reddit-ads/). La publicité fonctionne mieux adossée à une présence organique : voir [Marketing Reddit](/marketing-reddit/)." },
      ],
    },
  ],
  faq: [
    { q: "Quel est le budget minimum sur Reddit Ads ?", a: "Le guide de démarrage de Reddit Ads indique un budget quotidien d'au moins 5 dollars. La dépense réelle d'une journée peut dépasser ce budget de 20 % au plus." },
    { q: "Reddit Ads est-il disponible en France ?", a: "La régie propose un ciblage géographique. Vérifiez dans votre compte publicitaire la disponibilité des pays et des options pour votre secteur, certaines catégories étant soumises à des restrictions." },
    { q: "Peut-on cibler un subreddit précis ?", a: "Oui. Le ciblage par communautés est l'une des options des campagnes standard, sous réserve des règles publicitaires de Reddit." },
    { q: "Faut-il une présence organique avant de faire de la publicité ?", a: "Ce n'est pas obligatoire. Un profil de marque actif et quelques contributions utiles rendent toutefois les annonces plus crédibles." },
  ],
  sources: [S.adsObjectives, S.adsBudgets, S.adsGetStarted, S.adsStandard, S.adsMax],
};

export default body;
