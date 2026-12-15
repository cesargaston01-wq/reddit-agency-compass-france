import { isProductionHost } from "./request-policy";
import { readSiteEnv } from "./site-env.functions";

export interface SiteEnv {
  /** Vrai uniquement sur agencereddit.com : aperçus et brouillons restent non indexables. */
  production: boolean;
}

/** À appeler dans un loader : lit l'hôte côté serveur, ou dans le navigateur après hydratation. */
export async function getSiteEnv(): Promise<SiteEnv> {
  if (typeof window !== "undefined") {
    return { production: isProductionHost(window.location.hostname) };
  }
  return readSiteEnv();
}
