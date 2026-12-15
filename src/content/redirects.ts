import { PAGES, getPage, isPublished } from "./registry";

/**
 * Redirections 301 des intentions fusionnées. Une redirection n'est active que si la page de
 * destination est publiée ; sinon l'ancien chemin répond 404 en production.
 */
export const REDIRECT_ALIASES: Record<string, string> = {
  // L'accueil est le comparatif : pas de page dupliquée.
  "/meilleures-agences-reddit/": "/",
  "/accueil/": "/",
  ...Object.fromEntries(
    PAGES.flatMap((page) => {
      const target = page.mergedInto ? getPage(page.mergedInto) : undefined;
      return target && isPublished(target) ? [[`/${page.slug}/`, `/${target.slug}/`]] : [];
    }),
  ),
};
