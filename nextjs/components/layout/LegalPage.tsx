import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  lastUpdated?: string;
  children: ReactNode;
}

export function LegalPage({ title, lastUpdated = "July 23, 2026", children }: LegalPageProps) {
  return (
    <div className="site-shell py-12 sm:py-16">
      <header className="grid gap-6 border-b border-ink pb-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="index-label text-cobalt">Espina Trade policies</p>
          <h1 className="mt-4 font-display text-6xl leading-[0.9] sm:text-8xl">{title}</h1>
        </div>
        <p className="text-sm text-[var(--muted)] lg:text-right">Last updated: {lastUpdated}</p>
      </header>
      <article className="prose-legal mx-auto max-w-3xl py-10 sm:py-14">
        {children}
      </article>
    </div>
  );
}
