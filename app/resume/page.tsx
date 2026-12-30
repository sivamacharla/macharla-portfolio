import { Download, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import { site } from '@/content/site';

const description = `View or download the resume of ${site.name}, AI Engineer and Full-Stack Software Engineer.`;
export const metadata: Metadata = { title: 'Resume', description, alternates: { canonical: '/resume' } };

export default function ResumePage() {
  return (
    <div className="shell py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="display text-[clamp(2rem,4.5vw,3.25rem)]">Resume</h1>
        <p className="flex flex-wrap gap-3">
          <a href={site.resume} download className="button button-solid"><Download className="size-4" aria-hidden="true" />Download PDF</a>
          <a href={site.resume} target="_blank" rel="noopener" className="button"><ExternalLink className="size-4" aria-hidden="true" />Open in a new tab</a>
        </p>
      </div>
      {/* Phone browsers do not show PDFs inside a page, so small screens get the two buttons only. */}
      <iframe src={site.resume} title={`Resume of ${site.name}`} className="mt-8 hidden h-[80vh] min-h-[40rem] w-full rounded-sm border border-line md:block" />
      <p className="mt-8 max-w-[34rem] md:hidden">Open the PDF to read it in your browser, or download a copy.</p>
    </div>
  );
}
