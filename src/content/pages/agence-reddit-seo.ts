import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Une agence Reddit SEO aide une marque à être visible dans Google, et de plus en plus dans les réponses des IA, grâce aux discussions Reddit. Elle repère les fils qui ressortent sur vos requêtes, y contribue de façon transparente et suit l'évolution des mentions. Elle ne peut garantir ni un classement, ni une citation.",
  sections: [
    {
      id: "role",
      title: "À quoi sert une agence Reddit SEO ?",
      blocks: [
        { t: "p", text: "Le principe du Reddit SEO est expliqué dans notre guide [Reddit SEO](/reddit-seo/). Une agence spécialisée en assure l'exécution : un travail de veille, de rédaction et de suivi, régulier et minutieux, que peu d'équipes internes ont le temps de mener." },
        { t: "p", text: "Elle se situe à la croisée de deux métiers : le référencement, pour choisir les requêtes et mesurer, et la gestion de communauté, pour contribuer sans se faire rejeter." },
      ],
    },
    {
      id: "methode",
      title: "Comment elle travaille",
      blocks: [
        { t: "ol", items: [
          "**Cartographie.** Relevé des requêtes sur lesquelles des discussions Reddit apparaissent, et de ce qu'elles disent de vous.",
          "**Priorisation.** Choix des fils à traiter selon leur visibilité et leur état (ouvert, archivé, verrouillé).",
          "**Contribution.** Réponses rédigées avec vos experts, publiées depuis des comptes identifiés.",
          "**Création de discussions.** Lancement de fils de fond dans les communautés adaptées, ou dans la vôtre.",
          "**Suivi.** Relevés réguliers des positions, des mentions et du trafic référent.",
        ] },
        { t: "exemple", title: "Un éditeur de logiciel de facturation", text: "Sur la requête « logiciel de facturation auto-entrepreneur avis », trois fils Reddit ressortent dans Google. Le premier est archivé : plus personne ne peut y répondre, l'agence le note sans y toucher. Le deuxième contient une question restée sans réponse sur l'export comptable : un expert de l'éditeur y répond depuis un compte identifié. Le troisième compare des concurrents sans citer la marque : l'agence propose d'ouvrir un fil de fond dans une communauté adaptée plutôt que de s'y inviter. Scénario illustratif." },
      ],
    },
    {
      id: "livrables",
      title: "Les livrables à demander",
      blocks: [
        { t: "table", caption: "Livrables d'une prestation Reddit SEO", head: ["Livrable", "Fréquence"], rows: [
          ["Liste des requêtes suivies et des fils Reddit associés", "Au démarrage, puis mise à jour mensuelle"],
          ["Relevé des contributions publiées, avec liens", "Mensuelle"],
          ["État des mentions de la marque et de leur exactitude", "Mensuelle"],
          ["Trafic référent depuis Reddit", "Mensuelle"],
          ["Recommandations pour votre site", "Trimestrielle"],
        ] },
      ],
    },
    {
      id: "geo",
      title: "Le volet GEO",
      blocks: [
        { t: "p", text: "La plupart des agences Reddit SEO proposent aussi un suivi de la présence dans les réponses des IA. C'est cohérent : Google indique que ses fonctionnalités d'IA générative s'appuient sur ses systèmes de recherche habituels. La méthode et ses limites sont décrites dans [Reddit et GEO](/reddit-geo/) et [Reddit et ChatGPT](/reddit-chatgpt/)." },
      ],
    },
    {
      id: "limites",
      title: "Les promesses à refuser",
      blocks: [
        { t: "ul", items: [
          "« Nous plaçons votre fil en première page de Google. »",
          "« Votre marque sera citée par ChatGPT. »",
          "« Nous publions depuis des dizaines de comptes anciens. »",
          "« Nous obtenons des liens depuis Reddit. »",
        ] },
        { t: "note", title: "Pourquoi", text: "Le classement dépend de Google, les réponses des IA de leurs modèles, et la manipulation par des comptes multiples est interdite par les règles de Reddit. Une agence sérieuse s'engage sur des moyens et un suivi." },
      ],
    },
    {
      id: "choisir",
      title: "Comment la choisir",
      blocks: [
        { t: "ul", items: [
          "Elle montre des fils publics auxquels elle a contribué.",
          "Elle explique sa méthode de relevé et ses limites.",
          "Elle travaille avec vos experts plutôt que d'écrire seule.",
          "Elle relie son travail à votre référencement d'ensemble.",
        ] },
        { t: "p", text: "Les critères communs à toutes les prestations figurent dans [Agence marketing Reddit](/agence-marketing-reddit/). Pour comparer les acteurs, voir notre [Top 6 des agences Reddit](/)." },
      ],
    },
  ],
  faq: [
    { q: "Une agence SEO classique peut-elle faire du Reddit SEO ?", a: "Elle maîtrise la partie recherche, rarement la partie communauté. Vérifiez qu'elle a déjà contribué sur Reddit pour des clients, exemples à l'appui." },
    { q: "En combien de temps voit-on des effets ?", a: "Il n'y a pas de délai garanti. Une contribution peut être visible immédiatement dans un fil déjà bien classé ; créer des discussions durables prend plusieurs mois." },
    { q: "Le Reddit SEO remplace-t-il le SEO de mon site ?", a: "Non. C'est un complément : votre site reste la source principale d'information sur votre marque." },
    { q: "Que se passe-t-il si une contribution est supprimée ?", a: "Cela arrive. Une bonne agence lit les règles avant de publier, échange avec les modérateurs si nécessaire et n'insiste pas." },
  ],
  sources: [S.googleReddit, S2.googleAiGuide, S.redditRules, S.spam],
};

export default body;
