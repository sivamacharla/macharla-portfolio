import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { findProject } from '@/content/projects';
import { skills } from '@/content/skills';
import { technologies } from '@/content/technologies';
import { TechLogo } from './tech-logo';

/** A skill with its logo, if it has one. */
export function SkillName({ name }: { name: string }) {
  const technology = technologies.find((t) => t.name === name || t.skill === name);
  return (
    <span className="inline-flex items-center gap-1.5 align-top">
      {technology ? <TechLogo icon={technology.icon} tint={technology.tint} className="size-4" /> : null}
      {name}
    </span>
  );
}

export function SkillGroups() {
  return (
    <div className="grid gap-x-14 md:grid-cols-2">
      {skills.map((group) => (
        <div key={group.category} data-reveal="up" className="border-t border-line py-7">
          <h4 className="text-lg">{group.category}</h4>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 leading-7">
            {group.items.map((item) => {
              if (typeof item === 'string') return <li key={item}><SkillName name={item} /></li>;
              const tip = `tip-${item.name.replace(/\W+/g, '-').toLowerCase()}`;
              return (
                <li key={item.name} className="tip">
                  <Link href={`/projects/${item.project}`} aria-describedby={tip} className="link">{item.name}</Link>
                  <span role="tooltip" id={tip}><strong className="block font-medium">{findProject(item.project)?.name}</strong>{item.note}</span>
                </li>
              );
            })}
          </ul>
          <details className="details mt-2">
            <summary className="text-[0.95rem]"><ChevronRight className="size-4" aria-hidden="true" />How I use these<span className="sr-only">: {group.category}</span></summary>
            <p className="max-w-[34rem] pt-1 pb-2 text-pretty">{group.practice}</p>
          </details>
        </div>
      ))}
    </div>
  );
}
