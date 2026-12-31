'use client';

import { useMemo } from 'react';
import { useScrollSpy } from '@/lib/use-scroll-spy';

/** The table of contents of a case study. Marks the part being read. */
export function SectionNav({ sections, page }: { sections: readonly (readonly [id: string, title: string])[]; page: string }) {
  const ids = useMemo(() => sections.map(([id]) => id), [sections]);
  const active = useScrollSpy(ids, page);
  return (
    <nav aria-label="On this page" className="mb-12 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
      <ul className="flex flex-wrap gap-x-5 lg:block lg:border-l lg:border-line">
        {sections.map(([id, title]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="section-link">{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
