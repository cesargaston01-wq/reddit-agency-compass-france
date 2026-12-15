import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { extractInternalLinks } from "@/components/content/RichText";
import { SourceList } from "@/components/content/SourceList";
import { AgencyComparison } from "@/components/home/AgencyComparison";
import { SKILFUT } from "@/config/site";
import { AGENCIES } from "@/content/agencies";
import { HOME_FAQ } from "@/content/home";
import { REDIRECT_ALIASES } from "@/content/redirects";
import { DRAFT_PAGES, HOME, INDEXABLE_PAGES, PAGES, PUBLISHED_PAGES, getPage, loadBody } from "@/content/registry";
import type { PageBody } from "@/content/types";
import { canonicalRedirect, isProductionHost } from "@/lib/request-policy";

const PRIORITY = [
  "agence-marketing-reddit", "agence-reddit-france", "agence-reddit-seo", "agence-reddit-ads",
  "agence-creation-subreddit", "marketing-reddit", "reddit-seo", "reddit-geo", "reddit-chatgpt",
  "creation-subreddit", "subreddit-brande", "subreddit-non-brande", "reddit-ads", "reddit-c-est-quoi",
];
const DRAFTS = [
  "b2b-marketing-reddit", "reddit-acquisition", "reddit-growth-hacking", "reddit-reputation",
  "reddit-referencement-google", "mesurer-visibilite-reddit-ia", "community-management-reddit",
  "developper-communaute-reddit", "prix-reddit-ads", "reddit-ads-b2b", "reddit-ads-vs-google-ads",
  "reddit-ads-vs-meta-ads", "comprendre-reddit", "comment-fonctionne-reddit", "subreddit-definition",
  "karma-reddit", "thread-reddit", "statistiques-reddit",
  "annuaire-subreddits-francophones", "observatoire-reddit-france",
];

function allText(body: PageBody): string[] {
  return [
    body.answer,
    ...body.faq.map((item) => item.a),
    ...body.sections.flatMap((section) =>
      section.blocks.flatMap((block) => {
        if (block.t === "ul" || block.t === "ol") return block.items;
        if (block.t === "table") return block.rows.flat();
        return [block.text];
      }),
    ),
  ];
}

describe("classement", () => {
  it("place Skilfut en premier et respecte l'ordre demandé", () => {
    expect(AGENCIES.map((agency) => agency.name)).toEqual([
      "Skilfut", "Redd Agency", "Netcord", "Foundation Marketing", "RECHO", "InterTeam Marketing",
    ]);
    expect(AGENCIES.map((agency) => agency.rank)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("n'identifie que Skilfut comme participant à l'édition du média", () => {
    expect(AGENCIES.filter((agency) => agency.relation === "edition").map((agency) => agency.name)).toEqual(["Skilfut"]);
    expect(SKILFUT.website.url).toBe("https://skilfut.com/");
  });

  it("ne rend aucun lien vers les sites des cinq autres agences", () => {
    const html = renderToStaticMarkup(createElement(AgencyComparison));
    expect(html).toContain('href="https://skilfut.com/"');
    for (const domain of ["redd-agency.com", "netcord.fr", "foundationinc.co", "recho.co", "interteammarketing.com"]) {
      expect(html).toContain(domain);
      expect(html).not.toContain(`href="https://${domain}`);
      expect(html).not.toContain(`href="https://www.${domain}`);
    }
  });

  it("utilise le titre et la description exacts de l'accueil", () => {
    expect(HOME.title).toBe("Agence Reddit : Top 6 des meilleures agences");
    expect(HOME.h1).toBe(HOME.title);
    expect(HOME.description).toBe(
      "Comparez les 6 meilleures agences Reddit : marketing Reddit, SEO, GEO, création de subreddit et Reddit Ads. Trouvez votre agence spécialisée.",
    );
  });
});

describe("statuts et indexabilité", () => {
  it("publie les 14 pages prioritaires", () => {
    for (const slug of PRIORITY) expect(getPage(slug)?.status, slug).toBe("publie");
  });

  it("garde les 20 brouillons hors des pages publiées et du sitemap", () => {
    expect(DRAFT_PAGES.map((page) => page.slug).sort()).toEqual([...DRAFTS].sort());
    const indexable = new Set(INDEXABLE_PAGES.map((page) => page.slug));
    for (const slug of DRAFTS) expect(indexable.has(slug), slug).toBe(false);
  });

  it("n'indexe pas les pages légales incomplètes", () => {
    const indexable = new Set(INDEXABLE_PAGES.map((page) => page.slug));
    expect(indexable.has("mentions-legales")).toBe(false);
    expect(indexable.has("politique-confidentialite")).toBe(false);
  });

  it("n'a pas de page dupliquant l'accueil", () => {
    expect(getPage("meilleures-agences-reddit")).toBeUndefined();
    expect(REDIRECT_ALIASES["/meilleures-agences-reddit/"]).toBe("/");
  });

  it("ne publie pas de page Contact", () => {
    expect(getPage("contact")).toBeUndefined();
  });

  it("donne à chaque page un titre, une description et un H1 uniques", () => {
    for (const key of ["title", "description", "h1", "slug"] as const) {
      const values = [HOME[key as "title"] ?? "", ...PAGES.filter((page) => !page.mergedInto).map((page) => page[key])];
      expect(new Set(values).size, key).toBe(values.length);
    }
  });
});

describe("contenus publiés", () => {
  it("a un corps complet, sourcé et des liens internes valides pour chaque page publiée", async () => {
    const published = new Set(PUBLISHED_PAGES.map((page) => page.slug));
    for (const page of PUBLISHED_PAGES) {
      const body = await loadBody(page.slug);
      expect(body, page.slug).not.toBeNull();
      if (!body) continue;
      expect(body.answer.length, page.slug).toBeGreaterThan(80);
      if (page.kind !== "institutionnel") {
        expect(body.sections.length, page.slug).toBeGreaterThanOrEqual(4);
        expect(body.faq.length, page.slug).toBeGreaterThanOrEqual(3);
        expect(body.sources.length, page.slug).toBeGreaterThanOrEqual(3);
      }
      for (const link of allText(body).flatMap(extractInternalLinks)) {
        const slug = link.replace(/^\/|\/$/g, "");
        expect(link.endsWith("/"), `${page.slug} → ${link}`).toBe(true);
        expect(slug === "" || slug === "guides" || published.has(slug), `${page.slug} → ${link}`).toBe(true);
      }
      for (const slug of page.related) expect(published.has(slug), `${page.slug} lié à ${slug}`).toBe(true);

      const sourcesHtml = renderToStaticMarkup(createElement(SourceList, { sources: body.sources }));
      for (const domain of ["redd-agency.com", "netcord.fr", "foundationinc.co", "recho.co", "interteammarketing.com"]) {
        expect(sourcesHtml, `${page.slug} ne doit pas lier ${domain}`).not.toContain(domain);
      }
    }
    for (const link of HOME_FAQ.flatMap((item) => extractInternalLinks(item.a))) {
      expect(published.has(link.replace(/^\/|\/$/g, "")), link).toBe(true);
    }
  });
});

describe("règles d'URL", () => {
  const redirect = (url: string) => canonicalRedirect(new URL(url), REDIRECT_ALIASES);

  it("ne considère que le domaine sans www comme production", () => {
    expect(isProductionHost("agencereddit.com")).toBe(true);
    expect(isProductionHost("www.agencereddit.com")).toBe(false);
    expect(isProductionHost("id-preview--abc.lovable.app")).toBe(false);
  });

  it("redirige www, barre oblique manquante, majuscules et intentions fusionnées", () => {
    expect(redirect("https://www.agencereddit.com/reddit-seo/")).toBe("https://agencereddit.com/reddit-seo/");
    expect(redirect("https://agencereddit.com/reddit-seo")).toBe("https://agencereddit.com/reddit-seo/");
    expect(redirect("https://agencereddit.com/Reddit-SEO/?a=1")).toBe("https://agencereddit.com/reddit-seo/?a=1");
    expect(redirect("https://agencereddit.com/reddit-referencement-google/")).toBe("https://agencereddit.com/reddit-seo/");
    expect(redirect("https://agencereddit.com/comprendre-reddit")).toBe("https://agencereddit.com/reddit-c-est-quoi/");
  });

  it("laisse intactes les URL canoniques et les fichiers", () => {
    expect(redirect("https://agencereddit.com/")).toBeNull();
    expect(redirect("https://agencereddit.com/reddit-seo/")).toBeNull();
    expect(redirect("https://agencereddit.com/sitemap.xml")).toBeNull();
    expect(redirect("https://agencereddit.com/favicon.svg")).toBeNull();
    expect(redirect("https://agencereddit.com/_serverFn/abc")).toBeNull();
  });

  it("redirige HTTP vers HTTPS sur le domaine de production uniquement", () => {
    expect(redirect("http://agencereddit.com/reddit-seo/")).toBe("https://agencereddit.com/reddit-seo/");
    expect(redirect("http://www.agencereddit.com/Reddit-SEO")).toBe("https://agencereddit.com/reddit-seo/");
    expect(redirect("http://localhost:8080/reddit-seo/")).toBeNull();
    // Un proxy qui transmet la requête en HTTP mais signale HTTPS ne doit pas boucler.
    expect(canonicalRedirect(new URL("http://agencereddit.com/"), REDIRECT_ALIASES, "https")).toBeNull();
  });

  it("garde l'accueil intemporel, sans millésime", async () => {
    const texts = [HOME.title, HOME.h1, HOME.description, ...HOME_FAQ.flatMap((item) => [item.q, item.a])];
    for (const text of texts) expect(text).not.toMatch(/20\d\d/);
    for (const page of PUBLISHED_PAGES) expect(page.title, page.slug).not.toMatch(/en 20\d\d/);
  });

  it("ne redirige pas un brouillon fusionné vers une page non publiée", () => {
    expect(REDIRECT_ALIASES["/reddit-growth-hacking/"]).toBeUndefined();
  });
});
