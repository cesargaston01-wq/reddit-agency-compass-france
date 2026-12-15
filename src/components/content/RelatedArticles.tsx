import { PageLink } from "@/components/site/PageLink";
import { CLUSTER_LABELS, getPage, isPublished } from "@/content/registry";
import { sendToThirdPartyAnalytics } from "@/lib/analytics";

export function RelatedArticles({ from, slugs }: { from: string; slugs: string[] }) {
  const pages = slugs.flatMap((slug) => {
    const page = getPage(slug);
    return page && isPublished(page) ? [page] : [];
  });
  if (pages.length === 0) return null;

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {pages.map((page) => (
        <li key={page.slug}>
          <PageLink
            slug={page.slug}
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground"
            onClick={() => {
              const properties = { from, to: page.slug };
              window.__lovableEvents?.track?.("project.related_article_click", properties);
              sendToThirdPartyAnalytics("related_article_click", properties);
            }}
          >
            <span className="kicker">{CLUSTER_LABELS[page.cluster]}</span>
            <span className="mt-2 font-display text-lg font-semibold leading-snug group-hover:underline">
              {page.label}
            </span>
            <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{page.description}</span>
          </PageLink>
        </li>
      ))}
    </ul>
  );
}
