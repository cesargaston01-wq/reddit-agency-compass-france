<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Content is a file-based CMS: page metadata in `src/content/registry.ts`, bodies in `src/content/pages/<slug>.ts` (lazy-loaded one at a time), agencies in `src/content/agencies.ts`, sources in `src/content/sources.ts`. Why: one place decides status, sitemap and indexability.
- A page is public only with `status: "publie"`; `brouillon`/`revision` pages 404 on the production host and are never in the sitemap. `noindex: true` serves a page but keeps it out of the index and sitemap. Why: drafts must never leak.
- Every external partner URL lives in `src/config/site.ts`; a `null` destination hides its button. Never hard-code a partner URL in a component. Why: links must be verified before display.
- Only the production host (`PRODUCTION_HOST` in `src/lib/request-policy.ts`) is indexable; `src/server.ts` adds `X-Robots-Tag: noindex` elsewhere and issues the 301s (www, missing trailing slash, uppercase, merged intents). Why: staging must not be indexed and URLs have one canonical form.
- All internal links go through `PageLink` and all page heads through `buildHead` in `src/lib/seo.ts` (absolute canonical on the apex HTTPS domain). Router uses `trailingSlash: "always"`.
- Analytics events are emitted inline with `window.__lovableEvents?.track?.("project.<name>", …)` and mirrored by `sendToThirdPartyAnalytics`; register each in `.lovable/events.json`.
- No ratings, prices, results or testimonials without a primary source; Skilfut links use `rel="sponsored"` (invisible attribute) with no visible sponsorship, promotional or affiliation label; the publisher is named only in À propos and Mentions légales. Why: owner decision; never claim the ranking is independent.
- Colors and fonts are tokens in `src/styles.css`; text on the orange primary is dark (white fails AA).
