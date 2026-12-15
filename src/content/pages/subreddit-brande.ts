import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Un subreddit brandé est une communauté Reddit créée au nom d'une marque et animée par elle, par exemple r/NomDeLaMarque. Il sert à échanger avec des clients et des curieux : support, retours produit, annonces. Il convient aux marques qui ont déjà une audience et de quoi animer l'espace chaque semaine.",
  sections: [
    {
      id: "definition",
      title: "Qu'est-ce qu'un subreddit brandé ?",
      blocks: [
        { t: "def", term: "Subreddit brandé", text: "Communauté Reddit portant le nom d'une marque, ouvertement gérée par elle ou pour son compte, où la marque est à la fois hôte et sujet des discussions." },
        { t: "p", text: "Il se distingue du [subreddit non brandé](/subreddit-non-brande/), centré sur un thème. Dans un espace de marque, personne ne s'étonne que l'on parle des produits : la transparence est acquise d'emblée." },
      ],
    },
    {
      id: "usages",
      title: "À quoi sert-il ?",
      blocks: [
        { t: "ul", items: [
          "**Support entre utilisateurs :** les membres s'entraident, l'équipe complète.",
          "**Retours produit :** suggestions, bugs, votes sur les priorités.",
          "**Annonces et coulisses :** nouveautés expliquées par celles et ceux qui les conçoivent.",
          "**Questions-réponses :** sessions avec un fondateur ou un expert.",
          "**Mémoire publique :** des réponses durables, consultables et parfois visibles dans la recherche.",
        ] },
      ],
    },
    {
      id: "pour-qui",
      title: "Pour quelles marques ?",
      blocks: [
        { t: "table", caption: "Le subreddit brandé est-il adapté ?", head: ["Situation", "Pertinence"], rows: [
          ["Produit utilisé au quotidien, questions fréquentes", "Forte"],
          ["Communauté d'utilisateurs déjà active ailleurs", "Forte"],
          ["Marque peu connue, sans base de clients", "Faible : commencez par les communautés existantes"],
          ["Achat ponctuel, peu de sujets de discussion", "Faible"],
        ] },
      ],
    },
    {
      id: "lancer",
      title: "Le lancer dans de bonnes conditions",
      blocks: [
        { t: "ol", items: [
          "Vérifiez qu'aucune communauté de fans n'existe déjà à votre nom. Si c'est le cas, prenez contact avec ses modérateurs plutôt que d'ouvrir un doublon.",
          "Annoncez clairement qui gère l'espace, dans la description et la publication d'accueil.",
          "Écrivez des règles qui autorisent la critique argumentée.",
          "Désignez des modérateurs identifiés comme représentants de la marque.",
          "Préparez des contenus de départ, puis invitez vos clients.",
        ] },
        { t: "p", text: "Les étapes techniques sont détaillées dans [Créer un subreddit](/creation-subreddit/)." },
        { t: "exemple", title: "r/Superprof_", text: "Parmi les cas communiqués par Skilfut, partenaire de ce média, figure r/Superprof_, une communauté brandée de plus de 1 000 membres, avec 7 000 impressions par semaine selon l'agence. Ces chiffres sont déclaratifs et n'ont pas été audités par la rédaction." },
      ],
    },
    {
      id: "erreurs",
      title: "Les erreurs à éviter",
      blocks: [
        { t: "ul", items: [
          "Supprimer les critiques : elles réapparaîtront ailleurs, avec le récit de leur suppression.",
          "Ne publier que des annonces : un espace sans conversation se vide.",
          "Laisser les questions sans réponse.",
          "Gonfler le nombre de membres avec des comptes artificiels : c'est du spam selon l'aide de Reddit.",
          "Abandonner l'espace : un subreddit de marque désert est visible de tous.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Une marque a-t-elle le droit de créer son propre subreddit ?", a: "Oui. Rien dans les Reddit Rules ne l'interdit, à condition de respecter les règles de la plateforme et le code de conduite des modérateurs." },
    { q: "Faut-il autoriser les critiques ?", a: "Oui. Une modération qui efface les avis négatifs argumentés détruit la confiance. Supprimez les insultes et le hors-sujet, pas le désaccord." },
    { q: "Subreddit brandé ou non brandé ?", a: "Brandé si votre marque suscite déjà des questions et des échanges ; non brandé si vous voulez réunir une audience autour d'un sujet plus large. Les deux peuvent coexister." },
    { q: "Que faire si un subreddit à notre nom existe déjà ?", a: "Contactez ses modérateurs, proposez votre aide et une présence officielle. Vouloir en prendre le contrôle est rarement bien reçu." },
  ],
  sources: [S.redditRules, S.modCode, S2.communities, S2.createCommunity, S.spam],
};

export default body;
