import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Le site ne propose ni compte, ni formulaire. Il compte les visites sans vous identifier ; avec votre accord, il mesure aussi les clics et certaines actions. Vous pouvez modifier votre choix à tout moment depuis le lien « Paramètres des cookies » en bas de page.",
  sections: [
    { id: "responsable", title: "Responsable du traitement", blocks: [
      { t: "note", title: "À compléter avant mise en ligne", text: "L'identité et les coordonnées du responsable du traitement seront indiquées ici, en cohérence avec les [mentions légales](/mentions-legales/). Elles n'ont pas encore été communiquées." },
    ] },
    { id: "donnees", title: "Données traitées", blocks: [
      { t: "ul", items: [
        "**Mesure des visites :** pages consultées, provenance, pays, type d'appareil, sans identification de la personne.",
        "**Mesure des actions, avec votre accord :** clics sur les liens vers les agences et vers Skilfut, utilisation du filtre du comparatif, clics sur les articles liés.",
        "**Données techniques :** celles nécessaires à l'affichage et à la sécurité du site.",
      ] },
      { t: "p", text: "Nous ne collectons ni nom, ni adresse électronique, et ne constituons pas de profil publicitaire." },
    ] },
    { id: "consentement", title: "Votre consentement", blocks: [
      { t: "p", text: "Lors de votre première visite, une fenêtre vous propose d'accepter ou de refuser la mesure des actions, avec deux boutons de même importance. Sans réponse de votre part, rien n'est activé. Votre choix est conservé dans votre navigateur ; un refus est redemandé après environ six mois." },
      { t: "p", text: "Si votre navigateur envoie le signal « Global Privacy Control », il est traité comme un refus." },
    ] },
    { id: "prestataires", title: "Prestataires", blocks: [
      { t: "p", text: "La mesure d'audience est fournie par Lovable, qui héberge également le site. Si un autre outil de mesure est ajouté, il sera mentionné ici et soumis au même consentement." },
    ] },
    { id: "liens", title: "Liens vers des sites tiers", blocks: [
      { t: "p", text: "En cliquant sur un lien vers une agence, vers Skilfut ou vers Reddit, vous quittez ce site : ces services appliquent leur propre politique de confidentialité." },
    ] },
    { id: "droits", title: "Vos droits", blocks: [
      { t: "p", text: "Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de limitation concernant vos données, et pouvez introduire une réclamation auprès de la CNIL. Les modalités d'exercice de ces droits seront précisées avant l'ouverture publique du site." },
    ] },
  ],
  faq: [],
  sources: [],
};

export default body;
