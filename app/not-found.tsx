import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="shell py-20 md:py-28">
      <h1 className="page-title">Page not found</h1>
      <p className="prose-text mt-6">The address may be mistyped, or the page may have moved.</p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="button button-solid">Go to the home page</Link>
        <Link href="/#projects" className="button">See the projects</Link>
      </p>
    </div>
  );
}
