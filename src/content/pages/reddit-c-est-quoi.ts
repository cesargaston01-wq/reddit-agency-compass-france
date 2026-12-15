import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Reddit est une plateforme de discussion en ligne composée de milliers de communautés thématiques, appelées subreddits, créées et modérées par ses utilisateurs. On y publie, on commente et on vote : les contenus les mieux notés deviennent les plus visibles. Reddit déclare plus de 130 millions d'utilisateurs actifs chaque jour.",
  sections: [
    {
      id: "definition",
      title: "Reddit en une définition",
      blocks: [
        { t: "def", term: "Reddit", text: "Réseau de communautés en ligne où les utilisateurs publient, commentent et votent. Reddit se décrit comme « le cœur d'Internet », un lieu où des millions de personnes discutent de tous les sujets imaginables." },
        { t: "p", text: "Contrairement à un réseau social classique, on ne suit pas d'abord des personnes mais des sujets. Chacun rejoint les communautés qui l'intéressent et compose ainsi son fil d'accueil." },
      ],
    },
    {
      id: "communautes",
      title: "Les communautés, ou subreddits",
      blocks: [
        { t: "def", term: "Subreddit", text: "Communauté consacrée à un sujet précis, créée et modérée par des utilisateurs. Son adresse prend la forme reddit.com/r/nom, d'où l'écriture « r/nom »." },
        { t: "p", text: "Reddit compte plus de 100 000 communautés actives. L'aide de Reddit distingue quatre types : publique, restreinte, privée et réservée aux abonnés Premium. Chaque communauté fixe ses propres règles, en plus des règles communes à toute la plateforme." },
      ],
    },
    {
      id: "votes",
      title: "Votes et karma",
      blocks: [
        { t: "p", text: "Chaque publication et chaque commentaire peut recevoir un vote positif (upvote) ou négatif (downvote). Ces votes influencent ce que les autres voient." },
        { t: "def", term: "Karma", text: "Score affiché sur le profil, reflet des votes reçus sur ses publications et commentaires. Selon l'aide de Reddit, c'est une approximation : votes et karma ne correspondent pas un pour un." },
        { t: "p", text: "Certaines communautés exigent un minimum de karma pour publier, afin de limiter le spam. Reddit conseille de ne pas chercher à accumuler du karma mais de contribuer utilement." },
        { t: "exemple", title: "Deux réponses à la même question", text: "Dans une communauté consacrée au vélo, un membre demande quel antivol choisir. Une première réponse recopie une fiche produit avec un lien ; une seconde explique, par expérience, ce qui distingue deux types d'antivols et dans quels cas chacun suffit. La seconde reçoit des votes positifs et remonte en tête du fil ; la première, perçue comme promotionnelle, descend ou est retirée par la modération. Scénario illustratif." },
      ],
    },
    {
      id: "moderation",
      title: "Qui fixe les règles ?",
      blocks: [
        { t: "table", caption: "Deux niveaux de règles", head: ["Niveau", "Qui", "Quoi"], rows: [
          ["Plateforme", "Les administrateurs, salariés de Reddit", "Les Reddit Rules, valables partout"],
          ["Communauté", "Les modérateurs, utilisateurs bénévoles", "Les règles propres à chaque subreddit"],
        ] },
        { t: "p", text: "Les modérateurs sont eux-mêmes tenus par un code de conduite. Ce fonctionnement explique pourquoi une même publication peut être bienvenue dans une communauté et supprimée dans une autre." },
      ],
    },
    {
      id: "chiffres",
      title: "Reddit en chiffres",
      blocks: [
        { t: "table", caption: "Chiffres publiés par Reddit pour le troisième trimestre 2026", head: ["Indicateur", "Valeur"], rows: [
          ["Utilisateurs actifs quotidiens (moyenne)", "130,3 millions, +12 % sur un an"],
          ["Utilisateurs actifs hebdomadaires (moyenne)", "515,2 millions, +16 % sur un an"],
          ["Chiffre d'affaires du trimestre", "895 millions de dollars, +53 % sur un an"],
          ["Dont revenus publicitaires", "847 millions de dollars"],
          ["Communautés actives", "Plus de 100 000"],
        ] },
        { t: "p", text: "Reddit ne détaille pas ces chiffres par pays dans ce communiqué : nous n'indiquons donc pas d'audience pour la France." },
      ],
    },
    {
      id: "marques",
      title: "Ce que Reddit représente pour une marque",
      blocks: [
        { t: "ul", items: [
          "Un lieu où des acheteurs posent des questions avant de décider.",
          "Une source de discussions visibles dans Google et accessibles aux IA par des accords officiels (voir [Reddit SEO](/reddit-seo/)).",
          "Un espace pour bâtir sa propre communauté (voir [Créer un subreddit](/creation-subreddit/)).",
          "Une régie publicitaire avec un ciblage par communautés (voir [Reddit Ads](/reddit-ads/)).",
        ] },
        { t: "p", text: "La marche à suivre pour une entreprise est décrite dans notre guide [Marketing Reddit](/marketing-reddit/)." },
      ],
    },
  ],
  faq: [
    { q: "Reddit est-il gratuit ?", a: "Oui, l'inscription et l'utilisation sont gratuites. Reddit propose un abonnement Premium facultatif et se finance principalement par la publicité." },
    { q: "Reddit existe-t-il en français ?", a: "Oui. L'interface est disponible en français et il existe des communautés francophones, dont r/france. La majorité des contenus reste en anglais." },
    { q: "Que signifie « r/ » ?", a: "C'est le préfixe des communautés : r/france désigne la communauté accessible à l'adresse reddit.com/r/france. Le préfixe « u/ » désigne un utilisateur." },
    { q: "Qu'est-ce qu'un AMA ?", a: "« Ask Me Anything » : un format de questions-réponses où une personne ou une organisation répond en direct aux questions d'une communauté." },
  ],
  sources: [S2.whatIsReddit, S2.communities, S2.karma, S.redditRules, S.rulesHelp, S.modCode, S.redditQ3],
};

export default body;
