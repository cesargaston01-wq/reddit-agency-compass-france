import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Le marketing Reddit regroupe les actions qu'une marque mène sur Reddit pour se faire connaître et gagner la confiance d'audiences réunies par centres d'intérêt : contribuer aux discussions, animer une communauté, travailler sa visibilité dans Google et dans les réponses des IA, et acheter de la publicité. Il repose sur une règle simple : être utile avant d'être promotionnel.",
  sections: [
    {
      id: "definition",
      title: "Qu'est-ce que le marketing Reddit ?",
      blocks: [
        { t: "def", term: "Marketing Reddit", text: "Ensemble des actions organiques et payantes menées par une marque sur Reddit, dans le respect des règles de la plateforme et de chaque communauté." },
        { t: "p", text: "Reddit n'est pas un réseau social organisé autour de profils, mais un ensemble de communautés thématiques appelées subreddits. On n'y « poste » pas pour ses abonnés : on contribue à une conversation qui appartient à la communauté. Si les bases vous manquent, commencez par [Reddit, c'est quoi ?](/reddit-c-est-quoi/)." },
        { t: "p", text: "L'audience est réelle : Reddit a déclaré 130,3 millions d'utilisateurs actifs quotidiens en moyenne au troisième trimestre 2026, en hausse de 12 % sur un an, et 515,2 millions d'utilisateurs actifs hebdomadaires. Ces chiffres mesurent la plateforme entière, pas l'audience qu'une marque peut espérer toucher." },
      ],
    },
    {
      id: "leviers",
      title: "Les quatre leviers du marketing Reddit",
      blocks: [
        { t: "table", caption: "Les quatre leviers, leur objectif et leur horizon", head: ["Levier", "Objectif principal", "Horizon", "Pour aller plus loin"], rows: [
          ["Participation organique", "Notoriété, confiance, retours du marché", "Moyen terme", "Cette page"],
          ["Communauté propre", "Fidélisation, support, actif de marque", "Long terme", "[Créer un subreddit](/creation-subreddit/)"],
          ["SEO et GEO", "Visibilité dans Google et les réponses des IA", "Moyen à long terme", "[Reddit SEO](/reddit-seo/)"],
          ["Publicité", "Trafic, leads, ventes mesurables", "Court terme", "[Reddit Ads](/reddit-ads/)"],
        ] },
        { t: "p", text: "Ces leviers se renforcent. Une marque qui répond déjà utilement dans les communautés de son secteur voit ses publicités mieux accueillies ; une communauté active produit des discussions qui peuvent ensuite apparaître dans les moteurs de recherche." },
      ],
    },
    {
      id: "regles",
      title: "Les règles à connaître avant de publier",
      blocks: [
        { t: "p", text: "Deux niveaux de règles s'appliquent. Les Reddit Rules valent pour toute la plateforme et sont appliquées par les administrateurs. Chaque communauté ajoute ses propres règles, définies et appliquées par ses modérateurs bénévoles." },
        { t: "ul", items: [
          "**Participer de façon authentique.** La règle 2 demande de respecter les règles des communautés et interdit le spam ainsi que la manipulation de contenu.",
          "**Ne pas multiplier les messages promotionnels.** L'aide de Reddit définit le spam comme des actions répétées ou non sollicitées qui nuisent aux utilisateurs ou aux communautés.",
          "**Lire les règles locales.** Le contenu promotionnel n'est pas considéré comme du spam en soi, mais certaines communautés l'interdisent totalement et d'autres appliquent une règle des 10 % : un dixième au plus de l'historique peut être de l'autopromotion.",
        ] },
        { t: "note", title: "Ce que dit Reddit aux entreprises", text: "Si vos contributions consistent surtout en liens vers une activité dont vous tirez profit, Reddit recommande de réfléchir à la fréquence de publication, ou d'utiliser sa plateforme publicitaire." },
      ],
    },
    {
      id: "methode",
      title: "Une méthode en six étapes",
      blocks: [
        { t: "ol", items: [
          "**Écouter.** Repérez les communautés où votre marché s'exprime et lisez-les plusieurs semaines. Reddit Pro, la suite gratuite de Reddit pour les entreprises, permet de suivre des mots-clés.",
          "**Choisir un objectif.** Notoriété, retours produit, visibilité dans la recherche, génération de demandes : un objectif principal par trimestre.",
          "**Décider qui parle.** Un compte de marque officiel, ou des collaborateurs identifiés. Dans les deux cas, le lien avec la marque est annoncé.",
          "**Contribuer avant de promouvoir.** Répondez aux questions avec précision, y compris quand la meilleure réponse n'est pas votre produit.",
          "**Proposer des formats adaptés.** Retours d'expérience, coulisses, sessions de questions-réponses (AMA), guides sans lien commercial.",
          "**Mesurer et ajuster.** Suivez quelques indicateurs stables et abandonnez ce qui ne trouve pas son public.",
        ] },
        { t: "exemple", title: "Un éditeur de logiciel de facturation", text: "Plutôt que de publier son offre, l'équipe répond chaque semaine à des questions de freelances sur la TVA ou les relances, en indiquant qu'elle édite un logiciel. Le produit n'est cité que lorsqu'il répond à la question posée. C'est un scénario illustratif, pas un résultat observé." },
      ],
    },
    {
      id: "mesure",
      title: "Quels indicateurs suivre ?",
      blocks: [
        { t: "ul", items: [
          "**Exposition :** vues des publications et des commentaires, visibles dans les statistiques du compte.",
          "**Engagement :** votes, réponses, taux de publications conservées par les modérateurs.",
          "**Communauté :** membres, visiteurs et contributions de votre subreddit, si vous en avez un.",
          "**Trafic :** visites venues de reddit.com dans votre outil de mesure d'audience.",
          "**Recherche :** discussions Reddit présentes sur vos requêtes importantes dans Google.",
        ] },
        { t: "p", text: "Une impression n'est ni un visiteur unique ni un client. Demandez toujours la période, la source et la définition d'un chiffre avant de le comparer à un autre." },
      ],
    },
    {
      id: "erreurs",
      title: "Les erreurs qui coûtent cher",
      blocks: [
        { t: "ul", items: [
          "Publier le même message dans plusieurs communautés.",
          "Utiliser plusieurs comptes pour simuler des avis ou des votes : c'est une manipulation interdite.",
          "Cacher son lien avec la marque.",
          "Répondre à une critique sur un ton défensif.",
          "Ouvrir un subreddit puis le laisser vide.",
        ] },
        { t: "p", text: "Si vous manquez de temps ou d'expérience, une agence peut prendre le relais : voyez [ce que fait une agence marketing Reddit](/agence-marketing-reddit/) et notre [comparatif des agences Reddit](/)." },
      ],
    },
  ],
  faq: [
    { q: "Le marketing Reddit est-il adapté à toutes les entreprises ?", a: "Non. Il est pertinent si votre audience discute déjà de votre sujet sur Reddit et si vous pouvez y consacrer du temps chaque semaine. Une courte phase d'écoute permet de le vérifier avant d'investir." },
    { q: "Peut-on faire de la promotion sur Reddit ?", a: "Oui, dans les limites fixées par chaque communauté. Le contenu promotionnel n'est pas du spam en soi selon l'aide de Reddit, mais beaucoup de communautés le restreignent. La publicité via Reddit Ads est la voie prévue pour les messages commerciaux." },
    { q: "Combien de temps faut-il pour voir des effets ?", a: "Il n'existe pas de délai garanti. La présence organique se construit sur plusieurs mois ; la publicité produit des données dès les premières semaines. Méfiez-vous de toute promesse chiffrée." },
    { q: "Faut-il un compte de marque ou des comptes personnels ?", a: "Les deux sont possibles tant que le lien avec la marque est clair. Un compte officiel convient au support et aux annonces ; des experts identifiés sont souvent mieux reçus dans les discussions techniques." },
  ],
  sources: [S.redditQ3, S.redditRules, S.rulesHelp, S.spam, S.spamCommunity, S2.redditPro, S2.redditProPage],
};

export default body;
