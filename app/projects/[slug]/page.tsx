import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { GitHubIcon } from '@/components/icons';
import { Pipeline } from '@/components/pipeline';
import { RichText } from '@/components/rich-text';
import { findProject, projects } from '@/content/projects';
import type { Screenshot } from '@/content/projects/types';
import { citedFiles, fileUrl } from '@/lib/citations';

type Props = PageProps<'/projects/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  const { image, alt } = project.screenshots[0];
  const url = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: project.name, description: project.summary, images: [{ url: image.src, width: image.width, height: image.height, alt }] },
  };
}

const sections = [
  ['overview', 'Overview'],
  ['problem', 'The problem'],
  ['architecture', 'Architecture'],
  ['contributions', 'What I built'],
  ['challenges', 'Hard parts'],
  ['evaluation', 'Testing and evaluation'],
  ['limitations', 'Where it falls short'],
  ['technologies', 'Technologies'],
  ['sources', 'Sources'],
] as const;

function Part({ id, children }: { id: (typeof sections)[number][0]; children: ReactNode }) {
  const title = sections.find(([key]) => key === id)![1];
  return (
    <section aria-labelledby={id} className="border-t border-line py-10 first:border-t-0 first:pt-0 md:py-14">
      <h2 id={id} className="mb-6 text-2xl font-semibold md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Figure({ shot, sizes, preload = false }: { shot: Screenshot; sizes: string; preload?: boolean }) {
  return (
    <figure>
      <Image src={shot.image} alt={shot.alt} sizes={sizes} preload={preload} className="shot" />
      <figcaption className="mt-3 max-w-[44rem] text-[0.95rem] text-muted">{shot.caption}</figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const sources = citedFiles(project);
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const [cover, ...gallery] = project.screenshots;
  const rich = (text: string) => <RichText text={text} sources={sources} />;
  const paragraphs = (texts: string[]) => <div className="space-y-5">{texts.map((t) => <p key={t} className="prose-text">{rich(t)}</p>)}</div>;
  const list = (texts: string[]) => <ul className="prose-text list-disc space-y-3 pl-5 marker:text-muted">{texts.map((t) => <li key={t}>{rich(t)}</li>)}</ul>;

  return (
    <article className="shell pt-10 pb-16 md:pt-14">
      <header>
        <p><Link href="/#projects" className="link">All projects</Link></p>
        <h1 className="display mt-6 max-w-[62rem] text-[clamp(2.3rem,6vw,4.75rem)] leading-[1.02]">{project.name}</h1>
        <p className="mt-6 max-w-[44rem] font-serif text-[1.3rem] leading-normal text-pretty md:text-2xl">{project.summary}</p>
        <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={project.repository} className="button button-solid"><GitHubIcon className="size-4.5" />View the repository</a>
          {project.liveDemo ? <a href={project.liveDemo} className="button">Open the live demo</a> : <span className="text-muted">No public demo. The README explains how to run it locally.</span>}
        </p>
      </header>
      <div className="my-12 md:my-16"><Figure shot={cover} sizes="(min-width: 1248px) 1152px, 100vw" preload /></div>

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="On this page" className="mb-12 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
          <ul className="flex flex-wrap gap-x-5 lg:block">
            {sections.map(([id, title]) => <li key={id}><a href={`#${id}`} className="block py-1.5 text-muted hover:text-accent">{title}</a></li>)}
          </ul>
        </nav>
        <div>
          <Part id="overview">{paragraphs(project.overview)}</Part>
          <Part id="problem">{paragraphs(project.problem)}</Part>
          <Part id="architecture">
            <p className="prose-text">{rich(project.architecture.intro)}</p>
            <Pipeline steps={project.architecture.steps} sources={sources} />
          </Part>
          {gallery.length ? (
            <div className="space-y-12 pb-10 md:pb-14">
              {gallery.map((shot) => <Figure key={shot.caption} shot={shot} sizes="(min-width: 1248px) 890px, 100vw" />)}
            </div>
          ) : null}
          <Part id="contributions">{list(project.contributions)}</Part>
          <Part id="challenges">
            <div className="space-y-10">
              {project.challenges.map((challenge) => (
                <div key={challenge.title}>
                  <h3 className="mb-3 text-xl font-semibold">{challenge.title}</h3>
                  {paragraphs(challenge.text)}
                </div>
              ))}
            </div>
          </Part>
          <Part id="evaluation">
            <p className="prose-text">{rich(project.evaluation.intro)}</p>
            <dl className="my-8 max-w-[46rem]">
              {project.evaluation.results.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                  <dt>{r.label}</dt>
                  <dd className="shrink-0 text-right text-lg font-semibold tabular-nums">{r.value}</dd>
                </div>
              ))}
            </dl>
            {paragraphs(project.evaluation.notes)}
          </Part>
          <Part id="limitations">{list(project.limitations)}</Part>
          <Part id="technologies">
            <dl className="space-y-3">
              {project.technologies.map((t) => (
                <div key={t.group} className="grid gap-x-8 md:grid-cols-[13rem_minmax(0,1fr)]">
                  <dt className="font-semibold">{t.group}</dt>
                  <dd>{t.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Part>
          <Part id="sources">
            <p className="mb-5 max-w-[40rem]">
              The numbers in the text refer to these files. Links point to commit <code>{project.commit.slice(0, 7)}</code>, the version described here.
            </p>
            <ol className="text-[0.95rem]">
              {sources.map((file, i) => (
                <li key={file} id={`source-${i + 1}`} className="source grid grid-cols-[2rem_minmax(0,1fr)] py-1.5 pl-3">
                  <span className="font-semibold text-accent">{i + 1}</span>
                  <a href={fileUrl(project, file)} className="link break-words">{file}</a>
                </li>
              ))}
            </ol>
          </Part>
        </div>
      </div>
      <p className="border-t border-line pt-10 text-muted">
        Next project
        <Link href={`/projects/${next.slug}`} className="mt-1 block text-2xl font-semibold text-ink hover:text-accent md:text-3xl">{next.name}</Link>
      </p>
    </article>
  );
}
