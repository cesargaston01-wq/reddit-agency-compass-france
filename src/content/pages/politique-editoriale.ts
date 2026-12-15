import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Nos contenus s'appuient sur des sources primaires datées, signalent toute relation commerciale et n'inventent ni chiffre, ni témoignage, ni garantie. Les liens vers notre partenaire Skilfut sont identifiés comme promotionnels.",
  sections: [
    { id: "sources", title: "Sources et vérification", blocks: [
      { t: "ul", items: [
        "Nous privilégions les sources primaires : documentation et communiqués de Reddit, de Google et d'OpenAI, sites officiels des agences.",
        "Chaque source est listée avec sa date, lorsqu'elle en affiche une, et sa date de consultation.",
        "Quand une information manque ou n'est pas vérifiable, nous l'écrivons plutôt que de la combler.",
        "Les exemples fictifs sont signalés comme des scénarios illustratifs.",
      ] },
    ] },
    { id: "affiliation", title: "Affiliation et liens sponsorisés", blocks: [
      { t: "p", text: "Agence Reddit est édité en affiliation avec Skilfut. Les encarts renvoyant vers Skilfut portent la mention « Contenu promotionnel » et leurs liens l'attribut rel=\"sponsored\". La mention d'affiliation est placée à proximité immédiate du classement." },
      { t: "p", text: "Nous ne vendons pas de liens et ne publions pas d'articles sponsorisés non signalés." },
    ] },
    { id: "interdits", title: "Ce que nous ne publions pas", blocks: [
      { t: "ul", items: [
        "De notes ou d'étoiles attribuées aux agences.",
        "De tarifs, de résultats ou de statistiques non sourcés.",
        "De faux témoignages, de fausses captures d'écran.",
        "De promesses de résultat, notamment de citation par une IA.",
      ] },
    ] },
    { id: "ia", title: "Usage de l'intelligence artificielle", blocks: [
      { t: "p", text: "Des outils d'IA peuvent assister la rédaction et la mise en forme. Les faits, les chiffres et les sources sont vérifiés avant publication, et la rédaction reste responsable de ce qui est publié." },
    ] },
    { id: "corrections", title: "Dates et corrections", blocks: [
      { t: "p", text: "Chaque page affiche sa date de publication et de dernière mise à jour. Les erreurs signalées via la page [Contact](/contact/) sont corrigées, et la date de mise à jour est modifiée en conséquence." },
    ] },
  ],
  faq: [],
  sources: [],
};

export default body;
