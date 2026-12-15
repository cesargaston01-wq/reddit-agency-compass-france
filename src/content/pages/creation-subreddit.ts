import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Créer un subreddit prend quelques minutes : depuis un compte Reddit, on choisit un nom de 3 à 21 caractères (définitif), une description, jusqu'à trois thèmes et un type de communauté. Le vrai travail commence ensuite : écrire des règles, préparer des contenus de départ, modérer et recruter les premiers membres.",
  sections: [
    {
      id: "avant",
      title: "Avant de créer : trois vérifications",
      blocks: [
        { t: "ol", items: [
          "**Une communauté existe-t-elle déjà ?** Si un subreddit actif couvre votre sujet, y participer est souvent plus efficace que d'en ouvrir un second.",
          "**Avez-vous de quoi l'animer ?** Il faut du contenu chaque semaine et une modération régulière, pendant des mois.",
          "**Quel type de communauté ?** Au nom de votre marque ([subreddit brandé](/subreddit-brande/)) ou autour d'un sujet ([subreddit non brandé](/subreddit-non-brande/)).",
        ] },
      ],
    },
    {
      id: "etapes",
      title: "Les étapes de création",
      blocks: [
        { t: "p", text: "La procédure décrite par l'aide de Reddit (version du 5 octobre 2026) est la suivante." },
        { t: "ol", items: [
          "Cliquez sur « Create Community » dans la barre latérale gauche (ou « Start a Community » dans le menu de l'application).",
          "Choisissez un **nom** : entre 3 et 21 caractères. Il forme l'adresse reddit.com/r/Nom et ne peut plus être modifié, majuscules comprises.",
          "Rédigez une **description**.",
          "Ajoutez une icône et une bannière (facultatif).",
          "Sélectionnez jusqu'à **trois thèmes**, qui aident Reddit à présenter la communauté aux bonnes audiences.",
          "Choisissez le **type** : publique, restreinte ou privée.",
          "Indiquez si la communauté est réservée aux adultes (18+), puis validez.",
        ] },
        { t: "table", caption: "Types de communautés", head: ["Type", "Qui peut voir", "Qui peut publier"], rows: [
          ["Publique", "Tout le monde", "Tout le monde"],
          ["Restreinte", "Tout le monde", "Les membres approuvés"],
          ["Privée", "Les membres approuvés", "Les membres approuvés"],
        ] },
        { t: "note", title: "Âge du compte et karma", text: "Les pages d'aide de Reddit consultées ne publient pas de seuil d'ancienneté ou de karma pour créer une communauté. Les seuils souvent cités en ligne ne figurent pas dans ces pages : ne les tenez pas pour officiels." },
      ],
    },
    {
      id: "regles",
      title: "Écrire des règles et organiser la modération",
      blocks: [
        { t: "p", text: "Tous les éléments d'une communauté doivent respecter les Reddit Rules. Le code de conduite des modérateurs demande en premier lieu de créer, faciliter et maintenir une communauté stable, avec des règles et des attentes claires." },
        { t: "ul", items: [
          "Cinq à huit règles courtes, formulées positivement quand c'est possible.",
          "Une règle sur l'autopromotion, explicite.",
          "Au moins deux modérateurs, pour ne pas dépendre d'une seule personne.",
          "Des réglages de sécurité activés dès le départ (filtres anti-spam, contrôle des nouveaux comptes).",
          "Une procédure pour les sujets sensibles : qui décide, en combien de temps.",
        ] },
      ],
    },
    {
      id: "lancement",
      title: "Préparer le lancement",
      blocks: [
        { t: "p", text: "Un visiteur qui arrive sur une page vide repart. Préparez le contenu avant d'inviter qui que ce soit." },
        { t: "ul", items: [
          "Une publication d'accueil épinglée : à quoi sert la communauté, ce qu'on y trouve, qui la modère.",
          "Une dizaine de publications de fond : questions ouvertes, ressources, retours d'expérience.",
          "Un ou deux rendez-vous récurrents (fil hebdomadaire de questions, par exemple).",
          "Des étiquettes (flairs) pour classer les publications.",
        ] },
        { t: "exemple", title: "Une communauté sur la rénovation énergétique", text: "Avant l'ouverture : un guide des aides épinglé, huit publications sur des cas concrets, un fil « Votre projet du mois ». Les premiers membres trouvent tout de suite de quoi lire et répondre. Scénario illustratif." },
      ],
    },
    {
      id: "membres",
      title: "Recruter les premiers membres",
      blocks: [
        { t: "ul", items: [
          "Vos canaux existants : newsletter, site, clients, collègues.",
          "La participation sincère dans des communautés voisines, en respectant leurs règles sur la promotion.",
          "Reddit Ads, en ciblant des communautés proches (voir [Reddit Ads](/reddit-ads/)).",
        ] },
        { t: "note", title: "Ce qui est interdit", text: "Utiliser plusieurs comptes pour gonfler artificiellement le nombre d'abonnés d'un subreddit figure parmi les exemples de spam cités par l'aide de Reddit." },
      ],
    },
    {
      id: "suite",
      title: "Faire vivre la communauté",
      blocks: [
        { t: "p", text: "Suivez les membres, les visiteurs et les contributions, mais surtout la part de publications venant de membres plutôt que de l'équipe : c'est le signe qu'une communauté prend. Si le temps vous manque, une [agence de création de subreddit](/agence-creation-subreddit/) peut prendre en charge le cadrage et l'animation. La communauté s'inscrit ensuite dans votre [marketing Reddit](/marketing-reddit/) d'ensemble." },
      ],
    },
  ],
  faq: [
    { q: "Créer un subreddit est-il gratuit ?", a: "Oui. La création et l'animation d'une communauté sont gratuites. Les coûts sont ceux du temps passé, ou d'un prestataire." },
    { q: "Peut-on changer le nom d'un subreddit ?", a: "Non. Selon l'aide de Reddit, le nom ne peut pas être modifié après la création, y compris sa casse. Choisissez-le avec soin." },
    { q: "Combien de modérateurs faut-il ?", a: "Reddit n'impose pas de nombre. En pratique, au moins deux personnes évitent qu'une absence laisse la communauté sans modération." },
    { q: "Combien de temps pour atteindre mille membres ?", a: "Il n'existe pas de délai type : tout dépend du sujet, du contenu et du recrutement. Les chiffres communiqués par des agences décrivent des cas précis, pas une norme." },
  ],
  sources: [S2.createCommunity, S2.createCommunityFaq, S2.communities, S.redditRules, S.modCode, S.spam, S.spamCommunity],
};

export default body;
