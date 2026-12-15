import { useRef } from "react";

import { Logo } from "./Logo";
import { NAV } from "./nav";
import { PageLink } from "./PageLink";

export function SiteHeader() {
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const closeMobile = () => mobileMenu.current?.removeAttribute("open");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <PageLink slug="" className="rounded-md">
          <Logo />
          <span className="sr-only"> — retour à l'accueil</span>
        </PageLink>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.label} className="group relative">
                <PageLink
                  slug={item.slug}
                  className="inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  activeClassName="bg-accent"
                >
                  {item.label}
                </PageLink>
                {item.children.length > 1 ? (
                  <ul className="invisible absolute left-0 top-full z-50 min-w-64 rounded-xl border border-border bg-card p-2 opacity-0 shadow-card transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.children.map((child) => (
                      <li key={child.slug}>
                        <PageLink
                          slug={child.slug}
                          className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-accent"
                        >
                          {child.label}
                        </PageLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <details ref={mobileMenu} className="group lg:hidden">
          <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-foreground px-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid gap-1">
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="block h-0.5 w-4 bg-foreground" />
            </span>
            Menu
          </summary>
          <nav
            aria-label="Navigation principale (mobile)"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background shadow-card"
          >
            <ul className="container-page grid gap-1 py-4">
              {NAV.map((item) => (
                <li key={item.label}>
                  <PageLink
                    slug={item.slug}
                    onClick={closeMobile}
                    className="block rounded-lg px-3 py-3 font-display text-lg font-semibold hover:bg-accent"
                  >
                    {item.label}
                  </PageLink>
                  {item.children.length > 1 ? (
                    <ul className="mb-2 ml-3 grid gap-0.5 border-l border-border pl-3">
                      {item.children.map((child) => (
                        <li key={child.slug}>
                          <PageLink
                            slug={child.slug}
                            onClick={closeMobile}
                            className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                          >
                            {child.label}
                          </PageLink>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
