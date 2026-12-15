import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Le Reddit SEO consiste à utiliser Reddit pour améliorer la visibilité d'une marque dans les moteurs de recherche. Des discussions Reddit apparaissent dans les résultats de Google ; y être présent de façon utile permet d'être vu sur des requêtes où votre propre site ne l'est pas. On n'optimise pas Reddit comme un site : on contribue à des conversations que Google choisit ou non d'afficher.",
  sections: [
    {
      id: "pourquoi",
      title: "Pourquoi Reddit apparaît dans Google",
      blocks: [
        { t: "p", text: "Le 22 février 2024, Google et Reddit ont annoncé un partenariat élargi. Google y explique que les internautes utilisent de plus en plus son moteur pour trouver des contenus utiles sur Reddit, comme des recommandations de produits ou des conseils de voyage, et qu'il accède désormais à la Data API de Reddit pour obtenir des informations plus fraîches et mieux structurées." },
        { t: "p", text: "Google précise aussi que cet accord ne change pas son utilisation des contenus publics explorables pour l'indexation. Autrement dit : le partenariat facilite l'accès aux données, il ne garantit le classement d'aucune discussion." },
        { t: "note", title: "Ce que nous ne savons pas", text: "Ni Google ni Reddit ne publient la part des résultats occupée par Reddit, ni de critères propres aux discussions. Les chiffres qui circulent sur ce sujet proviennent d'outils tiers et varient selon les pays et les requêtes." },
      ],
    },
    {
      id: "deux-approches",
      title: "Deux façons de faire du SEO avec Reddit",
      blocks: [
        { t: "table", caption: "Deux approches complémentaires", head: ["Approche", "Principe", "Ce que vous maîtrisez"], rows: [
          ["Être présent dans les discussions visibles", "Contribuer aux fils qui ressortent déjà sur vos requêtes", "La qualité de votre réponse, pas le classement du fil"],
          ["Créer des discussions durables", "Lancer ou animer des fils et une communauté sur votre thématique", "Le sujet et l'animation, pas l'indexation"],
        ] },
        { t: "p", text: "La première approche est la plus rapide à tester. La seconde demande une communauté active : voir [Créer un subreddit](/creation-subreddit/)." },
      ],
    },
    {
      id: "reperer",
      title: "Repérer les discussions qui comptent",
      blocks: [
        { t: "ol", items: [
          "Listez vos requêtes importantes : comparatifs, « avis », « alternative à », questions pratiques.",
          "Recherchez-les dans Google, dans la langue et le pays visés, et notez les résultats provenant de reddit.com.",
          "Ajoutez la recherche « site:reddit.com » suivie du sujet pour trouver d'autres fils.",
          "Pour chaque fil, relevez la communauté, la date, l'état (ouvert ou archivé) et ce qui est dit de votre marque et de vos concurrents.",
          "Classez les fils par enjeu : forte visibilité, information erronée, question restée sans bonne réponse.",
        ] },
        { t: "exemple", title: "Une marque de matelas", text: "Sur la requête « meilleur matelas mal de dos avis », deux fils Reddit ressortent. L'un cite la marque avec une information dépassée sur la période d'essai. La priorité n'est pas de se promouvoir, mais de corriger l'information depuis un compte identifié. Scénario illustratif." },
      ],
    },
    {
      id: "contribuer",
      title: "Contribuer sans enfreindre les règles",
      blocks: [
        { t: "ul", items: [
          "Annoncez votre lien avec la marque dès la première phrase.",
          "Répondez à la question posée, avec des éléments vérifiables.",
          "Ne placez un lien que s'il apporte une information absente du fil, et si la communauté l'autorise.",
          "N'utilisez jamais plusieurs comptes pour appuyer votre réponse : la manipulation de votes est interdite par les Reddit Rules.",
          "Acceptez qu'une réponse honnête ne mette pas toujours votre produit en tête.",
        ] },
        { t: "p", text: "Les mêmes discussions alimentent de plus en plus les réponses des assistants IA. Ce prolongement est traité dans [Reddit et GEO](/reddit-geo/) et [Reddit et ChatGPT](/reddit-chatgpt/)." },
      ],
    },
    {
      id: "limites",
      title: "Les limites du Reddit SEO",
      blocks: [
        { t: "ul", items: [
          "**Aucun contrôle sur le classement.** Google décide des fils affichés et peut en changer.",
          "**Aucun contrôle sur le fil.** Les modérateurs peuvent supprimer une réponse ; la communauté peut la faire descendre.",
          "**Les liens ne sont pas l'objectif.** Publier pour obtenir des liens relève du spam et expose à un bannissement.",
          "**Un complément, pas un substitut.** Votre site reste la base : Google indique que les bonnes pratiques de SEO restent valables pour ses fonctionnalités d'IA générative.",
        ] },
      ],
    },
    {
      id: "mesure",
      title: "Mesurer les effets",
      blocks: [
        { t: "ul", items: [
          "Nombre de requêtes suivies sur lesquelles un fil Reddit mentionnant votre marque est visible.",
          "Ton et exactitude de ces mentions.",
          "Trafic référent venu de reddit.com.",
          "Évolution des recherches portant sur le nom de votre marque.",
        ] },
        { t: "p", text: "Faites ces relevés à dates fixes, toujours dans les mêmes conditions. Pour déléguer ce travail, lisez [Agence Reddit SEO](/agence-reddit-seo/)." },
      ],
    },
  ],
  faq: [
    { q: "Les liens publiés sur Reddit améliorent-ils le référencement de mon site ?", a: "Ce n'est pas un objectif fiable. La valeur du Reddit SEO tient à la visibilité des discussions elles-mêmes et à ce qu'elles disent de votre marque, pas aux liens. Publier pour obtenir des liens est assimilé à du spam." },
    { q: "Peut-on faire remonter un fil Reddit dans Google ?", a: "Non, pas directement. Vous pouvez contribuer à une discussion utile et bien tenue ; c'est Google qui décide de l'afficher." },
    { q: "Faut-il créer son propre subreddit pour le SEO ?", a: "Pas nécessairement. Commencez par les discussions existantes. Un subreddit se justifie si vous pouvez l'animer durablement." },
    { q: "Le Reddit SEO fonctionne-t-il en français ?", a: "Des discussions francophones apparaissent dans Google, mais leur volume est plus faible qu'en anglais. Vérifiez requête par requête avant d'investir." },
  ],
  sources: [S.googleReddit, S.redditGoogle, S2.googleAiGuide, S.redditRules, S.spam],
};

export default body;
