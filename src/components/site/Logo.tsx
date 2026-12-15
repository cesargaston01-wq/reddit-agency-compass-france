/** Logo typographique original : un fil de discussion stylisé, sans reprise de l'identité de Reddit. */
export function LogoMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} width="32" height="32">
      <rect width="32" height="32" rx="8" fill="var(--color-foreground)" />
      <rect x="7" y="8" width="18" height="4" rx="2" fill="var(--color-primary)" />
      <rect x="11" y="14" width="14" height="4" rx="2" fill="var(--color-background)" />
      <rect x="15" y="20" width="10" height="4" rx="2" fill="var(--color-background)" opacity="0.55" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="size-8 shrink-0" />
      <span className="font-display text-lg font-bold leading-none tracking-tight">
        Agence<span className="text-brand-ink">&nbsp;Reddit</span>
      </span>
    </span>
  );
}
