import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { isProductionHost } from "./request-policy";

/** Indique si la requête arrive sur le domaine de production (seul hôte indexable). */
export const readSiteEnv = createServerFn({ method: "GET" }).handler(() => {
  const hostname = new URL(getRequest().url).hostname;
  return { production: isProductionHost(hostname) };
});
