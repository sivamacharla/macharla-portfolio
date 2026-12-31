import { technologies } from '@/content/technologies';

export function Technologies() {
  return (
    <ul className="grid max-w-xl grid-cols-3 gap-y-6 min-[480px]:grid-cols-5 min-[480px]:gap-y-8">
      {technologies.map(({ name, icon, tint }) => (
        <li key={name} className="flex flex-col items-center gap-2.5 text-center text-[0.8125rem] leading-tight text-muted">
          {tint ? (
            <span aria-hidden="true" className="tech-tint size-8 text-ink" style={{ maskImage: `url(/tech/${icon}.svg)` }} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- small local SVG files gain nothing from the image optimizer
            <img src={`/tech/${icon}.svg`} alt="" width={32} height={32} className="size-8" />
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}
