import { S, S2 } from "../sources";
import type { PageBody } from "../types";

const body: PageBody = {
  answer:
    "Agence Reddit est un média francophone consacré au marketing sur Reddit. Il est édité en affiliation avec Skilfut, une agence Reddit : cette relation est signalée sur chaque page où elle peut influencer le contenu.",
  sections: [
    { id: "mission", title: "Notre mission", blocks: [
      { t: "p", text: "Aider les marques francophones à comprendre Reddit et à choisir un prestataire en connaissance de cause. Nous publions un [comparatif d'agences](/) et des guides sur le [marketing Reddit](/marketing-reddit/), le [SEO](/reddit-seo/), les [communautés](/creation-subreddit/) et la [publicité](/reddit-ads/)." },
    ] },
    { id: "skilfut", title: "Notre relation avec Skilfut", blocks: [
      { t: "p", text: "Ce site est édité en affiliation avec [Skilfut](https://skilfut.com/). Concrètement : Skilfut figure en première position de notre comparatif, des encarts promotionnels identifiés renvoient vers son site, et ces liens portent l'attribut « sponsored »." },
      { t: "p", text: "Notre sélection d'agences est donc éditoriale et non indépendante. Ce n'est pas un audit de performances. Les règles que nous nous imposons sont décrites dans notre [politique éditoriale](/politique-editoriale/) et notre [méthodologie](/methodologie-comparatif/)." },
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
