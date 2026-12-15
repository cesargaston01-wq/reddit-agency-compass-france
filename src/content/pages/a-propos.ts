import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Agence Reddit est un média francophone consacré au marketing sur Reddit, édité avec l'agence Skilfut. Cette information est signalée sur chaque page où elle peut éclairer le contenu.",
  sections: [
    { id: "mission", title: "Notre mission", blocks: [
      { t: "p", text: "Aider les marques francophones à comprendre Reddit et à choisir un prestataire en connaissance de cause. Nous publions un [comparatif d'agences](/) et des guides sur le [marketing Reddit](/marketing-reddit/), le [SEO](/reddit-seo/), les [communautés](/creation-subreddit/) et la [publicité](/reddit-ads/)." },
    ] },
    { id: "skilfut", title: "L'édition du média", blocks: [
      { t: "p", text: "Agence Reddit est un média édité avec [Skilfut](https://skilfut.com/). Concrètement : Skilfut figure en première position de notre comparatif et des encarts promotionnels identifiés renvoient vers son site." },
      { t: "p", text: "Notre sélection d'agences est éditoriale. Ce n'est pas un audit de performances. Les règles que nous nous imposons sont décrites dans notre [politique éditoriale](/politique-editoriale/) et notre [méthodologie](/methodologie-comparatif/)." },
    ] },
    { id: "redaction", title: "Qui écrit ?", blocks: [
      { t: "p", text: "Les contenus sont signés « Rédaction Agence Reddit ». Nous avons choisi une signature collective plutôt que des noms d'auteurs que nous ne pourrions pas attester. Les faits cités renvoient à des sources primaires, listées en bas de chaque page avec leur date." },
    ] },
    { id: "independance", title: "Indépendance vis-à-vis de Reddit", blocks: [
      { t: "p", text: "Agence Reddit n'est ni affilié à Reddit, Inc., ni approuvé par elle. « Reddit » est une marque de Reddit, Inc., utilisée ici pour désigner la plateforme." },
    ] },
  ],
  faq: [],
  sources: [S.skilfut],
};

export default body;
