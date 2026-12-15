import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Une agence Reddit en France accompagne les marques auprès des communautés francophones de Reddit, en français et selon leurs codes. Le marché est plus restreint que le Reddit anglophone, mais plus ciblé pour une offre destinée à la France, à la Belgique, à la Suisse ou au Québec. Le choix dépend d'abord de la langue de votre audience.",
  sections: [
    {
      id: "marche",
      title: "Le Reddit francophone en bref",
      blocks: [
        { t: "p", text: "Reddit est né aux États-Unis et la majorité de ses contenus est en anglais. Sa croissance récente vient toutefois de l'international : au troisième trimestre 2026, Reddit indique que ses utilisateurs actifs quotidiens hors États-Unis ont progressé de 24 % sur un an, tandis qu'ils reculaient de 2 % aux États-Unis." },
        { t: "p", text: "L'interface existe en français, et la recherche conversationnelle de Reddit prend en charge le français depuis octobre 2025. Il existe des communautés francophones généralistes, comme r/france, et de nombreuses communautés thématiques plus petites." },
        { t: "note", title: "Pas de chiffre officiel par pays", text: "Reddit ne publie pas d'audience pour la France dans ses résultats trimestriels. Les estimations d'outils tiers varient fortement : nous n'en reprenons aucune." },
      ],
    },
    {
      id: "specificites",
      title: "Ce qui change en français",
      blocks: [
        { t: "ul", items: [
          "**Des communautés plus petites :** une contribution y est plus visible, une maladresse aussi.",
          "**Moins de communautés de niche :** un sujet pointu n'a pas toujours son subreddit en français.",
          "**Une culture propre :** humour, références, rapport à la publicité.",
          "**Plusieurs pays :** France, Belgique, Suisse, Québec n'ont ni les mêmes usages ni les mêmes offres.",
          "**Le bilinguisme :** beaucoup de francophones lisent aussi les communautés anglophones de leur métier.",
        ] },
        { t: "exemple", title: "Une mutuelle française", text: "Son offre n'existe qu'en France : les communautés anglophones sur l'assurance sont hors sujet. Le travail porte sur quelques communautés francophones consacrées à la vie pratique et aux finances personnelles. Scénario illustratif." },
      ],
    },
    {
      id: "langue",
      title: "Français, anglais ou les deux ?",
      blocks: [
        { t: "table", caption: "Choisir la langue de sa présence", head: ["Votre situation", "Langue à privilégier"], rows: [
          ["Offre vendue uniquement dans des pays francophones", "Français"],
          ["Logiciel ou produit vendu à l'international", "Anglais, avec un volet français si le marché le justifie"],
          ["Métier dont les praticiens échangent surtout en anglais", "Anglais"],
          ["Marque grand public française", "Français"],
        ] },
      ],
    },
    {
      id: "attentes",
      title: "Ce qu'il faut attendre d'une agence en France",
      blocks: [
        { t: "ul", items: [
          "Des rédacteurs francophones natifs, familiers des communautés visées.",
          "Une connaissance des règles de chaque communauté francophone.",
          "La capacité à créer une communauté quand elle n'existe pas encore en français (voir [Subreddit non brandé](/subreddit-non-brande/)).",
          "Un contrat et une facturation adaptés à une entreprise française.",
          "La prise en compte du droit applicable : identification des contenus publicitaires, protection des données.",
        ] },
        { t: "p", text: "Les critères généraux de sélection figurent dans [Agence marketing Reddit](/agence-marketing-reddit/)." },
      ],
    },
    {
      id: "acteurs",
      title: "Les agences présentes sur le marché francophone",
      blocks: [
        { t: "p", text: "Dans notre [comparatif](/), trois agences travaillent en français : Skilfut, partenaire commercial de ce média, Redd Agency et Netcord. Les trois autres agences comparées sont anglophones et visent surtout l'Amérique du Nord et l'international." },
        { t: "table", caption: "Agences francophones du comparatif, d'après leurs sites officiels", head: ["Agence", "Positionnement déclaré"], rows: [
          ["Skilfut (partenaire commercial)", "Agence Reddit : stratégie, animation communautaire, e-réputation, création de subreddit"],
          ["Redd Agency", "Agence Reddit et GEO : contenu organique, gestion de subreddits"],
          ["Netcord", "Agence de communautés : présence organique et GEO, Reddit Ads, subreddit de marque"],
        ] },
      ],
    },
  ],
  faq: [
    { q: "Y a-t-il assez d'utilisateurs francophones sur Reddit ?", a: "Reddit ne publie pas de chiffre par pays. La réponse dépend de votre sujet : vérifiez l'activité des communautés francophones concernées avant d'investir." },
    { q: "Une agence étrangère peut-elle gérer une présence en français ?", a: "Seulement si elle dispose de rédacteurs francophones natifs. La traduction d'une stratégie pensée pour le Reddit anglophone donne rarement de bons résultats." },
    { q: "Faut-il créer une communauté en français si elle n'existe pas ?", a: "C'est une option sérieuse quand le sujet intéresse un public francophone qui n'a pas encore son espace. Elle demande un engagement d'animation durable." },
    { q: "Reddit Ads permet-il de cibler la France ?", a: "La régie propose un ciblage géographique. Les options disponibles se vérifient dans le compte publicitaire. Voir [Reddit Ads](/reddit-ads/)." },
  ],
  sources: [S.redditQ3, S2.redditAnswers, S.skilfut, S.reddAgency, S.netcord],
};

export default body;
