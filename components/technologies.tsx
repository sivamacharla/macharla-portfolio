'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Technology } from '@/content/technologies';

interface Props {
  groups: { group: string; items: Technology[] }[];
  projectNames: Record<string, string>;
}

/** Black logos take the text color, so they stay visible in the dark theme. */
function Logo({ icon, tint }: Pick<Technology, 'icon' | 'tint'>) {
  const file = `/tech/${icon}.svg`;
  if (tint) return <span aria-hidden="true" className="tech-tint size-6" style={{ maskImage: `url(${file})` }} />;
  // eslint-disable-next-line @next/next/no-img-element -- small local SVG files gain nothing from the image optimizer
  return <img src={file} alt="" width={24} height={24} className="size-6" />;
}

/** Choosing a technology shows where it was used. */
export function Technologies({ groups, projectNames }: Props) {
  const all = groups.flatMap((g) => g.items);
  const [name, setName] = useState(all[0]!.name);
  const chosen = all.find((t) => t.name === name)!;

  return (
    <div>
      <div className="space-y-4 sm:space-y-2">
        {groups.map(({ group, items }) => (
          <div key={group} role="group" aria-label={group} className="sm:grid sm:grid-cols-[4.75rem_minmax(0,1fr)] sm:items-center">
            <p aria-hidden="true" className="mb-1 text-sm text-muted sm:mb-0">{group}</p>
            <div className="grid grid-cols-4 gap-1 sm:grid-cols-5">
              {items.map((t) => (
                <button key={t.name} type="button" aria-pressed={t.name === name} onClick={() => setName(t.name)} className="tech">
                  <Logo icon={t.icon} tint={t.tint} />
                  <span>{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-[6.5rem] border-t border-line pt-3 text-[0.95rem] sm:min-h-[5.5rem]">
        <p className="font-semibold">Where I used {chosen.name}</p>
        {chosen.jobs.length ? <p>At work: {chosen.jobs.join(', ')}</p> : null}
        {chosen.projects.length ? (
          <p>
            Projects:{' '}
            {chosen.projects.map((slug, i) => (
              <span key={slug}>{i ? ', ' : ''}<Link href={`/projects/${slug}`} className="link">{projectNames[slug]}</Link></span>
            ))}
          </p>
        ) : null}
        {chosen.note ? <p className="text-muted">{chosen.note}</p> : null}
      </div>
    </div>
  );
}
