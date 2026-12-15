import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Cette page réunira les informations légales obligatoires sur l'éditeur et l'hébergeur du site agencereddit.com. Elles doivent être complétées par l'éditeur avant la mise en ligne.",
  sections: [
    { id: "editeur", title: "Éditeur du site", blocks: [
      { t: "note", title: "À compléter avant mise en ligne", text: "Dénomination ou nom de l'éditeur, forme juridique, adresse, numéro d'immatriculation, directeur de la publication et moyen de contact. Ces informations n'ont pas été communiquées et ne sont pas inventées." },
      { t: "p", text: "Skilfut est partenaire commercial du média ; les informations juridiques de l'éditeur seront précisées ici avant la mise en ligne." },
    ] },
    { id: "hebergeur", title: "Hébergeur", blocks: [
      { t: "note", title: "À compléter avant mise en ligne", text: "Nom, adresse et moyen de contact de l'hébergeur du site." },
    ] },
    { id: "propriete", title: "Propriété intellectuelle", blocks: [
      { t: "p", text: "Les textes, illustrations et le logo d'Agence Reddit sont des créations originales. « Reddit » est une marque de Reddit, Inc. ; ce site n'est ni affilié à Reddit, Inc., ni approuvé par elle. Les noms des agences citées appartiennent à leurs titulaires respectifs." },
    ] },
    { id: "liens", title: "Liens externes", blocks: [
      { t: "p", text: "Le site contient des liens vers des sites tiers, dont des liens sponsorisés vers Skilfut, signalés comme tels. Nous ne sommes pas responsables du contenu de ces sites." },
    ] },
  ],
  faq: [],
  sources: [],
};

export default body;
