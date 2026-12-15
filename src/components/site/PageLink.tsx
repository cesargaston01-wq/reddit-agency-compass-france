import { Link } from "@tanstack/react-router";
import type { MouseEventHandler, ReactNode } from "react";

interface Props {
  /** Slug d'une page de contenu, "" pour l'accueil, "guides" ou "brouillons". */
  slug: string;
  className?: string | undefined;
  activeClassName?: string | undefined;
  onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
  children: ReactNode;
}

/** Lien interne unique du site : toutes les URL portent une barre oblique finale. */
export function PageLink({ slug, className, activeClassName, onClick, children }: Props) {
  const shared = {
    ...(className ? { className } : {}),
    ...(onClick ? { onClick } : {}),
    ...(activeClassName ? { activeProps: { className: activeClassName, "aria-current": "page" as const } } : {}),
  };
  if (slug === "") {
    return (
      <Link to="/" activeOptions={{ exact: true }} {...shared}>
        {children}
      </Link>
    );
  }
  if (slug === "guides") {
    return (
      <Link to="/guides/" {...shared}>
        {children}
      </Link>
    );
  }
  if (slug === "brouillons") {
    return (
      <Link to="/brouillons/" {...shared}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/$slug/" params={{ slug }} {...shared}>
      {children}
    </Link>
  );
}
