import { Check, ChevronRight, Download, Mail } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ContactForm } from '@/components/contact-form';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Section } from '@/components/section';
import { Technologies } from '@/components/technologies';
import { Walkthrough } from '@/components/walkthrough';
import { experience } from '@/content/experience';
import { findProject, projects } from '@/content/projects';
import type { Project } from '@/content/projects/types';
import { education, site } from '@/content/site';
import { skills } from '@/content/skills';
import { technologies } from '@/content/technologies';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = { alternates: { canonical: '/' }, openGraph: { url: '/' } };

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: siteUrl,
  jobTitle: ['AI Engineer', 'Full-Stack Software Engineer'],
  description: site.description,
  worksFor: { '@type': 'Organization', name: experience[0]?.company },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  address: { '@type': 'PostalAddress', addressLocality: 'Kent', addressRegion: 'OH', addressCountry: 'US' },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['Generative AI', 'Large language model applications', 'Retrieval-augmented generation', 'Python', 'TypeScript'],
};

function Hero() {
  return (
    <div className="shell grid gap-x-16 gap-y-10 pt-9 pb-12 md:pt-12 lg:grid-cols-[minmax(0,1fr)_30rem] lg:pb-10">
      <section aria-labelledby="name">
        <h1 id="name" className="display text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.05]">Hey, I’m Macharla&nbsp;Vimjam.</h1>
        <div className="mt-5 max-w-[37rem] space-y-3.5 font-serif text-[1.125rem] leading-[1.55] text-pretty md:text-[1.2rem]">
          {site.intro.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
          <a href="#projects" className="button button-solid">View my work</a>
          <a href={site.resume} download className="button"><Download className="size-4" aria-hidden="true" />Download resume</a>
        </div>
        <ul className="mt-3 -ml-2 flex flex-wrap">
          <li><a href={site.github} className="flex min-h-11 items-center gap-2 px-2 font-medium hover:text-accent"><GitHubIcon />GitHub</a></li>
          <li><a href={site.linkedin} className="flex min-h-11 items-center gap-2 px-2 font-medium hover:text-accent"><LinkedInIcon />LinkedIn</a></li>
          <li><a href="#contact" className="flex min-h-11 items-center gap-2 px-2 font-medium hover:text-accent"><Mail className="size-5" aria-hidden="true" />Contact</a></li>
        </ul>
      </section>
      <section aria-labelledby="technologies">
        <h2 id="technologies" className="mb-4 text-lg font-semibold">What I work with</h2>
        <Technologies groups={technologies} projectNames={Object.fromEntries(projects.map((p) => [p.slug, p.name]))} />
      </section>
    </div>
  );
}

const anyLive = projects.some((p) => p.liveDemo);

function Feature({ project, lead, flip }: { project: Project; lead: boolean; flip: boolean }) {
  const [shot] = project.screenshots;
  const image = <Image src={shot.image} alt={shot.alt} sizes="(min-width: 1248px) 690px, (min-width: 1024px) 58vw, 100vw" preload={lead} className="shot" />;
  return (
    <article className="grid items-start gap-x-12 gap-y-6 border-t border-line py-10 first:border-t-0 first:pt-0 last:pb-0 md:py-14 lg:grid-cols-12">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-last' : ''}`}>
        {project.walkthrough ? <Walkthrough slug={project.slug} name={project.name} {...project.walkthrough}>{image}</Walkthrough> : image}
      </div>
      <div className="lg:col-span-5">
        <h3 className="text-2xl font-semibold md:text-[1.9rem]"><Link href={`/projects/${project.slug}`} className="hover:text-accent">{project.name}</Link></h3>
        <p className="prose-text mt-3">{project.pitch}</p>
        <ul className="mt-4 space-y-2">
          {project.capabilities.map((text) => (
            <li key={text} className="grid grid-cols-[1.35rem_minmax(0,1fr)]"><Check className="mt-1 size-4 text-accent" aria-hidden="true" />{text}</li>
          ))}
        </ul>
        <p className="mt-4 text-[0.95rem] text-muted">{project.stack.join(', ')}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          {project.liveDemo ? <a href={project.liveDemo.url} className="button button-solid" aria-label={`Open the live demo of ${project.name}`}>Open the live demo</a> : null}
          <Link href={`/projects/${project.slug}`} className={project.liveDemo ? 'button' : 'button button-solid'} aria-label={`Read the case study: ${project.name}`}>Read the case study</Link>
          <a href={project.repository} className="flex min-h-11 items-center gap-2 font-medium hover:text-accent" aria-label={`Source on GitHub: ${project.name}`}><GitHubIcon />Source</a>
        </p>
        {anyLive ? (
          <p className="mt-3 text-sm text-muted">{project.liveDemo ? 'Free hosting: the first page can take a minute or two to load.' : 'No live demo yet. The recording shows it running on my computer.'}</p>
        ) : null}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Featured projects" wide>
      <p className="prose-text -mt-4 mb-8">Four working applications. The screenshots and recordings show the real software, on synthetic data.{anyLive ? '' : ' Live demos are not online yet.'}</p>
      <div>{projects.map((project, i) => <Feature key={project.slug} project={project} lead={i === 0} flip={i % 2 === 1} />)}</div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {experience.map((role) => (
          <li key={role.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold md:text-2xl">{role.company}</h3>
              <p className="text-muted">
                <time dateTime={role.dates.start}>{role.dates.label.split(' – ')[0]}</time>
                {' – '}
                {role.dates.end ? <time dateTime={role.dates.end}>{role.dates.label.split(' – ')[1]}</time> : 'Present'}
              </p>
            </div>
            <p className="font-medium">{role.title}</p>
            <p className="prose-text mt-3">{role.summary}</p>
            {role.results.length ? (
              <dl className="mt-5 grid max-w-[46rem] gap-x-8 gap-y-2 sm:grid-cols-2">
                {role.results.map((result) => (
                  <div key={result.text} className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-baseline">
                    <dt className="text-lg font-semibold text-accent">{result.figure}</dt>
                    <dd className="text-[0.95rem] leading-snug">{result.text}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <details className="details mt-3">
              <summary><ChevronRight className="size-4" aria-hidden="true" />More about my work at {role.company}</summary>
              <div className="mt-2 max-w-[42rem]">
                <ul className="list-disc space-y-2 pl-5 marker:text-muted">
                  {[...role.responsibilities, ...role.contributions].map((text) => <li key={text}>{text}</li>)}
                </ul>
                <p className="mt-4 text-[0.95rem] text-muted"><span className="font-medium text-ink">Technologies:</span> {role.technologies.join(', ')}</p>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <p className="prose-text">Linked skills come from a public project rather than a job, and lead to the case study where I used them.</p>
      <dl className="mt-8">
        {skills.map((group) => (
          <div key={group.category} className="grid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[14rem_minmax(0,1fr)]">
            <dt className="font-semibold">{group.category}</dt>
            <dd>
              {group.items.map((item, i) => (
                <span key={typeof item === 'string' ? item : item.name}>
                  {i ? ', ' : ''}
                  {typeof item === 'string' ? item : <Link href={`/projects/${item.project}`} title={findProject(item.project)?.name} className="link">{item.name}</Link>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Contact() {
  const details = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: 'macharla-vimjam', href: site.linkedin },
    { label: 'GitHub', value: 'sivamacharla', href: site.github },
    { label: 'Location', value: site.location },
  ];
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <ContactForm to={site.email} canSend={Boolean(process.env.RESEND_API_KEY)} />
        <dl className="space-y-5 xl:order-last">
          {details.map(({ label, value, href }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="break-words">{href ? <a href={href} className="link">{value}</a> : value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Section id="education" title="Education">
        {education.map((entry) => (
          <div key={entry.school}>
            <h3 className="text-xl font-semibold md:text-2xl">{entry.school}</h3>
            <p className="mt-1 font-medium">{entry.degree}</p>
            <p className="text-muted">{entry.place}</p>
          </div>
        ))}
      </Section>
      <Contact />
    </>
  );
}
