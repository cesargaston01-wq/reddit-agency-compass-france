import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Le GEO (Generative Engine Optimization) vise à rendre une marque présente dans les réponses rédigées par les IA, comme ChatGPT ou les aperçus IA de Google. Reddit compte dans ce travail parce que ses discussions sont accessibles à Google et à OpenAI par des accords officiels. Personne, en revanche, ne peut garantir qu'une IA citera une marque.",
  sections: [
    {
      id: "definition",
      title: "GEO : de quoi parle-t-on ?",
      blocks: [
        { t: "def", term: "GEO (Generative Engine Optimization)", text: "Ensemble des pratiques visant à ce qu'une marque, un produit ou un contenu soit mentionné ou cité dans les réponses générées par des moteurs d'IA. On parle aussi d'AEO (Answer Engine Optimization)." },
        { t: "p", text: "Le GEO prolonge le référencement classique plus qu'il ne le remplace. Google l'écrit dans son guide dédié : les bonnes pratiques de SEO restent pertinentes, car ses fonctionnalités d'IA générative s'appuient sur ses systèmes de classement habituels pour retrouver des pages, puis en tirer une réponse." },
      ],
    },
    {
      id: "pourquoi-reddit",
      title: "Pourquoi Reddit pèse dans les réponses des IA",
      blocks: [
        { t: "ul", items: [
          "**Google** accède à la Data API de Reddit depuis l'accord annoncé le 22 février 2024. Reddit indique que cet accès permet notamment d'entraîner des modèles plus efficacement.",
          "**OpenAI** a annoncé le 16 mai 2024 un partenariat qui lui donne accès à la Data API pour intégrer des contenus Reddit dans ChatGPT.",
          "**Reddit** a lancé sa propre recherche conversationnelle, Reddit Answers, en décembre 2024, fusionnée dans la recherche de Reddit depuis le 26 mai 2026.",
        ] },
        { t: "p", text: "Ces accords établissent un fait : les discussions Reddit font partie des contenus auxquels ces systèmes ont accès. Ils ne disent pas à quelle fréquence elles sont reprises, ni selon quels critères." },
      ],
    },
    {
      id: "mecanisme",
      title: "Comment une IA construit sa réponse",
      blocks: [
        { t: "p", text: "Google décrit deux mécanismes pour ses propres fonctionnalités. La génération augmentée par récupération : le système retrouve des pages pertinentes dans son index, puis rédige une réponse à partir d'elles, avec des liens. Et la démultiplication des requêtes (query fan-out) : le modèle lance plusieurs recherches voisines pour compléter sa réponse." },
        { t: "p", text: "Conséquence pratique : être présent sur une seule requête ne suffit pas. Ce sont des ensembles de questions proches qui comptent, et les sources qui y répondent bien." },
      ],
    },
    {
      id: "agir",
      title: "Ce qu'une marque peut faire",
      blocks: [
        { t: "ol", items: [
          "**Établir un état des lieux.** Posez à plusieurs assistants les questions que se posent vos acheteurs et notez les marques et les sources citées.",
          "**Repérer les discussions Reddit reprises.** Elles indiquent où une contribution a du sens.",
          "**Corriger et compléter.** Apportez, à visage découvert, les informations exactes qui manquent.",
          "**Nourrir des discussions de fond.** Retours d'expérience détaillés, comparaisons honnêtes, réponses d'experts.",
          "**Soigner votre propre site.** Des pages claires, structurées et sourcées restent la première source d'information sur votre marque.",
        ] },
        { t: "exemple", title: "Un outil de gestion de projet", text: "À la question « quel outil de gestion de projet pour une agence de dix personnes ? », un assistant cite trois concurrents et renvoie vers deux fils Reddit. L'éditeur n'y figure pas. Il peut répondre dans ces fils s'ils sont ouverts, en se présentant, avec un cas d'usage précis. Scénario illustratif." },
      ],
    },
    {
      id: "mesure",
      title: "Ce qui est mesurable, et ce qui ne l'est pas",
      blocks: [
        { t: "table", caption: "Mesurer le GEO avec prudence", head: ["Mesurable", "Limite"], rows: [
          ["Présence de la marque sur un panel de questions, à une date donnée", "Les réponses varient d'une session à l'autre"],
          ["Sources citées avec lien", "Tous les assistants n'affichent pas leurs sources"],
          ["Exactitude de la description de la marque", "Évaluation manuelle"],
          ["Trafic venu des assistants", "Partiellement identifiable selon l'outil de mesure"],
        ] },
        { t: "note", title: "Aucune garantie de citation", text: "Les réponses des IA dépendent de modèles et de données que ni les marques ni les agences ne contrôlent. Une prestation de GEO sérieuse s'engage sur une méthode et un suivi, jamais sur une citation." },
      ],
    },
  ],
  faq: [
    { q: "Quelle différence entre SEO et GEO ?", a: "Le SEO vise le classement de pages dans les résultats de recherche ; le GEO vise la présence d'une marque dans des réponses rédigées par une IA. Les deux reposent sur des contenus utiles et fiables. Voir aussi [Reddit SEO](/reddit-seo/)." },
    { q: "Une agence peut-elle garantir que ChatGPT citera ma marque ?", a: "Non. Aucune agence ne contrôle les réponses d'un modèle. Refusez toute promesse de ce type." },
    { q: "Reddit est-il la seule source utilisée par les IA ?", a: "Non. Les assistants s'appuient sur de nombreuses sources : sites d'éditeurs, médias, documentation, forums. Reddit en est une, rendue accessible par des accords officiels." },
    { q: "Le GEO fonctionne-t-il en français ?", a: "Les assistants répondent en français et peuvent s'appuyer sur des sources francophones ou traduites. Le volume de discussions Reddit en français étant plus limité, l'état des lieux initial est indispensable." },
  ],
  sources: [S2.googleAiGuide, S.googleReddit, S.redditGoogle, S.openaiReddit, S.redditOpenai, S2.redditAnswers],
};

export default body;
