import type { ReactNode } from 'react';

/** A titled section. `aside` keeps the heading beside its content on wide screens. */
export function Section({ id, title, intro, children, aside = false }: { id: string; title: string; intro?: string; children: ReactNode; aside?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell">
      <div className={`border-t border-line py-16 md:py-24 ${aside ? 'lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12' : ''}`}>
        <div data-reveal="up" className={aside ? 'mb-10 lg:mb-0' : 'mb-10 md:mb-14'}>
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          {intro ? <p className="prose-text mt-4 text-muted">{intro}</p> : null}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
