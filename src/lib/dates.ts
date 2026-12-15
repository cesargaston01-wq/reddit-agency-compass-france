const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** « 2026-12-15 » devient « 15 décembre 2026 », sans dépendre du fuseau horaire. */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const name = MONTHS[(month ?? 1) - 1] ?? "";
  const d = day === 1 ? "1er" : String(day ?? "");
  return `${d} ${name} ${year ?? ""}`.trim();
}
