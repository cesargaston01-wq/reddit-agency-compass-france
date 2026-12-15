import { createFileRoute } from "@tanstack/react-router";

import { absoluteUrl } from "@/config/site";
import { isProductionHost } from "@/lib/request-policy";

/** Production : exploration ouverte. Aperçus et staging : tout est bloqué. */
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const production = isProductionHost(new URL(request.url).hostname);
        const body = production
          ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`
          : "User-agent: *\nDisallow: /\n";
        return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
      },
    },
  },
});
