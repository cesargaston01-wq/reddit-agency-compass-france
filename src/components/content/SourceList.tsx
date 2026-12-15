import type { Source } from "@/content/types";
import { formatDate } from "@/lib/dates";

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <ol className="grid list-decimal gap-3 pl-6 text-sm leading-relaxed marker:font-display marker:font-semibold">
      {sources.map((source) => (
        <li key={source.url ?? `${source.publisher}-${source.title}`}>
          {source.url ? (
            <a href={source.url} target="_blank" rel="noopener noreferrer" className="link-ink font-medium">
              {source.title}
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          ) : (
            <span className="font-medium">{source.title}</span>
          )}
          <span className="text-muted-foreground">
            {" "}
            — {source.publisher}
            {source.date ? `, ${source.date}` : ""}. Consulté le {formatDate(source.accessed)}.
          </span>
        </li>
      ))}
    </ol>
  );
}
