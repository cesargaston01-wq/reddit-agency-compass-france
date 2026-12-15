/** Règles d'URL appliquées avant le rendu : hôte canonique, minuscules, barre oblique finale. */
export const PRODUCTION_HOST = "agencereddit.com";

export function isProductionHost(hostname: string): boolean {
  return hostname.toLowerCase() === PRODUCTION_HOST;
}

const SKIP_PREFIXES = ["/api/", "/cdn-cgi/", "/_", "/@", "/src/", "/node_modules/", "/assets/"];

/**
 * Renvoie l'URL de destination d'une redirection 301, ou `null` si l'URL est déjà canonique.
 * `aliases` associe d'anciens chemins (intentions fusionnées) à leur page de destination.
 */
export function canonicalRedirect(url: URL, aliases: Record<string, string> = {}): string | null {
  const host = url.hostname.toLowerCase();
  const toApex = host === `www.${PRODUCTION_HOST}`;
  let path = url.pathname;

  const isAsset =
    SKIP_PREFIXES.some((prefix) => path.startsWith(prefix)) ||
    (/\.[a-z0-9]+$/i.test(path) && !/\/index\.html?$/i.test(path));

  if (!isAsset) {
    path = path.replace(/\/{2,}/g, "/").replace(/\/index\.html?$/i, "/");
    path = path.toLowerCase();
    if (!path.endsWith("/")) path += "/";
    const alias = aliases[path];
    if (alias) path = alias;
  }

  if (!toApex && path === url.pathname) return null;
  const origin = toApex ? `https://${PRODUCTION_HOST}` : url.origin;
  return `${origin}${path}${url.search}`;
}
