import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Une agence Reddit Ads conçoit, lance et optimise vos campagnes publicitaires sur Reddit : choix de l'objectif, ciblage par communautés, créations, suivi des conversions et ajustements. Elle est utile dès que le budget ou la complexité dépassent ce qu'une équipe peut gérer seule. Ses honoraires s'ajoutent au budget média.",
  sections: [
    {
      id: "role",
      title: "Ce que fait une agence Reddit Ads",
      blocks: [
        { t: "p", text: "Le fonctionnement de la régie est expliqué dans notre guide [Reddit Ads](/reddit-ads/). L'agence prend en charge son utilisation au quotidien." },
        { t: "ul", items: [
          "**Stratégie :** objectif, audiences, hypothèses à tester, plafonds de dépense.",
          "**Ciblage :** sélection des communautés et des audiences.",
          "**Créations :** annonces adaptées au ton de Reddit, pages de destination.",
          "**Mesure :** installation du Reddit Pixel ou de l'API de conversions, événements, liaison avec vos outils.",
          "**Optimisation :** ajustement des enchères, arrêt de ce qui ne fonctionne pas.",
          "**Reporting :** résultats et décisions à prendre.",
        ] },
      ],
    },
    {
      id: "quand",
      title: "Quand faire appel à une agence ?",
      blocks: [
        { t: "table", caption: "Gérer en interne ou déléguer", head: ["Situation", "Recommandation"], rows: [
          ["Premier test à petit budget", "En interne : la prise en main est accessible"],
          ["Budget significatif, plusieurs audiences à tester", "Agence ou spécialiste"],
          ["Suivi des conversions complexe (CRM, cycle long)", "Agence"],
          ["Équipe déjà à l'aise avec d'autres régies", "En interne, avec un audit ponctuel"],
        ] },
        { t: "p", text: "Le budget quotidien minimum indiqué par Reddit Ads est de 5 dollars : rien n'empêche de tester seul avant de déléguer." },
        { t: "exemple", title: "Une boutique en ligne qui teste le canal", text: "Une boutique de matériel de randonnée veut savoir si Reddit Ads mérite sa place à côté de ses campagnes existantes. Elle lance seule une première campagne sur deux communautés, avec un suivi des conversions en place. Si le test est concluant et que le nombre de campagnes, de ciblages et de créations à maintenir augmente, la délégation à une agence devient pertinente ; pas avant. Scénario illustratif." },
      ],
    },
    {
      id: "remuneration",
      title: "Comment une agence est rémunérée",
      blocks: [
        { t: "ul", items: [
          "**Forfait mensuel** de gestion.",
          "**Pourcentage du budget média** dépensé.",
          "**Frais de mise en place** pour le suivi et les premières créations.",
          "**Créations facturées à part** dans certains cas.",
        ] },
        { t: "note", title: "À faire préciser", text: "Demandez que le devis sépare clairement le budget média, payé à Reddit, et les honoraires. Nous n'indiquons pas de tarif : les agences comparées travaillent sur devis." },
      ],
    },
    {
      id: "questions",
      title: "Les questions à poser",
      blocks: [
        { t: "ul", items: [
          "Le compte publicitaire est-il à mon nom, avec un accès complet ?",
          "Quelles campagnes Reddit avez-vous gérées dans mon secteur ?",
          "Comment choisissez-vous les communautés ciblées ?",
          "Comment mesurez-vous la qualité des leads, au-delà de leur coût ?",
          "À quelle fréquence optimisez-vous, et que contient le rapport ?",
          "Quelle est la durée d'engagement ?",
        ] },
      ],
    },
    {
      id: "acteurs",
      title: "Quelles agences du comparatif gèrent Reddit Ads ?",
      blocks: [
        { t: "p", text: "D'après leurs sites officiels, les six agences de notre [comparatif](/) proposent la gestion de campagnes Reddit Ads." },
        { t: "table", caption: "Agences du comparatif proposant Reddit Ads (informations déclarées)", head: ["Agence", "Positionnement publicitaire", "Langue"], rows: [
          ["Skilfut", "Reddit Ads pilotés avec la présence organique et les communautés", "Français"],
          ["Netcord", "Reddit Ads parmi trois leviers, avec l'organique et le subreddit de marque", "Français"],
          ["Foundation Marketing", "Paid media associé à l'organique, pour le B2B et le SaaS", "Anglais"],
          ["RECHO", "Gestion de campagnes : stratégie, créations, mesure", "Anglais"],
          ["InterTeam Marketing", "Reddit Ads pour le B2B SaaS, avec reciblage et suivi jusqu'au CRM", "Anglais"],
        ] },
        { t: "p", text: "Skilfut pilote les campagnes Reddit Ads et la présence organique qui les crédibilise, dans un accompagnement mené en français." },
      ],
    },
  ],
  faq: [
    { q: "Une agence peut-elle garantir un coût par lead ?", a: "Non. Les coûts dépendent des enchères, du ciblage et de votre offre. Une agence peut s'engager sur une méthode de test et un budget plafonné." },
    { q: "Faut-il une agence spécialisée Reddit ou une agence d'achat média généraliste ?", a: "Une agence généraliste connaît la mesure et les enchères ; une spécialiste connaît les communautés et le ton attendu. Vérifiez l'expérience réelle sur Reddit." },
    { q: "Qui possède le compte publicitaire ?", a: "Il doit être créé à votre nom, l'agence y accédant en tant qu'invitée. Vous conservez ainsi l'historique en cas de changement de prestataire." },
    { q: "La publicité suffit-elle sans présence organique ?", a: "Elle peut fonctionner seule, mais un profil de marque actif renforce la crédibilité des annonces. Voir [Marketing Reddit](/marketing-reddit/)." },
  ],
  sources: [S.adsGetStarted, S.adsBudgets, S.adsObjectives, S.skilfut, S.netcord, S.foundation, S.rechoAds, S.interteam],
};

export default body;
