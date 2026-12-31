import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Diagram } from '@/components/diagram';
import { GitHubIcon } from '@/components/icons';
import { Pipeline } from '@/components/pipeline';
import { RichText } from '@/components/rich-text';
import { SectionNav } from '@/components/section-nav';
import { Walkthrough } from '@/components/walkthrough';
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
  ['security', 'Security and reliability'],
  ['evaluation', 'Testing and evaluation'],
  ['deployment', 'Deployment'],
  ['limitations', 'Where it falls short'],
  ['technologies', 'Technologies'],
  ['sources', 'Sources'],
] as const;

function Part({ id, children }: { id: (typeof sections)[number][0]; children: ReactNode }) {
  const title = sections.find(([key]) => key === id)![1];
  return (
    <section aria-labelledby={id} className="border-t border-line py-10 first:border-t-0 first:pt-0 md:py-14">
      <h2 id={id} className="mb-5 text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function Figure({ shot, sizes }: { shot: Screenshot; sizes: string }) {
  return (
    <figure data-reveal="up">
      <Image src={shot.image} alt={shot.alt} sizes={sizes} className="shot" />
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
  const coverImage = <Image src={cover.image} alt={cover.alt} sizes="(min-width: 1248px) 1152px, 100vw" preload className="shot" />;
  const rich = (text: string) => <RichText text={text} sources={sources} />;
  const paragraphs = (texts: string[]) => <div className="space-y-5">{texts.map((t) => <p key={t} className="prose-text">{rich(t)}</p>)}</div>;
  const list = (texts: string[]) => <ul className="prose-text list-disc space-y-3 pl-5 marker:text-muted">{texts.map((t) => <li key={t}>{rich(t)}</li>)}</ul>;

  return (
    <article className="shell pt-10 pb-16 md:pt-14">
      <header>
        <p><Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-accent"><ArrowLeft className="size-4" aria-hidden="true" />All projects</Link></p>
        <h1 className="page-title mt-3">{project.name}</h1>
        <p className="lead mt-4 max-w-[42rem]">{project.summary}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {project.liveDemo ? <a href={project.liveDemo.url} className="button button-solid">Live demo<ArrowRight className="arrow size-4" aria-hidden="true" /></a> : null}
          <a href={project.repository} className={project.liveDemo ? 'button' : 'button button-solid'}><GitHubIcon className="size-4.5" />GitHub</a>
          {project.liveDemo ? null : <span className="text-muted">No live demo yet. The recording below shows it running.</span>}
        </p>
        <p className="mt-4 text-sm text-muted">{project.demoModel}</p>
      </header>
      <section aria-labelledby="brief" className="mt-10 rounded-2xl bg-tint p-6 md:p-8">
        <h2 id="brief" className="mb-4 text-lg">In 30 seconds</h2>
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
          {([['What it does', project.brief.does], ['What I built', project.brief.built], ['Evidence', project.brief.evidence], ['Status', project.brief.status]] as const).map(([label, text]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 text-pretty">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="my-10 md:my-14">
        <figure>
          <Walkthrough slug={project.slug} name={project.name} seconds={project.walkthrough.seconds} description={project.walkthrough.description}>{coverImage}</Walkthrough>
          <figcaption className="mt-3 max-w-[44rem] text-[0.95rem] text-muted">{cover.caption} Recording: {project.walkthrough.description}</figcaption>
        </figure>
      </div>

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <SectionNav sections={sections} page={project.slug} />
        <div>
          <Part id="overview">{paragraphs(project.overview)}</Part>
          <Part id="problem">{paragraphs(project.problem)}</Part>
          <Part id="architecture">
            <p className="prose-text">{rich(project.architecture.intro)}</p>
            <Diagram data={project.architecture.diagram} id={project.slug} />
            <h3 className="mt-12 text-lg">Step by step</h3>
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
                  <h3 className="mb-3 text-lg">{challenge.title}</h3>
                  {paragraphs(challenge.text)}
                </div>
              ))}
            </div>
          </Part>
          <Part id="security">{list(project.security)}</Part>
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
          <Part id="deployment">
            {paragraphs(project.deployment)}
            <p className="prose-text mt-5">
              {project.liveDemo ? (
                <>The <a href={project.liveDemo.url} className="link">live demo</a> runs commit <code className="text-[0.9em]">{project.liveDemo.commit.slice(0, 7)}</code> on Render’s free plan. I last checked it from outside on {project.liveDemo.checked}.</>
              ) : (
                'There is no public deployment yet. A version in a single container, made for a free host, passes its checks on my computer with 512 MB of memory and a tenth of a processor.'
              )}
            </p>
          </Part>
          <Part id="limitations">{list(project.limitations)}</Part>
          <Part id="technologies">
            <dl className="space-y-3">
              {project.technologies.map((t) => (
                <div key={t.group} className="grid gap-x-8 md:grid-cols-[13rem_minmax(0,1fr)]">
                  <dt className="font-medium">{t.group}</dt>
                  <dd>{t.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Part>
          <Part id="sources">
            <p className="mb-5 max-w-[40rem]">
              The numbers in the text refer to these files. Links point to commit <code>{project.commit.slice(0, 7)}</code>, the version described here.
            </p>
            <ol className="meta">
              {sources.map((file, i) => (
                <li key={file} id={`source-${i + 1}`} className="source grid grid-cols-[2rem_minmax(0,1fr)] py-1.5 pl-3">
                  <span className="text-accent">{i + 1}</span>
                  <a href={fileUrl(project, file)} className="link break-words">{file}</a>
                </li>
              ))}
            </ol>
          </Part>
        </div>
      </div>
      <p className="border-t border-line pt-10 text-muted">
        Next project
        <Link href={`/projects/${next.slug}`} className="mt-1 flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent md:text-3xl">{next.name}<ArrowRight className="arrow size-6 shrink-0" aria-hidden="true" /></Link>
      </p>
    </article>
  );
}
