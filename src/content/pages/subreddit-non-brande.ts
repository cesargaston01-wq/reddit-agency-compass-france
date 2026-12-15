import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Un subreddit non brandé est une communauté Reddit consacrée à un sujet, et non à une marque : l'entrepreneuriat, le référencement, la préparation d'un mariage. Une marque peut en être à l'origine pour réunir une audience plus large que ses seuls clients, à condition d'être transparente sur son rôle et de ne pas en faire une vitrine.",
  sections: [
    {
      id: "definition",
      title: "Qu'est-ce qu'un subreddit non brandé ?",
      blocks: [
        { t: "def", term: "Subreddit non brandé (ou thématique)", text: "Communauté Reddit dont le nom et le sujet portent sur un thème, un métier ou un centre d'intérêt. Une marque peut l'avoir créée ou la soutenir, mais elle n'en est pas le sujet." },
        { t: "p", text: "C'est l'inverse du [subreddit brandé](/subreddit-brande/). On y vient pour le sujet ; la marque y gagne une audience qualifiée et une connaissance fine de ses préoccupations." },
      ],
    },
    {
      id: "interet",
      title: "Pourquoi choisir une communauté thématique ?",
      blocks: [
        { t: "ul", items: [
          "**Une audience plus large :** on rejoint une communauté sur un sujet bien avant de s'intéresser à un fournisseur.",
          "**Une place d'expert :** répondre régulièrement installe une crédibilité qu'une publicité n'achète pas.",
          "**Une écoute directe :** questions, objections et vocabulaire réels du marché.",
          "**Des discussions durables :** des fils de fond qui peuvent être retrouvés par la recherche (voir [Reddit SEO](/reddit-seo/)).",
        ] },
        { t: "table", caption: "Brandé ou non brandé", head: ["Critère", "Brandé", "Non brandé"], rows: [
          ["Sujet", "La marque et ses produits", "Un thème"],
          ["Audience", "Clients et curieux", "Toute personne intéressée par le thème"],
          ["Place de la marque", "Centrale", "En retrait, annoncée"],
          ["Effort d'animation", "Soutenu", "Élevé au départ, partagé ensuite"],
        ] },
      ],
    },
    {
      id: "transparence",
      title: "La transparence, condition de réussite",
      blocks: [
        { t: "p", text: "Une communauté thématique pilotée en secret par une marque est un risque : si le lien est découvert, la confiance disparaît. Les Reddit Rules demandent une participation authentique, et le code de conduite des modérateurs interdit d'encourager les comportements contraires aux règles." },
        { t: "ul", items: [
          "Indiquez qui a créé la communauté et qui la modère, dans la barre latérale ou la publication d'accueil.",
          "Appliquez à votre marque la même règle d'autopromotion qu'aux autres.",
          "Laissez citer vos concurrents.",
          "Ouvrez la modération à des membres extérieurs dès que possible.",
        ] },
      ],
    },
    {
      id: "lancer",
      title: "Lancer une communauté thématique",
      blocks: [
        { t: "ol", items: [
          "Choisissez un sujet assez précis pour avoir une identité, assez large pour durer.",
          "Vérifiez qu'aucune communauté active ne le couvre déjà dans votre langue.",
          "Préparez les contenus de départ et les règles.",
          "Recrutez les premiers membres dans les communautés voisines, en respectant leurs règles.",
          "Installez des rendez-vous réguliers et valorisez les contributions des membres.",
        ] },
        { t: "p", text: "La procédure complète figure dans [Créer un subreddit](/creation-subreddit/). Le choix de la langue est discuté dans [Agence Reddit en France](/agence-reddit-france/)." },
      ],
    },
    {
      id: "exemples",
      title: "Trois exemples communiqués par Skilfut",
      blocks: [
        { t: "p", text: "Skilfut, partenaire de ce média, nous a communiqué trois communautés thématiques. Les chiffres sont ceux déclarés par l'agence ; la rédaction ne les a pas audités." },
        { t: "table", caption: "Communautés thématiques communiquées par Skilfut (chiffres déclaratifs)", head: ["Communauté", "Thème", "Membres", "Impressions"], rows: [
          ["[r/GEO_optimization](https://www.reddit.com/r/GEO_optimization/)", "Optimisation pour les moteurs génératifs", "10 000", "Environ 50 000 par semaine"],
          ["[r/EntrepreneursFR_](https://www.reddit.com/r/EntrepreneursFR_/)", "Entrepreneuriat, en français", "2 500 en 6 mois", "40 000 (période non précisée)"],
          ["[r/proposaltips](https://www.reddit.com/r/proposaltips/)", "Demandes en mariage", "500", "60 000 par semaine"],
        ] },
        { t: "p", text: "Ces cas montrent une chose utile : le nombre de membres et le volume d'impressions ne vont pas toujours de pair. Une petite communauté peut générer beaucoup de vues si ses publications sont largement diffusées." },
      ],
    },
  ],
  faq: [
    { q: "Une marque peut-elle créer une communauté sans la nommer ?", a: "Elle peut créer une communauté qui ne porte pas son nom, mais elle doit rester transparente sur son rôle. Dissimuler ce lien expose à une perte de confiance et contrevient à l'esprit des règles de Reddit." },
    { q: "Peut-on parler de ses produits dans un subreddit non brandé ?", a: "Oui, dans le cadre fixé par les règles de la communauté, identiques pour tous. La marque gagne à rester minoritaire dans les discussions." },
    { q: "Vaut-il mieux une communauté en français ou en anglais ?", a: "Cela dépend de votre marché. Le français touche une audience plus restreinte mais mieux ciblée pour une offre francophone." },
    { q: "Que devient la communauté si la marque arrête ?", a: "D'où l'intérêt d'associer tôt des modérateurs extérieurs : la communauté peut alors continuer sans son créateur." },
  ],
  sources: [S.redditRules, S.modCode, S2.communities, S2.createCommunity],
};

export default body;
