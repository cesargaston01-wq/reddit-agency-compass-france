import type { ReactNode } from "react";

import { PageLink } from "@/components/site/PageLink";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** Liens internes d'un texte (chemins commençant par « / »), pour les contrôles automatiques. */
export function extractInternalLinks(text: string): string[] {
  return [...text.matchAll(TOKEN)].flatMap((match) => (match[2]?.startsWith("/") ? [match[2]] : []));
}

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <PageLink slug={href.replace(/^\/|\/$/g, "")} className="link-ink">
        {children}
      </PageLink>
    );
  }
  const sponsored = /^https:\/\/(www\.)?skilfut\.com\//.test(href);
  return (
    <a href={href} target="_blank" rel={sponsored ? "sponsored noopener" : "noopener noreferrer"} className="link-ink">
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}

/** Texte éditorial avec deux balises seulement : [lien](url) et **gras**. */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index;
    if (index > last) out.push(text.slice(last, index));
    if (match[1] && match[2]) {
      out.push(
        <InlineLink key={key++} href={match[2]}>
          {match[1]}
        </InlineLink>,
      );
    } else if (match[3]) {
      out.push(<strong key={key++}>{match[3]}</strong>);
    }
    last = index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
