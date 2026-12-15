import { createFileRoute } from "@tanstack/react-router";

import { absoluteUrl, pagePath } from "@/config/site";
import { GUIDES_HUB, HOME, INDEXABLE_PAGES } from "@/content/registry";

/** Uniquement les pages publiées, canoniques et indexables, avec leur date réelle de mise à jour. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const entries = [
          { path: "/", lastmod: HOME.updatedAt },
          { path: "/guides/", lastmod: GUIDES_HUB.updatedAt },
          ...INDEXABLE_PAGES.map((page) => ({ path: pagePath(page.slug), lastmod: page.updatedAt })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((entry) => `  <url><loc>${absoluteUrl(entry.path)}</loc><lastmod>${entry.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;
        return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
