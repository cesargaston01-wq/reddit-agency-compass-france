import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { ConsentBanner } from "@/components/site/ConsentBanner";
import { PageLink } from "@/components/site/PageLink";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ANALYTICS, SITE } from "@/config/site";
import { CONSENT_DEFAULTS_SCRIPT } from "@/lib/consent-defaults";
import { getSiteEnv } from "@/lib/site-env";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="container-page py-24 md:py-32">
      <p className="kicker">Erreur 404</p>
      <h1 className="mt-4 max-w-2xl text-4xl font-bold md:text-6xl">Cette page n'existe pas</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        L'adresse est peut-être erronée, ou la page a été déplacée. Reprenez depuis le comparatif ou parcourez nos
        guides.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <PageLink
          slug=""
          className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 font-display font-semibold text-primary-foreground"
        >
          Voir le Top 6 des agences
        </PageLink>
        <PageLink
          slug="guides"
          className="inline-flex min-h-12 items-center rounded-full border border-foreground px-6 font-display font-semibold"
        >
          Tous les guides
        </PageLink>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="container-page py-24">
      <h1 className="text-3xl font-bold">Cette page n'a pas pu s'afficher</h1>
      <p className="mt-3 text-muted-foreground">Une erreur est survenue de notre côté. Vous pouvez réessayer.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 font-display font-semibold text-primary-foreground"
        >
          Réessayer
        </button>
        <a href="/" className="inline-flex min-h-12 items-center rounded-full border border-foreground px-6 font-display font-semibold">
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => getSiteEnv(),
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE.name} — ${SITE.tagline}` },
      { name: "description", content: SITE.description },
      { name: "author", content: SITE.editorialSignature },
      { name: "theme-color", content: "#FAFAF8" },
      { property: "og:title", content: `${SITE.name} — ${SITE.tagline}` },
      { property: "og:description", content: SITE.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      // Seul le domaine de production est indexable : aperçus et staging restent en noindex.
      ...(loaderData?.production ? [] : [{ name: "robots", content: "noindex, nofollow" }]),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preload", href: "/fonts/space-grotesk-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: "/fonts/inter-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
    scripts: [
      { children: CONSENT_DEFAULTS_SCRIPT },
      // Mesure tierce optionnelle : chargée uniquement si un identifiant est configuré.
      ...(ANALYTICS.ga4MeasurementId
        ? [
            {
              src: `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.ga4MeasurementId}`,
              defer: true,
            },
            {
              children: `gtag("js", new Date());gtag("config", ${JSON.stringify(ANALYTICS.ga4MeasurementId)});`,
            },
          ]
        : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div inert={blocked} className="flex min-h-dvh flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-background"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <SiteFooter onOpenCookieSettings={() => setSettingsOpen(true)} />
      </div>
      <ConsentBanner
        onPolicyPage={pathname.startsWith("/politique-confidentialite")}
        settingsOpen={settingsOpen}
        onSettingsOpenChange={setSettingsOpen}
        onBlockingChange={setBlocked}
      />
    </QueryClientProvider>
  );
}
