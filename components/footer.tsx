import { site } from '@/content/site';
import { Mark } from './mark';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-10 text-[0.95rem] text-muted">
        <p className="flex items-center gap-4">
          <Mark className="h-5 w-7.5 text-ink" />
          {site.name}
        </p>
        <ul className="flex gap-6">
          <li><a className="link" href={site.github}>GitHub</a></li>
          <li><a className="link" href={site.linkedin}>LinkedIn</a></li>
          <li><a className="link" href={`mailto:${site.email}`}>Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
