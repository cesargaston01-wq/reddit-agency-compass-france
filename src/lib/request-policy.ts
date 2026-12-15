/** Règles d'URL appliquées avant le rendu : hôte canonique, minuscules, barre oblique finale. */
export const PRODUCTION_HOST = "agencereddit.com";

/** Schéma réellement utilisé par le visiteur, d'après les en-têtes de proxy puis l'URL. */
export function clientScheme(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  if (forwarded === "http" || forwarded === "https") return forwarded;
  const visitor = request.headers.get("cf-visitor");
  if (visitor?.includes('"https"')) return "https";
  if (visitor?.includes('"http"')) return "http";
  return new URL(request.url).protocol.replace(":", "");
}

export function isProductionHost(hostname: string): boolean {
  return hostname.toLowerCase() === PRODUCTION_HOST;
}

const SKIP_PREFIXES = ["/api/", "/cdn-cgi/", "/_", "/@", "/src/", "/node_modules/", "/assets/"];

/**
 * Renvoie l'URL de destination d'une redirection 301, ou `null` si l'URL est déjà canonique.
 * `aliases` associe d'anciens chemins (intentions fusionnées) à leur page de destination.
 */
export function canonicalRedirect(
  url: URL,
  aliases: Record<string, string> = {},
  /** Schéma vu par le visiteur lorsqu'un proxy le transmet ; à défaut, celui de l'URL. */
  clientScheme: string = url.protocol.replace(":", ""),
): string | null {
  const host = url.hostname.toLowerCase();
  const toApex = host === `www.${PRODUCTION_HOST}`;
  // HTTP n'est redirigé que sur le domaine de production (aperçus et tests locaux intacts).
  const toHttps = clientScheme === "http" && (toApex || host === PRODUCTION_HOST);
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

  if (!toApex && !toHttps && path === url.pathname) return null;
  const origin = toApex || toHttps ? `https://${PRODUCTION_HOST}` : url.origin;
  return `${origin}${path}${url.search}`;
}
