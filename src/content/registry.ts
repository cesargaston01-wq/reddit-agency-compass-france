import type { Cluster, PageBody, PageMeta } from "./types";

const D = "2026-12-15";

export const HOME = {
  title: "Agence Reddit : Top 6 des meilleures agences",
  description:
    "Comparez les 6 meilleures agences Reddit : marketing Reddit, SEO, GEO, création de subreddit et Reddit Ads. Trouvez votre agence spécialisée.",
  h1: "Agence Reddit : Top 6 des meilleures agences",
  publishedAt: D,
  updatedAt: D,
};

export const GUIDES_HUB = {
  title: "Guides Reddit : tous nos dossiers pour les marques",
  description:
    "Tous les guides d'Agence Reddit, classés par thème : agences, marketing Reddit, SEO et IA, communautés, Reddit Ads et bases de la plateforme.",
  h1: "Tous les guides Reddit",
  publishedAt: D,
  updatedAt: D,
};

const published = (
  page: Omit<PageMeta, "status" | "publishedAt" | "updatedAt">,
): PageMeta => ({ ...page, status: "publie", publishedAt: D, updatedAt: D });

const draft = (
  page: Omit<PageMeta, "status" | "publishedAt" | "updatedAt" | "related" | "kind"> & {
    kind?: PageMeta["kind"];
  },
): PageMeta => ({
  kind: "satellite",
  ...page,
  related: [],
  status: "brouillon",
  publishedAt: D,
  updatedAt: D,
});

export const PAGES: PageMeta[] = [
  // ——— Agences ———
  published({
    slug: "agence-marketing-reddit",
    kind: "satellite",
    cluster: "agences",
    label: "Agence marketing Reddit",
    title: "Agence marketing Reddit : services et critères de choix",
    description:
      "Ce que fait une agence marketing Reddit, les prestations à attendre, les questions à poser et les signaux d'alerte avant de signer.",
    h1: "Agence marketing Reddit : ce qu'elle fait et comment la choisir",
    kicker: "Agences",
    intent: "Comprendre les prestations d'une agence marketing Reddit et les critères pour en choisir une.",
    pillar: "marketing-reddit",
    related: ["marketing-reddit", "agence-reddit-france", "agence-reddit-seo", "agence-reddit-ads"],
    cta: {
      title: "Parler de votre projet à Skilfut",
      text: "Skilfut accompagne les marques francophones sur le marketing Reddit : stratégie, animation, communautés et campagnes Reddit Ads.",
    },
  }),
  published({
    slug: "agence-reddit-france",
    kind: "satellite",
    cluster: "agences",
    label: "Agence Reddit en France",
    title: "Agence Reddit en France : le marché francophone",
    description:
      "Reddit en français : communautés, usages et spécificités du marché francophone, et ce qu'il faut attendre d'une agence Reddit en France.",
    h1: "Agence Reddit en France : comprendre le marché francophone",
    kicker: "Agences",
    intent: "Comprendre les spécificités du Reddit francophone et d'un accompagnement en France.",
    pillar: "marketing-reddit",
    related: ["agence-marketing-reddit", "subreddit-non-brande", "marketing-reddit", "reddit-c-est-quoi"],
    cta: {
      title: "Une agence Reddit francophone",
      text: "Skilfut travaille en français et anime des communautés francophones sur Reddit.",
    },
  }),
  published({
    slug: "agence-reddit-seo",
    kind: "satellite",
    cluster: "agences",
    label: "Agence Reddit SEO",
    title: "Agence Reddit SEO : rôle, méthodes et limites",
    description:
      "À quoi sert une agence Reddit SEO, comment elle travaille les discussions visibles dans Google et quelles promesses refuser.",
    h1: "Agence Reddit SEO : rôle, méthodes et limites",
    kicker: "Agences",
    intent: "Savoir ce que fait une agence spécialisée en SEO via Reddit et comment l'évaluer.",
    pillar: "reddit-seo",
    related: ["reddit-seo", "reddit-geo", "reddit-chatgpt", "agence-marketing-reddit"],
    cta: {
      title: "Travailler votre visibilité via Reddit",
      text: "Skilfut propose un accompagnement SEO et GEO appuyé sur Reddit.",
      service: "seo",
    },
  }),
  published({
    slug: "agence-reddit-ads",
    kind: "satellite",
    cluster: "agences",
    label: "Agence Reddit Ads",
    title: "Agence Reddit Ads : quand déléguer vos campagnes",
    description:
      "Rôle d'une agence Reddit Ads, modes de rémunération, questions à poser et cas où il vaut mieux gérer ses campagnes en interne.",
    h1: "Agence Reddit Ads : quand et comment déléguer vos campagnes",
    kicker: "Agences",
    intent: "Décider de confier ou non ses campagnes Reddit Ads à une agence et savoir la choisir.",
    pillar: "reddit-ads",
    related: ["reddit-ads", "agence-marketing-reddit", "marketing-reddit"],
    cta: {
      title: "Confier vos campagnes Reddit Ads à Skilfut",
      text: "Skilfut pilote vos campagnes Reddit Ads et la présence organique qui les crédibilise.",
    },
  }),
  published({
    slug: "agence-creation-subreddit",
    kind: "satellite",
    cluster: "agences",
    label: "Agence de création de subreddit",
    title: "Agence de création de subreddit : prestations et choix",
    description:
      "Ce qu'une agence de création de subreddit prend en charge, du cadrage au lancement, et les garanties à exiger sur la propriété de la communauté.",
    h1: "Agence de création de subreddit : prestations et critères de choix",
    kicker: "Agences",
    intent: "Savoir ce que couvre une prestation de création de subreddit confiée à une agence.",
    pillar: "creation-subreddit",
    related: ["creation-subreddit", "subreddit-brande", "subreddit-non-brande", "agence-marketing-reddit"],
    cta: {
      title: "Créer votre communauté avec Skilfut",
      text: "Skilfut crée et anime des subreddits brandés ou thématiques pour les marques.",
    },
  }),

  // ——— Marketing ———
  published({
    slug: "marketing-reddit",
    kind: "pilier",
    cluster: "marketing",
    label: "Marketing Reddit",
    title: "Marketing Reddit : le guide complet pour les marques",
    description:
      "Le marketing Reddit expliqué : leviers organiques et payants, règles à respecter, méthode en six étapes et indicateurs à suivre.",
    h1: "Marketing Reddit : le guide complet pour les marques",
    kicker: "Guide pilier",
    intent: "Comprendre l'ensemble des leviers du marketing sur Reddit et par où commencer.",
    related: ["agence-marketing-reddit", "reddit-seo", "creation-subreddit", "reddit-ads", "reddit-c-est-quoi"],
    cta: {
      title: "Structurer votre marketing Reddit",
      text: "Skilfut conçoit et pilote des stratégies Reddit pour les marques francophones.",
    },
  }),

  // ——— SEO & IA ———
  published({
    slug: "reddit-seo",
    kind: "pilier",
    cluster: "seo-ia",
    label: "Reddit SEO",
    title: "Reddit SEO : gagner en visibilité sur Google grâce à Reddit",
    description:
      "Pourquoi les discussions Reddit apparaissent dans Google, comment repérer celles qui comptent et y contribuer sans enfreindre les règles.",
    h1: "Reddit SEO : gagner en visibilité sur Google grâce à Reddit",
    kicker: "Guide pilier",
    intent: "Comprendre comment Reddit influence la visibilité d'une marque dans Google.",
    related: ["reddit-geo", "reddit-chatgpt", "agence-reddit-seo", "marketing-reddit"],
    cta: {
      title: "Faire auditer votre visibilité Reddit",
      text: "Skilfut identifie les discussions Reddit visibles sur vos requêtes et construit un plan de contribution.",
    },
  }),
  published({
    slug: "reddit-geo",
    kind: "satellite",
    cluster: "seo-ia",
    label: "Reddit et GEO",
    title: "Reddit et GEO : être cité par les moteurs génératifs",
    description:
      "Le GEO appliqué à Reddit : pourquoi les IA reprennent des discussions, ce qui est mesurable, et pourquoi aucune citation ne peut être garantie.",
    h1: "Reddit et GEO : être présent dans les réponses des IA",
    kicker: "SEO & IA",
    intent: "Comprendre le lien entre Reddit et la visibilité dans les moteurs génératifs (GEO).",
    pillar: "reddit-seo",
    related: ["reddit-seo", "reddit-chatgpt", "agence-reddit-seo"],
    cta: {
      title: "Travailler votre présence dans les réponses des IA",
      text: "Skilfut anime notamment une communauté consacrée au GEO et accompagne les marques sur ce sujet.",
    },
  }),
  published({
    slug: "reddit-chatgpt",
    kind: "satellite",
    cluster: "seo-ia",
    label: "Reddit et ChatGPT",
    title: "Reddit et ChatGPT : ce que le partenariat change pour les marques",
    description:
      "Le partenariat Reddit–OpenAI de mai 2024 expliqué : ce qu'il prévoit, ce qu'il ne dit pas et ses conséquences pour votre marque.",
    h1: "Reddit et ChatGPT : ce que le partenariat change pour les marques",
    kicker: "SEO & IA",
    intent: "Comprendre la relation entre Reddit et ChatGPT et ses effets pour une marque.",
    pillar: "reddit-seo",
    related: ["reddit-geo", "reddit-seo", "marketing-reddit"],
    cta: {
      title: "Savoir ce que Reddit dit de votre marque",
      text: "Skilfut cartographie les discussions Reddit qui concernent votre marché.",
    },
  }),

  // ——— Communautés ———
  published({
    slug: "creation-subreddit",
    kind: "pilier",
    cluster: "communautes",
    label: "Créer un subreddit",
    title: "Créer un subreddit : étapes, règles et lancement",
    description:
      "Comment créer un subreddit pas à pas : nom, type, règles, modération, contenus de départ et recrutement des premiers membres.",
    h1: "Créer un subreddit : étapes, règles et lancement",
    kicker: "Guide pilier",
    intent: "Savoir comment créer et lancer un subreddit, étape par étape.",
    related: ["subreddit-brande", "subreddit-non-brande", "agence-creation-subreddit", "marketing-reddit"],
    cta: {
      title: "Confier la création de votre subreddit",
      text: "Skilfut prend en charge le cadrage, le lancement et l'animation de communautés Reddit.",
    },
  }),
  published({
    slug: "subreddit-brande",
    kind: "satellite",
    cluster: "communautes",
    label: "Subreddit brandé",
    title: "Subreddit brandé : créer une communauté de marque",
    description:
      "Le subreddit brandé : définition, usages (support, retours produit, annonces), prérequis et erreurs à éviter pour une marque.",
    h1: "Subreddit brandé : créer une communauté au nom de votre marque",
    kicker: "Communautés",
    intent: "Décider si un subreddit au nom de la marque est pertinent et comment le faire vivre.",
    pillar: "creation-subreddit",
    related: ["subreddit-non-brande", "creation-subreddit", "agence-creation-subreddit"],
    cta: {
      title: "Lancer votre subreddit de marque",
      text: "Skilfut a notamment accompagné une communauté brandée, r/Superprof_.",
    },
  }),
  published({
    slug: "subreddit-non-brande",
    kind: "satellite",
    cluster: "communautes",
    label: "Subreddit non brandé",
    title: "Subreddit non brandé : bâtir une communauté thématique",
    description:
      "Le subreddit non brandé : une communauté centrée sur un sujet plutôt que sur une marque. Intérêt, transparence et méthode de lancement.",
    h1: "Subreddit non brandé : bâtir une communauté thématique",
    kicker: "Communautés",
    intent: "Comprendre l'intérêt d'une communauté thématique non rattachée au nom d'une marque.",
    pillar: "creation-subreddit",
    related: ["subreddit-brande", "creation-subreddit", "agence-reddit-france"],
    cta: {
      title: "Créer une communauté thématique",
      text: "Skilfut a lancé plusieurs communautés thématiques, dont r/GEO_optimization et r/EntrepreneursFR_.",
    },
  }),

  // ——— Ads ———
  published({
    slug: "reddit-ads",
    kind: "pilier",
    cluster: "ads",
    label: "Reddit Ads",
    title: "Reddit Ads : fonctionnement, formats, ciblage et budget",
    description:
      "Reddit Ads en clair : objectifs de campagne, formats, ciblage par communautés, enchères, budget minimum et mesure des conversions.",
    h1: "Reddit Ads : fonctionnement, formats, ciblage et budget",
    kicker: "Guide pilier",
    intent: "Comprendre le fonctionnement de la publicité sur Reddit avant de lancer une campagne.",
    related: ["agence-reddit-ads", "marketing-reddit", "reddit-c-est-quoi"],
    cta: {
      title: "Confier vos campagnes Reddit Ads à Skilfut",
      text: "Skilfut pilote vos campagnes Reddit Ads et la présence organique qui les crédibilise.",
    },
  }),

  // ——— Guides ———
  published({
    slug: "reddit-c-est-quoi",
    kind: "guide",
    cluster: "guides",
    label: "Reddit, c'est quoi ?",
    title: "Reddit, c'est quoi ? Définition et fonctionnement",
    description:
      "Reddit expliqué simplement : communautés, votes, karma, modération, chiffres clés et ce que la plateforme représente pour une marque.",
    h1: "Reddit, c'est quoi ? Définition et fonctionnement",
    kicker: "Les bases",
    intent: "Obtenir une définition claire de Reddit et de son fonctionnement.",
    related: ["marketing-reddit", "creation-subreddit", "reddit-seo", "reddit-ads"],
  }),

  // ——— Pages institutionnelles ———
  published({
    slug: "a-propos",
    kind: "institutionnel",
    cluster: "site",
    label: "À propos",
    title: "À propos d'Agence Reddit, média francophone",
    description: "La mission, la rédaction et les règles de transparence du média Agence Reddit.",
    h1: "À propos d'Agence Reddit",
    kicker: "Le média",
    intent: "Découvrir la mission et le fonctionnement éditorial du site.",
    related: ["politique-editoriale", "methodologie-comparatif"],
  }),
  published({
    slug: "methodologie-comparatif",
    kind: "institutionnel",
    cluster: "site",
    label: "Méthodologie du comparatif",
    title: "Méthodologie du comparatif des agences Reddit",
    description:
      "Comment le Top 6 des agences Reddit est établi : sources, critères, limites, et place de Skilfut dans le classement.",
    h1: "Méthodologie du comparatif",
    kicker: "Transparence",
    intent: "Comprendre comment le classement des agences est construit et ses limites.",
    related: ["politique-editoriale", "a-propos"],
  }),
  published({
    slug: "politique-editoriale",
    kind: "institutionnel",
    cluster: "site",
    label: "Politique éditoriale",
    title: "Politique éditoriale d'Agence Reddit",
    description:
      "Nos règles de rédaction : sources primaires datées, vérification, corrections et usage de l'IA.",
    h1: "Politique éditoriale",
    kicker: "Transparence",
    intent: "Connaître les règles éditoriales et de correction du média.",
    related: ["methodologie-comparatif", "a-propos"],
  }),
  {
    slug: "mentions-legales",
    status: "publie",
    // Non indexable tant que l'identité légale de l'éditeur n'est pas renseignée.
    noindex: true,
    kind: "institutionnel",
    cluster: "site",
    label: "Mentions légales",
    title: "Mentions légales d'Agence Reddit",
    description: "Mentions légales du site agencereddit.com : éditeur, hébergeur et propriété intellectuelle.",
    h1: "Mentions légales",
    kicker: "Informations légales",
    intent: "Consulter les informations légales de l'éditeur du site.",
    publishedAt: D,
    updatedAt: D,
    related: ["politique-confidentialite"],
  },
  {
    slug: "politique-confidentialite",
    status: "publie",
    // Non indexable tant que l'identité légale de l'éditeur n'est pas renseignée.
    noindex: true,
    kind: "institutionnel",
    cluster: "site",
    label: "Politique de confidentialité",
    title: "Politique de confidentialité d'Agence Reddit",
    description:
      "Données traitées par agencereddit.com, mesure d'audience, consentement et exercice de vos droits.",
    h1: "Politique de confidentialité",
    kicker: "Informations légales",
    intent: "Savoir quelles données le site traite et comment gérer son consentement.",
    publishedAt: D,
    updatedAt: D,
    related: ["mentions-legales"],
  },

  // ——— Brouillons (hors sitemap, non indexables) ———
  draft({
    slug: "b2b-marketing-reddit",
    cluster: "marketing",
    label: "Marketing Reddit B2B",
    title: "Marketing Reddit B2B : méthodes pour les entreprises",
    description: "Comment une entreprise B2B peut utiliser Reddit : communautés professionnelles, preuve sociale et cycle de vente long.",
    h1: "Marketing Reddit en B2B",
    kicker: "Marketing",
    intent: "Adapter le marketing Reddit aux cycles de vente B2B.",
    pillar: "marketing-reddit",
    brief: {
      intent: "Informationnelle, lecteurs B2B (SaaS, services).",
      angle: "Ce qui change en B2B : audiences d'experts, décisions collectives, mesure sur le pipeline plutôt que sur le clic.",
      outline: [
        "Pourquoi Reddit compte dans un parcours d'achat B2B",
        "Repérer les communautés professionnelles pertinentes",
        "Formats qui fonctionnent : retours d'expérience, réponses d'experts, AMA",
        "Relier Reddit au CRM sans promettre d'attribution parfaite",
        "Erreurs fréquentes des équipes B2B",
      ],
    },
  }),
  draft({
    slug: "reddit-acquisition",
    cluster: "marketing",
    label: "Acquisition via Reddit",
    title: "Acquisition via Reddit : générer des clients sans spammer",
    description: "Reddit comme canal d'acquisition : trafic, demandes entrantes et leads, dans le respect des règles des communautés.",
    h1: "Acquisition via Reddit",
    kicker: "Marketing",
    intent: "Utiliser Reddit comme canal d'acquisition (inclut l'intention « growth hacking »).",
    pillar: "marketing-reddit",
    brief: {
      intent: "Informationnelle à commerciale. Absorbe l'intention « Reddit growth hacking ».",
      angle: "L'acquisition durable passe par la contribution utile ; les « hacks » sont traités comme des risques, pas comme des méthodes.",
      outline: [
        "Ce que Reddit peut apporter à l'acquisition, et ce qu'il n'apporte pas",
        "Du commentaire utile à la demande entrante : le parcours réel",
        "Growth hacking sur Reddit : ce qui relève du spam selon les règles",
        "Mesurer : trafic référent, recherches de marque, leads déclarés",
        "Quand passer à Reddit Ads",
      ],
    },
  }),
  draft({
    slug: "reddit-growth-hacking",
    cluster: "marketing",
    label: "Reddit growth hacking",
    title: "Reddit growth hacking",
    description: "Intention fusionnée dans la page Acquisition via Reddit.",
    h1: "Reddit growth hacking",
    kicker: "Marketing",
    intent: "Redondante avec « acquisition via Reddit ».",
    pillar: "marketing-reddit",
    mergedInto: "reddit-acquisition",
  }),
  draft({
    slug: "reddit-reputation",
    cluster: "marketing",
    label: "Réputation sur Reddit",
    title: "Réputation sur Reddit : surveiller et répondre",
    description: "Suivre ce qui se dit d'une marque sur Reddit, répondre à une critique et éviter les réactions qui aggravent une crise.",
    h1: "Gérer sa réputation sur Reddit",
    kicker: "Marketing",
    intent: "Surveiller et gérer l'e-réputation d'une marque sur Reddit.",
    pillar: "marketing-reddit",
    brief: {
      intent: "Informationnelle, responsables communication et marque.",
      angle: "Écouter avant de répondre ; ce que les règles interdisent (pression sur les modérateurs, faux comptes).",
      outline: [
        "Pourquoi une discussion Reddit pèse sur l'image d'une marque",
        "Mettre en place une veille (Reddit Pro, alertes)",
        "Répondre à une critique : compte officiel, ton, délais",
        "Ce qu'il ne faut jamais faire",
        "Cas d'un fil visible dans Google",
      ],
    },
  }),
  draft({
    slug: "reddit-referencement-google",
    cluster: "seo-ia",
    label: "Reddit et référencement Google",
    title: "Reddit et référencement Google",
    description: "Intention fusionnée dans le guide Reddit SEO.",
    h1: "Reddit et référencement Google",
    kicker: "SEO & IA",
    intent: "Redondante avec « Reddit SEO ».",
    pillar: "reddit-seo",
    mergedInto: "reddit-seo",
  }),
  draft({
    slug: "mesurer-visibilite-reddit-ia",
    cluster: "seo-ia",
    label: "Mesurer sa visibilité Reddit dans les IA",
    title: "Mesurer la visibilité de Reddit dans les réponses des IA",
    description: "Méthode pour suivre la présence d'une marque et des discussions Reddit dans les réponses de ChatGPT, Perplexity et Google.",
    h1: "Mesurer sa visibilité Reddit dans les réponses des IA",
    kicker: "SEO & IA",
    intent: "Savoir mesurer la présence d'une marque dans les réponses génératives qui s'appuient sur Reddit.",
    pillar: "reddit-seo",
    brief: {
      intent: "Informationnelle, méthodologique.",
      angle: "Un protocole reproductible (panel de questions, relevés datés) et ses limites : réponses variables, pas de garantie.",
      outline: [
        "Ce qui est mesurable et ce qui ne l'est pas",
        "Construire un panel de questions",
        "Relever mentions, citations et sources",
        "Lire les résultats avec prudence",
        "Fréquence de suivi et tableau de bord",
      ],
    },
  }),
  draft({
    slug: "community-management-reddit",
    cluster: "communautes",
    label: "Community management Reddit",
    title: "Community management sur Reddit : rôle et méthodes",
    description: "Le métier de community manager sur Reddit : ton, modération, formats récurrents et relation avec les modérateurs.",
    h1: "Community management sur Reddit",
    kicker: "Communautés",
    intent: "Comprendre l'animation quotidienne d'une présence ou d'une communauté Reddit.",
    pillar: "creation-subreddit",
    brief: {
      intent: "Informationnelle, équipes social media.",
      angle: "Différences avec le community management des autres réseaux : pas d'audience acquise, règles par communauté.",
      outline: [
        "Ce qui distingue Reddit des autres réseaux",
        "Animer un compte de marque",
        "Animer son propre subreddit",
        "Travailler avec les modérateurs",
        "Rythme, outils et indicateurs",
      ],
    },
  }),
  draft({
    slug: "developper-communaute-reddit",
    cluster: "communautes",
    label: "Développer une communauté Reddit",
    title: "Développer une communauté Reddit après le lancement",
    description: "Faire grandir un subreddit existant : contenus récurrents, recrutement de membres, relais de modération.",
    h1: "Développer une communauté Reddit",
    kicker: "Communautés",
    intent: "Faire croître un subreddit déjà créé (la création est traitée dans le pilier).",
    pillar: "creation-subreddit",
    brief: {
      intent: "Informationnelle ; suite logique du pilier « Créer un subreddit ».",
      angle: "Croissance après le lancement uniquement, pour ne pas doublonner le pilier.",
      outline: [
        "Les signaux d'une communauté qui prend",
        "Formats récurrents et rendez-vous",
        "Recruter sans gonfler artificiellement les chiffres",
        "Recruter et former des modérateurs",
        "Lire les statistiques de la communauté",
      ],
    },
  }),
  draft({
    slug: "prix-reddit-ads",
    cluster: "ads",
    label: "Prix de Reddit Ads",
    title: "Prix de Reddit Ads : budget minimum et facteurs de coût",
    description: "Combien coûte Reddit Ads : budget minimum, modes de facturation et facteurs qui font varier les coûts.",
    h1: "Combien coûte Reddit Ads ?",
    kicker: "Ads",
    intent: "Connaître les coûts de la publicité sur Reddit.",
    pillar: "reddit-ads",
    brief: {
      intent: "Informationnelle à commerciale.",
      angle: "Uniquement des données officielles (minimums, facturation) et des facteurs ; aucun coût moyen inventé.",
      outline: [
        "Le budget minimum selon la documentation Reddit Ads",
        "CPM, CPC, CPV : ce que vous payez selon l'objectif",
        "Les facteurs qui font varier le coût",
        "Honoraires d'agence et budget média",
        "Construire un budget de test",
      ],
    },
  }),
  draft({
    slug: "reddit-ads-b2b",
    cluster: "ads",
    label: "Reddit Ads en B2B",
    title: "Reddit Ads en B2B : ciblage et mesure",
    description: "Utiliser Reddit Ads en B2B : ciblage par communautés professionnelles, reciblage et suivi jusqu'au CRM.",
    h1: "Reddit Ads en B2B",
    kicker: "Ads",
    intent: "Adapter Reddit Ads à une cible B2B.",
    pillar: "reddit-ads",
    brief: {
      intent: "Informationnelle, équipes acquisition B2B.",
      angle: "Ciblage et mesure propres au B2B ; renvoi vers le pilier pour les bases.",
      outline: [
        "Trouver ses décideurs par les communautés",
        "Messages et créations adaptés",
        "Reciblage et cycle long",
        "Relier les conversions au CRM",
        "Lire les résultats au-delà du coût par lead",
      ],
    },
  }),
  draft({
    slug: "reddit-ads-vs-google-ads",
    cluster: "ads",
    label: "Reddit Ads vs Google Ads",
    title: "Reddit Ads vs Google Ads : différences et complémentarité",
    description: "Comparer Reddit Ads et Google Ads : intention, ciblage, formats et place de chacun dans un plan média.",
    h1: "Reddit Ads ou Google Ads ?",
    kicker: "Ads",
    intent: "Comparer Reddit Ads et Google Ads.",
    pillar: "reddit-ads",
    brief: {
      intent: "Comparative.",
      angle: "Logiques différentes (intérêt et communauté contre requête) ; pas de comparaison de coûts chiffrée sans source.",
      outline: ["Deux logiques de ciblage", "Formats et emplacements", "Mesure", "Quand privilégier l'un ou l'autre", "Les combiner"],
    },
  }),
  draft({
    slug: "reddit-ads-vs-meta-ads",
    cluster: "ads",
    label: "Reddit Ads vs Meta Ads",
    title: "Reddit Ads vs Meta Ads : différences et complémentarité",
    description: "Comparer Reddit Ads et Meta Ads : audiences, ciblage, créations et attentes des utilisateurs.",
    h1: "Reddit Ads ou Meta Ads ?",
    kicker: "Ads",
    intent: "Comparer Reddit Ads et Meta Ads.",
    pillar: "reddit-ads",
    brief: {
      intent: "Comparative.",
      angle: "Contexte de lecture et ton des créations ; pas de chiffres de performance inventés.",
      outline: ["Audiences et contexte", "Ciblage", "Créations", "Mesure", "Répartir un budget de test"],
    },
  }),
  draft({
    slug: "comprendre-reddit",
    cluster: "guides",
    kind: "guide",
    label: "Comprendre Reddit",
    title: "Comprendre Reddit",
    description: "Intention fusionnée dans « Reddit, c'est quoi ? ».",
    h1: "Comprendre Reddit",
    kicker: "Les bases",
    intent: "Redondante avec « Reddit, c'est quoi ? ».",
    pillar: "reddit-c-est-quoi",
    mergedInto: "reddit-c-est-quoi",
  }),
  draft({
    slug: "comment-fonctionne-reddit",
    cluster: "guides",
    kind: "guide",
    label: "Comment fonctionne Reddit",
    title: "Comment fonctionne Reddit : votes, fils et classement",
    description: "Le fonctionnement de Reddit en détail : votes, tris des publications, fil d'accueil et rôle des modérateurs.",
    h1: "Comment fonctionne Reddit ?",
    kicker: "Les bases",
    intent: "Comprendre les mécanismes de Reddit (votes, tris, fil), au-delà de la définition.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Informationnelle ; approfondit les mécanismes, la définition restant sur « Reddit, c'est quoi ? ».",
      angle: "Les mécanismes documentés par l'aide officielle uniquement.",
      outline: ["Publications et commentaires", "Votes et tris", "Le fil d'accueil", "Modérateurs et administrateurs", "Ce que cela implique pour une marque"],
    },
  }),
  draft({
    slug: "subreddit-definition",
    cluster: "guides",
    kind: "guide",
    label: "Subreddit : définition",
    title: "Subreddit : définition et types de communautés",
    description: "Définition d'un subreddit, types de communautés (publique, restreinte, privée) et vocabulaire associé.",
    h1: "Qu'est-ce qu'un subreddit ?",
    kicker: "Les bases",
    intent: "Obtenir la définition d'un subreddit.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Définitionnelle ; future entrée de glossaire.",
      angle: "Réponse courte, puis types et exemples ; renvoi vers le pilier création.",
      outline: ["Définition", "Types de communautés", "Règles et modération", "Exemples", "Créer le sien"],
    },
  }),
  draft({
    slug: "karma-reddit",
    cluster: "guides",
    kind: "guide",
    label: "Karma Reddit",
    title: "Karma Reddit : définition et fonctionnement",
    description: "Ce qu'est le karma sur Reddit, comment il évolue et pourquoi certaines communautés en exigent un minimum.",
    h1: "Le karma sur Reddit",
    kicker: "Les bases",
    intent: "Comprendre le karma Reddit.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Définitionnelle ; future entrée de glossaire.",
      angle: "Définition officielle, seuils fixés par les communautés, et pourquoi l'achat de karma est exclu.",
      outline: ["Définition", "Comment il évolue", "Seuils de karma des communautés", "Karma et comptes de marque", "Pratiques interdites"],
    },
  }),
  draft({
    slug: "thread-reddit",
    cluster: "guides",
    kind: "guide",
    label: "Thread Reddit",
    title: "Thread Reddit : définition et anatomie d'un fil",
    description: "Ce qu'est un thread sur Reddit, comment il est structuré et comment le lire.",
    h1: "Qu'est-ce qu'un thread Reddit ?",
    kicker: "Les bases",
    intent: "Comprendre ce qu'est un fil de discussion Reddit.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Définitionnelle ; future entrée de glossaire.",
      angle: "Anatomie d'un fil et lien avec la visibilité dans Google.",
      outline: ["Définition", "Publication, commentaires, réponses", "Tris des commentaires", "Pourquoi certains fils durent", "Lien avec Reddit SEO"],
    },
  }),
  draft({
    slug: "statistiques-reddit",
    cluster: "guides",
    kind: "guide",
    label: "Statistiques Reddit",
    title: "Statistiques Reddit : les chiffres officiels",
    description: "Les chiffres officiels de Reddit, sourcés et datés : audience, communautés, revenus publicitaires.",
    h1: "Statistiques Reddit",
    kicker: "Les bases",
    intent: "Trouver des chiffres fiables et datés sur Reddit.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Informationnelle ; base du futur observatoire.",
      angle: "Uniquement des chiffres publiés par Reddit (résultats trimestriels), avec date et lien.",
      outline: ["Audience quotidienne et hebdomadaire", "Communautés actives", "Revenus et publicité", "Évolution dans le temps", "Comment lire ces chiffres"],
    },
  }),
  // ——— Ressources futures : brouillons tant que des données fiables ne sont pas réunies ———
  draft({
    slug: "annuaire-subreddits-francophones",
    cluster: "guides",
    kind: "guide",
    label: "Annuaire des subreddits francophones",
    title: "Annuaire des subreddits francophones par thème",
    description: "Les communautés Reddit francophones classées par thème, avec leurs règles de publication et leur date de vérification.",
    h1: "Annuaire des subreddits francophones",
    kicker: "Ressources",
    intent: "Trouver les communautés Reddit francophones pertinentes pour un thème donné.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Navigationnelle et informationnelle. À publier seulement avec des données relevées à la source et datées.",
      angle: "Un annuaire vérifié à la main : chaque communauté est relevée sur Reddit, avec sa date de relevé. Aucun chiffre estimé.",
      outline: [
        "Méthode de relevé et date de vérification",
        "Communautés généralistes francophones",
        "Communautés par thème (tech, finance, emploi, loisirs…)",
        "Règles de publication à connaître pour une marque",
        "Comment proposer une communauté ou signaler une erreur",
      ],
    },
  }),
  draft({
    slug: "observatoire-reddit-france",
    cluster: "guides",
    kind: "guide",
    label: "Observatoire de Reddit en France",
    title: "Observatoire de Reddit en France : données et tendances",
    description: "Suivi daté des données publiques sur Reddit en France : audience, communautés et place dans les résultats de recherche.",
    h1: "Observatoire de Reddit en France",
    kicker: "Ressources",
    intent: "Suivre l'évolution de Reddit en France à partir de données publiques datées.",
    pillar: "reddit-c-est-quoi",
    brief: {
      intent: "Informationnelle, lecteurs presse et marketing. À publier seulement lorsque des séries de données sourcées sont disponibles.",
      angle: "Uniquement des données publiques et reproductibles, avec source, date et méthode. Aucune estimation maison non documentée.",
      outline: [
        "Sources retenues et limites",
        "Audience : ce que Reddit publie, et ce qu'il ne publie pas par pays",
        "Communautés francophones : relevés datés",
        "Reddit dans les résultats de recherche en français",
        "Calendrier de mise à jour",
      ],
    },
  }),
];

const BY_SLUG = new Map(PAGES.map((page) => [page.slug, page]));

export function getPage(slug: string): PageMeta | undefined {
  return BY_SLUG.get(slug);
}

export function isPublished(page: PageMeta): boolean {
  return page.status === "publie";
}

/** Brouillons et pages en révision : visibles hors production uniquement, jamais indexables. */
export function isPreviewOnly(page: PageMeta): boolean {
  return page.status === "brouillon" || page.status === "revision";
}

export const PUBLISHED_PAGES = PAGES.filter(isPublished);
/** Pages publiées, canoniques et indexables : les seules présentes dans le sitemap. */
export const INDEXABLE_PAGES = PUBLISHED_PAGES.filter((page) => !page.noindex);
export const DRAFT_PAGES = PAGES.filter((page) => page.status === "brouillon");

export const CLUSTER_LABELS: Record<Cluster, string> = {
  agences: "Agences",
  marketing: "Marketing",
  "seo-ia": "SEO & IA",
  communautes: "Communautés",
  ads: "Ads",
  guides: "Guides",
  site: "Le média",
};

const bodies = import.meta.glob<{ default: PageBody }>("./pages/*.ts");

export async function loadBody(slug: string): Promise<PageBody | null> {
  const load = bodies[`./pages/${slug}.ts`];
  if (!load) return null;
  return (await load()).default;
}

export function hasBody(slug: string): boolean {
  return `./pages/${slug}.ts` in bodies;
}
