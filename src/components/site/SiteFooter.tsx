import { SITE, SKILFUT } from "@/config/site";
import { PUBLISHED_PAGES, getPage } from "@/content/registry";
import { formatDate } from "@/lib/dates";

import { Logo } from "./Logo";
import { PageLink } from "./PageLink";

const column = (slugs: string[]) =>
  slugs.flatMap((slug) => {
    const page = getPage(slug);
    return page ? [{ slug, label: page.label }] : [];
  });

const COLUMNS = [
  {
    title: "Agences",
    links: [{ slug: "", label: "Top 6 des agences Reddit" }, ...column(PUBLISHED_PAGES.filter((p) => p.cluster === "agences").map((p) => p.slug))],
  },
  {
    title: "Guides",
    links: [
      ...column(["marketing-reddit", "reddit-seo", "reddit-geo", "reddit-chatgpt", "creation-subreddit", "reddit-ads", "reddit-c-est-quoi"]),
      { slug: "guides", label: "Tous les guides" },
    ],
  },
  {
    title: "Le média",
    links: column(["a-propos", "methodologie-comparatif", "politique-editoriale", "contact", "mentions-legales", "politique-confidentialite"]),
  },
];

export function SiteFooter({ onOpenCookieSettings }: { onOpenCookieSettings: () => void }) {
  return (
    <footer className="mt-24 border-t-2 border-foreground bg-card">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{SITE.tagline}.</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Média édité en affiliation avec{" "}
            <a href={SKILFUT.website.url} rel="sponsored noopener" target="_blank" className="link-ink">
              Skilfut
            </a>
            . Nos comparatifs sont des sélections éditoriales non indépendantes, pas des audits de performances.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="kicker">{col.title}</h2>
            <ul className="mt-4 grid gap-2.5">
              {col.links.map((link) => (
                <li key={link.slug}>
                  <PageLink slug={link.slug} className="text-sm text-foreground underline-offset-4 hover:underline">
                    {link.label}
                  </PageLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {SITE.name}. Site indépendant de Reddit, Inc. « Reddit » est une marque de Reddit, Inc. Informations
            vérifiées le {formatDate(SITE.lastVerified)}.
          </p>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="self-start rounded-md text-sm text-foreground underline underline-offset-4 hover:decoration-2 md:self-auto"
          >
            Paramètres des cookies
          </button>
        </div>
      </div>
    </footer>
  );
}
