import type { Faq } from "@/content/types";

import { RichText } from "./RichText";

/** FAQ en <details> : lisible et utilisable sans JavaScript. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-border border-y-2 border-foreground">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold">{item.q}</h3>
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-foreground text-base transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-base leading-relaxed text-foreground">
            <RichText text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
