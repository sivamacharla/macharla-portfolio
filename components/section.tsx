import type { ReactNode } from 'react';

/** A titled section: the heading stays beside its content on wide screens. */
export function Section({ id, title, children, wide = false }: { id: string; title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell">
      <div className={`border-t border-line ${wide ? 'py-10 md:pt-12 md:pb-20' : 'py-14 md:py-20'} ${wide ? '' : 'lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12'}`}>
        <h2 id={`${id}-title`} className={`mb-8 text-2xl font-semibold ${wide ? 'md:text-4xl' : 'lg:sticky lg:top-24 lg:mb-0 lg:self-start'}`}>
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
