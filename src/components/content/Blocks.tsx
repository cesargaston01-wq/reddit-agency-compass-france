import type { Block } from "@/content/types";

import { RichText } from "./RichText";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid gap-5 text-[1.0625rem] leading-[1.75] text-foreground">
      {blocks.map((block, index) => {
        switch (block.t) {
          case "p":
            return (
              <p key={index}>
                <RichText text={block.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={index} className="mt-3 text-xl font-semibold">
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="grid list-disc gap-2 pl-6 marker:text-primary">
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="grid list-decimal gap-2 pl-6 marker:font-display marker:font-semibold">
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={index} className="rounded-2xl border border-border bg-card p-4 md:p-6">
                <table className="table-stack">
                  <caption>{block.caption}</caption>
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th key={cell} scope="col">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, cellIndex) =>
                          cellIndex === 0 ? (
                            <th key={cellIndex} scope="row">
                              <RichText text={cell} />
                            </th>
                          ) : (
                            <td key={cellIndex} data-label={block.head[cellIndex]}>
                              <RichText text={cell} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return (
              <aside key={index} className="rounded-2xl border-l-4 border-primary bg-accent p-5">
                <p className="font-display font-semibold">{block.title}</p>
                <p className="mt-1.5 text-base leading-relaxed">
                  <RichText text={block.text} />
                </p>
              </aside>
            );
          case "exemple":
            return (
              <aside key={index} className="rounded-2xl border border-border bg-card p-5">
                <p className="kicker">Exemple</p>
                <p className="mt-2 font-display font-semibold">{block.title}</p>
                <p className="mt-1.5 text-base leading-relaxed">
                  <RichText text={block.text} />
                </p>
              </aside>
            );
          case "def":
            return (
              <dl key={index} className="rounded-2xl border border-foreground bg-card p-5">
                <dt className="font-display text-lg font-semibold">{block.term}</dt>
                <dd className="mt-1.5 text-base leading-relaxed">
                  <RichText text={block.text} />
                </dd>
              </dl>
            );
        }
      })}
    </div>
  );
}
