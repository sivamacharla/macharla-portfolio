import { site } from '@/content/site';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted">
        <p>
          {site.name}, {site.location}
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
