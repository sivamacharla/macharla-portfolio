import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...projects.map((p) => `/projects/${p.slug}`), '/resume'].map((path) => ({ url: `${siteUrl}${path}` }));
}
