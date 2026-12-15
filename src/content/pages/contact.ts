import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Vous pouvez contacter la rédaction pour signaler une erreur, demander la mise à jour d'une fiche agence ou poser une question sur nos contenus. L'adresse de contact sera indiquée ici avant la mise en ligne du site.",
  sections: [
    { id: "motifs", title: "Pour quelles demandes ?", blocks: [
      { t: "ul", items: [
        "**Corriger une information :** indiquez la page, le passage concerné et la source qui permet de vérifier.",
        "**Mettre à jour une fiche agence :** les agences du comparatif peuvent signaler un changement d'offre ou d'adresse.",
        "**Exercer vos droits sur vos données :** voir notre [politique de confidentialité](/politique-confidentialite/).",
      ] },
    ] },
    { id: "adresse", title: "Nous écrire", blocks: [
      { t: "note", title: "Adresse en cours de configuration", text: "L'adresse de contact de la rédaction n'a pas encore été communiquée. Elle sera ajoutée sur cette page avant l'ouverture du site au public." },
    ] },
    { id: "prestations", title: "Vous cherchez une agence ?", blocks: [
      { t: "p", text: "Agence Reddit est un média et ne réalise pas de prestations. Pour un accompagnement, consultez notre [comparatif des agences Reddit](/) ou le site de notre partenaire affilié [Skilfut](https://skilfut.com/) (lien sponsorisé)." },
    ] },
  ],
  faq: [],
  sources: [],
};

export default body;
