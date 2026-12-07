import { BRAND } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 font-mono-code text-[var(--muted-foreground)] md:flex-row md:items-center">
        <span className="text-[var(--foreground)]">{BRAND.name}</span>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${BRAND.email}`}
            className="transition-colors hover:text-[var(--primary)]"
          >
            {BRAND.email}
          </a>
          <span className="text-[var(--foreground)]/70">{BRAND.linkedinLabel}</span>
          <span className="text-[var(--foreground)]/70">{BRAND.githubLabel}</span>
        </div>

        <span>{BRAND.copyright}</span>
      </div>
    </footer>
  );
}
