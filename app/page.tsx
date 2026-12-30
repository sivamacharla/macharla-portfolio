import { ArrowRight, Download } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ContactForm } from '@/components/contact-form';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Mark } from '@/components/mark';
import { Section } from '@/components/section';
import { experience } from '@/content/experience';
import { findProject, projects } from '@/content/projects';
import { education, site } from '@/content/site';
import { skills } from '@/content/skills';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = { alternates: { canonical: '/' }, openGraph: { url: '/' } };

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: siteUrl,
  jobTitle: ['AI Engineer', 'Software Engineer'],
  description: site.description,
  worksFor: { '@type': 'Organization', name: experience[0]?.company },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  address: { '@type': 'PostalAddress', addressLocality: 'Kent', addressRegion: 'OH', addressCountry: 'US' },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['Generative AI', 'Large language model applications', 'Retrieval-augmented generation', 'Python', 'TypeScript'],
};

function Hero() {
  return (
    <section aria-labelledby="name" className="shell pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="flex items-end justify-between gap-10">
        <h1 id="name" className="display text-[clamp(3.1rem,11.6vw,9.25rem)] leading-[0.9]">
          Macharla <br />Vimjam
        </h1>
        <Mark draw className="mb-3 hidden w-[17%] shrink-0 lg:block" />
      </div>
      <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <p className="text-xl leading-snug font-semibold">AI Engineer &amp;<br className="hidden lg:block" /> Software Engineer</p>
        <div>
          <p className="max-w-[42rem] font-serif text-[1.3rem] leading-normal text-pretty md:text-2xl">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="button button-solid">View projects</a>
            <a href={site.resume} download className="button"><Download className="size-4" aria-hidden="true" />Download resume</a>
            <span className="flex gap-3">
              <a href={site.github} className="flex min-h-11 items-center gap-2 px-2 font-medium hover:text-accent"><GitHubIcon />GitHub</a>
              <a href={site.linkedin} className="flex min-h-11 items-center gap-2 px-2 font-medium hover:text-accent"><LinkedInIcon />LinkedIn</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-16">
        {experience.map((role) => (
          <li key={role.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-semibold md:text-3xl">{role.company}</h3>
              <p className="text-muted">
                <time dateTime={role.dates.start}>{role.dates.label.split(' – ')[0]}</time>
                {' – '}
                {role.dates.end ? <time dateTime={role.dates.end}>{role.dates.label.split(' – ')[1]}</time> : 'Present'}
              </p>
            </div>
            <p className="mt-1 text-lg font-medium">{role.title}</p>
            <div className="mt-5 space-y-3">
              {role.responsibilities.map((text) => <p key={text} className="prose-text">{text}</p>)}
            </div>
            <div className={`mt-7 grid gap-8 ${role.results.length ? 'xl:grid-cols-[minmax(0,1fr)_17rem]' : ''}`}>
              <div>
                <h4 className="font-semibold">Technical contributions</h4>
                <ul className="mt-3 max-w-[40rem] list-disc space-y-2 pl-5 marker:text-muted">
                  {role.contributions.map((text) => <li key={text}>{text}</li>)}
                </ul>
              </div>
              {role.results.length ? (
                <div>
                  <h4 className="font-semibold">Results</h4>
                  <dl className="mt-3 space-y-3">
                    {role.results.map((result) => (
                      <div key={result.text} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline">
                        <dt className="text-xl font-semibold text-accent">{result.figure}</dt>
                        <dd className="text-[0.95rem] leading-snug">{result.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>
            <p className="mt-6 max-w-[46rem] text-[0.95rem] text-muted"><span className="font-medium text-ink">Technologies:</span> {role.technologies.join(', ')}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  const [lead, ...rest] = projects;
  return (
    <Section id="projects" title="Projects" wide>
      <p className="prose-text -mt-3 mb-10 md:mb-14">
        Each case study links its technical claims to the file they describe, and says what was tested, what was not, and where the project falls short.
      </p>
      <article>
        <Image src={lead.screenshots[0].image} alt={lead.screenshots[0].alt} sizes="(min-width: 1248px) 1152px, 100vw" className="shot" />
        <div className="mt-7 grid gap-x-12 gap-y-5 lg:grid-cols-2">
          <h3 className="text-3xl font-semibold md:text-[2.75rem]"><Link href={`/projects/${lead.slug}`} className="hover:text-accent">{lead.name}</Link></h3>
          <div>
            <p className="prose-text">{lead.summary}</p>
            <p className="mt-4 text-muted">{lead.technologies.slice(0, 2).flatMap((t) => t.items).join(', ')}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href={`/projects/${lead.slug}`} className="button button-solid">Read the case study<ArrowRight className="size-4" aria-hidden="true" /></Link>
              <a href={lead.repository} className="link py-2">Source on GitHub</a>
            </p>
          </div>
        </div>
      </article>
      <div className="mt-16">
        {rest.map((project) => (
          <article key={project.slug} className="grid items-start gap-x-12 gap-y-6 border-t border-line py-10 last:pb-0 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:grid-cols-[minmax(0,1fr)_28rem]">
            <div>
              <h3 className="text-2xl font-semibold md:text-3xl"><Link href={`/projects/${project.slug}`} className="hover:text-accent">{project.name}</Link></h3>
              <p className="prose-text mt-3">{project.summary}</p>
              <p className="mt-3 text-muted">{project.technologies.slice(0, 2).flatMap((t) => t.items).join(', ')}</p>
              <p className="mt-4 flex flex-wrap gap-x-6">
                <Link href={`/projects/${project.slug}`} className="link py-2 font-medium" aria-label={`Read the case study: ${project.name}`}>Read the case study</Link>
                <a href={project.repository} className="link py-2" aria-label={`Source on GitHub: ${project.name}`}>Source on GitHub</a>
              </p>
            </div>
            <Image src={project.screenshots[0].image} alt={project.screenshots[0].alt} sizes="(min-width: 1024px) 448px, (min-width: 768px) 352px, 100vw" className="shot" />
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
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
      <Section id="about" title="About">
        <div className="space-y-5">{site.about.map((text) => <p key={text} className="prose-text">{text}</p>)}</div>
      </Section>
      <Experience />
      <Projects />
      <Skills />
      <Section id="education" title="Education">
        {education.map((entry) => (
          <div key={entry.school}>
            <h3 className="text-2xl font-semibold md:text-3xl">{entry.school}</h3>
            <p className="mt-2 text-lg">{entry.degree}</p>
            <p className="text-muted">{entry.place}</p>
          </div>
        ))}
      </Section>
      <Contact />
    </>
  );
}
