import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Depuis le 16 mai 2024, OpenAI et Reddit sont liés par un partenariat officiel : OpenAI accède à la Data API de Reddit pour intégrer des contenus de la plateforme dans ChatGPT, et devient annonceur sur Reddit. Pour une marque, cela signifie que ce qui se dit d'elle sur Reddit peut nourrir les réponses de ChatGPT, sans qu'il soit possible de le contrôler.",
  sections: [
    {
      id: "accord",
      title: "Ce que prévoit le partenariat",
      blocks: [
        { t: "p", text: "L'annonce, publiée le même jour par Reddit et par OpenAI, comporte trois volets." },
        { t: "ol", items: [
          "OpenAI intègre des contenus Reddit dans ChatGPT et dans de nouveaux produits, en accédant à la Data API de Reddit, qui fournit des contenus structurés et en temps réel.",
          "Reddit s'appuie sur les modèles d'OpenAI pour proposer de nouvelles fonctionnalités d'IA à ses utilisateurs et à ses modérateurs.",
          "OpenAI devient partenaire publicitaire de Reddit.",
        ] },
        { t: "p", text: "L'objectif affiché est d'aider les utilisateurs de ChatGPT à découvrir des communautés Reddit et à y participer, en particulier sur des sujets récents." },
      ],
    },
    {
      id: "non-dit",
      title: "Ce que l'annonce ne dit pas",
      blocks: [
        { t: "ul", items: [
          "Le montant de l'accord n'est pas mentionné.",
          "L'annonce ne précise pas quelles discussions sont utilisées, ni comment elles sont sélectionnées.",
          "Elle ne donne aucun moyen à une marque d'influencer ou de vérifier ce que ChatGPT retient.",
        ] },
        { t: "note", title: "À ne pas confondre", text: "Cet accord est distinct de celui conclu entre Reddit et Google en février 2024. Les deux portent sur l'accès à la Data API, mais avec des partenaires et des usages différents." },
      ],
    },
    {
      id: "consequences",
      title: "Trois conséquences pour une marque",
      blocks: [
        { t: "h3", text: "1. Votre réputation sur Reddit dépasse Reddit" },
        { t: "p", text: "Une critique détaillée ou une recommandation répétée dans une communauté peut être reprise ailleurs. Savoir ce qui se dit de vous devient un sujet de marque, pas seulement de réseaux sociaux." },
        { t: "h3", text: "2. L'exactitude compte plus que la promotion" },
        { t: "p", text: "Une information fausse laissée sans réponse (un prix périmé, une fonctionnalité supprimée) risque d'être répétée. La corriger, depuis un compte identifié, est l'action la plus utile." },
        { t: "h3", text: "3. Les raccourcis sont risqués" },
        { t: "p", text: "Publier de faux avis ou multiplier les comptes pour « nourrir l'IA » enfreint les règles de Reddit sur le spam et la manipulation. Le risque est double : bannissement et discussions hostiles, elles aussi visibles." },
      ],
    },
    {
      id: "verifier",
      title: "Vérifier ce que ChatGPT dit de vous",
      blocks: [
        { t: "ol", items: [
          "Préparez dix à vingt questions qu'un acheteur poserait, sans citer votre marque.",
          "Posez-les dans une conversation vierge et notez les marques citées et les sources affichées.",
          "Posez ensuite des questions directes sur votre marque et relevez les erreurs.",
          "Répétez l'exercice à intervalles réguliers : les réponses changent.",
        ] },
        { t: "exemple", title: "Une néobanque", text: "À la question « quelle banque en ligne pour un indépendant ? », l'assistant renvoie vers une discussion Reddit où la marque est décrite avec d'anciens frais. L'équipe publie une mise au point datée dans le fil, depuis son compte officiel. Scénario illustratif." },
        { t: "p", text: "La méthode complète, étendue aux autres moteurs génératifs, figure dans [Reddit et GEO](/reddit-geo/). Pour le versant Google, voir [Reddit SEO](/reddit-seo/)." },
      ],
    },
  ],
  faq: [
    { q: "ChatGPT cite-t-il toujours Reddit ?", a: "Non. ChatGPT s'appuie sur des sources variées et n'affiche pas systématiquement ses sources. Le partenariat lui donne accès aux contenus Reddit ; il ne fixe pas leur fréquence d'apparition." },
    { q: "Puis-je empêcher ChatGPT d'utiliser ce qui est dit de ma marque sur Reddit ?", a: "Non. Ces discussions appartiennent à leurs auteurs et sont régies par les conditions de Reddit. Vous pouvez en revanche y répondre et corriger les erreurs." },
    { q: "Faut-il poster sur Reddit pour apparaître dans ChatGPT ?", a: "Poster ne garantit rien. Une présence utile et transparente augmente les chances que des informations exactes sur votre marque existent, ce qui est déjà un objectif en soi." },
    { q: "Reddit propose-t-il sa propre recherche par IA ?", a: "Oui. Reddit Answers, lancé en décembre 2024, a été fusionné dans la recherche de Reddit le 26 mai 2026 et prend en charge le français depuis octobre 2025." },
  ],
  sources: [S.redditOpenai, S.openaiReddit, S.redditGoogle, S2.redditAnswers, S.spam, S.redditRules],
};

export default body;
