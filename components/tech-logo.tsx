import type { Technology } from '@/content/technologies';

export function TechLogo({ icon, tint, className = 'size-7' }: Pick<Technology, 'icon' | 'tint'> & { className?: string }) {
  if (tint) return <span aria-hidden="true" className={`tech-tint ${className}`} style={{ maskImage: `url(/tech/${icon}.svg)` }} />;
  // eslint-disable-next-line @next/next/no-img-element -- small local SVG files gain nothing from the image optimizer
  return <img src={`/tech/${icon}.svg`} alt="" width={28} height={28} className={`shrink-0 ${className}`} />;
}
