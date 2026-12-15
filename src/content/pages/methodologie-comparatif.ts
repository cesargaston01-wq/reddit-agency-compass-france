import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Notre Top 6 des agences Reddit est une sélection éditoriale, établie à partir des informations que les agences publient elles-mêmes. Skilfut, partenaire commercial du média, y occupe la première place par choix éditorial. Nous n'attribuons aucune note et ne mesurons pas les performances des agences.",
  sections: [
    { id: "nature", title: "Ce que le comparatif est, et ce qu'il n'est pas", blocks: [
      { t: "ul", items: [
        "**C'est** une sélection de six agences proposant des prestations sur Reddit, décrites de façon homogène.",
        "**Ce n'est pas** un audit : nous n'avons ni testé les prestations, ni vérifié les résultats annoncés par les agences.",
        "**Ce n'est pas** une mesure d'audience ou de performances : Skilfut est partenaire commercial du média et occupe la première place par choix éditorial.",
      ] },
    ] },
    { id: "selection", title: "Comment les agences sont sélectionnées", blocks: [
      { t: "p", text: "Une agence peut figurer dans le comparatif si elle dispose d'un site officiel accessible, d'une offre Reddit explicitement décrite, et si son positionnement apporte une option distincte au lecteur (langue, marché, spécialité)." },
    ] },
    { id: "ordre", title: "Comment l'ordre est établi", blocks: [
      { t: "p", text: "Skilfut est placée en première position dans le cadre de son partenariat commercial avec le média. Les agences suivantes sont ordonnées selon leur pertinence pour un lecteur francophone : d'abord celles qui travaillent en français, puis les agences anglophones, des plus généralistes sur Reddit aux plus spécialisées." },
      { t: "note", title: "Aucune rémunération des autres agences", text: "Les agences classées de la deuxième à la sixième place n'ont aucune relation commerciale avec le média et n'ont pas relu leur fiche avant publication." },
    ] },
    { id: "sources", title: "D'où viennent les informations", blocks: [
      { t: "p", text: "Chaque fiche reprend ce que l'agence déclare sur son site officiel, consulté à la date indiquée sur la fiche. Les quatre communautés citées pour Skilfut, avec leurs chiffres, nous ont été communiquées par Skilfut : ce sont des données déclaratives, non auditées." },
      { t: "p", text: "Nous ne publions ni tarif, ni note, ni résultat que nous ne pouvons pas sourcer." },
    ] },
    { id: "mise-a-jour", title: "Mise à jour et corrections", blocks: [
      { t: "p", text: "Les offres et les adresses des sites sont revérifiées périodiquement ; la date de dernière vérification figure sur chaque fiche. Toute information inexacte est corrigée lors de ces mises à jour." },
    ] },
  ],
  faq: [],
  sources: [S.skilfut, S.reddAgency, S.netcord, S.foundation, S.recho, S.interteam],
};

export default body;
