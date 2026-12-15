import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Une agence de création de subreddit prend en charge la naissance d'une communauté Reddit pour une marque : choix du positionnement et du nom, règles, identité visuelle, contenus de départ, modération, recrutement des premiers membres et animation. L'essentiel n'est pas la création, qui prend quelques minutes, mais les mois d'animation qui suivent.",
  sections: [
    {
      id: "role",
      title: "Pourquoi passer par une agence ?",
      blocks: [
        { t: "p", text: "Créer une communauté est techniquement simple : la procédure est décrite dans [Créer un subreddit](/creation-subreddit/). Ce qui est difficile, c'est d'éviter l'espace vide. Une agence apporte une méthode de lancement, des rédacteurs et des modérateurs disponibles dans la durée." },
      ],
    },
    {
      id: "prestations",
      title: "Ce que couvre la prestation",
      blocks: [
        { t: "table", caption: "Phases d'une prestation de création de subreddit", head: ["Phase", "Contenu"], rows: [
          ["Cadrage", "Objectif, audience, choix entre communauté brandée et thématique, vérification des communautés existantes"],
          ["Conception", "Nom (définitif), description, règles, étiquettes, identité visuelle"],
          ["Préparation", "Publication d'accueil, contenus de départ, calendrier éditorial"],
          ["Lancement", "Recrutement des premiers membres, éventuellement appuyé par Reddit Ads"],
          ["Animation", "Publications, réponses, rendez-vous récurrents"],
          ["Modération", "Application des règles, traitement des signalements, escalade"],
          ["Pilotage", "Statistiques de la communauté et enseignements"],
        ] },
        { t: "p", text: "Le choix entre les deux modèles est expliqué dans [Subreddit brandé](/subreddit-brande/) et [Subreddit non brandé](/subreddit-non-brande/)." },
      ],
    },
    {
      id: "propriete",
      title: "La propriété de la communauté",
      blocks: [
        { t: "p", text: "C'est le point le plus important du contrat. Sur Reddit, celui qui crée la communauté en est le premier modérateur, et l'ordre des modérateurs détermine qui peut retirer qui." },
        { t: "ul", items: [
          "La communauté doit être créée depuis un compte appartenant à votre entreprise, ou vous être transférée au plus haut rang de modération.",
          "Les accès de l'agence doivent pouvoir être retirés à tout moment.",
          "Les contenus préparés (règles, guides) doivent vous être cédés.",
          "Une clause de réversibilité doit prévoir la passation en fin de contrat.",
        ] },
        { t: "exemple", title: "Une enseigne de jardinage", text: "L'enseigne crée elle-même le compte qui ouvre le subreddit, puis ajoute l'agence comme modératrice. Le contrat prévoit que les règles, le wiki et les visuels appartiennent à l'enseigne. À la fin de la mission, il suffit de retirer les droits de modération de l'agence : la communauté continue sans interruption. Scénario illustratif." },
      ],
    },
    {
      id: "choisir",
      title: "Les critères de choix",
      blocks: [
        { t: "ul", items: [
          "Des communautés déjà lancées, que vous pouvez visiter.",
          "Une explication claire de la manière dont les premiers membres sont recrutés, sans comptes artificiels.",
          "Des modérateurs identifiés, avec des horaires définis.",
          "Une position écrite sur la transparence vis-à-vis des membres.",
          "Des indicateurs réalistes : part de publications venant des membres, pas seulement nombre d'abonnés.",
        ] },
        { t: "note", title: "À refuser", text: "Tout recours à des comptes multiples pour gonfler le nombre d'abonnés : l'aide de Reddit le cite parmi les exemples de spam." },
      ],
    },
    {
      id: "exemples",
      title: "Exemples de communautés communiquées par Skilfut",
      blocks: [
        { t: "p", text: "Skilfut nous a communiqué quatre communautés. Les chiffres sont déclarés par l'agence et n'ont pas été audités par la rédaction." },
        { t: "table", caption: "Communautés communiquées par Skilfut (chiffres déclaratifs)", head: ["Communauté", "Type", "Membres", "Impressions"], rows: [
          ["[r/GEO_optimization](https://www.reddit.com/r/GEO_optimization/)", "Thématique", "10 000", "Environ 50 000 par semaine"],
          ["[r/EntrepreneursFR_](https://www.reddit.com/r/EntrepreneursFR_/)", "Thématique", "2 500 en 6 mois", "40 000 (période non précisée)"],
          ["[r/proposaltips](https://www.reddit.com/r/proposaltips/)", "Thématique, secteur du mariage", "500", "60 000 par semaine"],
          ["[r/Superprof_](https://www.reddit.com/r/Superprof_/)", "Brandée", "Plus de 1 000", "7 000 par semaine"],
        ] },
        { t: "p", text: "D'autres agences de notre [comparatif](/) proposent la création ou la gestion de subreddits, notamment Netcord et Redd Agency en français." },
      ],
    },
  ],
  faq: [
    { q: "Combien de temps faut-il pour lancer un subreddit avec une agence ?", a: "La création elle-même est immédiate. La préparation des règles et des contenus de départ demande généralement quelques semaines ; chaque agence annonce son propre calendrier." },
    { q: "L'agence peut-elle rester modératrice ?", a: "Oui, si vous le souhaitez, à condition que votre entreprise conserve le rang de modération le plus élevé." },
    { q: "Peut-on garantir un nombre de membres ?", a: "Non. La croissance dépend du sujet et de la qualité de l'animation. Les chiffres cités par les agences décrivent des cas passés, pas un engagement." },
    { q: "Que se passe-t-il à la fin du contrat ?", a: "La communauté doit vous rester, avec ses contenus et ses accès. Prévoyez une période de passation vers votre équipe ou un autre prestataire." },
  ],
  sources: [S2.createCommunity, S.modCode, S.spam, S.netcordSubreddit, S.reddAgency, S.skilfut],
};

export default body;
