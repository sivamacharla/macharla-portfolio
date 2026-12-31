import { ArrowDown, ArrowRight, ArrowUpRight, Check, Download, FileText, Mail } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/contact-form';
import { CopyButton } from '@/components/copy-button';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { LogoPlaque } from '@/components/logo-plaque';
import { TextReveal } from '@/components/motion/text-reveal';
import { ProjectVideo } from '@/components/project-video';
import { Section } from '@/components/section';
import { SkillArchitecture } from '@/components/skill-architecture';
import { SkillGroups } from '@/components/skill-groups';
import { Technologies } from '@/components/technologies';
import { experience } from '@/content/experience';
import { projects } from '@/content/projects';
import type { Project } from '@/content/projects/types';
import { education, site } from '@/content/site';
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
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['Generative AI', 'Large language model applications', 'Retrieval-augmented generation', 'Python', 'TypeScript'],
};

function Hero() {
  return (
    <section aria-labelledby="name" className="shell pt-12 pb-14 md:pt-16">
      <h1 id="name" className="hero-name"><TextReveal text={site.name} /></h1>
      <p className="enter mt-5 text-xl font-medium text-accent md:mt-7 md:text-2xl" style={{ '--i': 1 }}>{site.title}</p>
      <div className="enter lead mt-6 max-w-[48rem] space-y-4" style={{ '--i': 2 }}>
        {site.intro.map((text) => <p key={text}>{text}</p>)}
      </div>
      <div className="enter mt-8 flex flex-wrap items-center gap-3" style={{ '--i': 3 }}>
        <a href="#projects" className="button button-solid">View my work<ArrowDown className="arrow-down size-4" aria-hidden="true" /></a>
        <a href={site.resume} download className="button"><Download className="arrow-down size-4" aria-hidden="true" />Download resume</a>
      </div>
      <ul className="enter mt-4 -ml-2 flex flex-wrap gap-x-2" style={{ '--i': 4 }}>
        <li><a href={site.github} className="flex min-h-11 items-center gap-2 px-2 hover:text-accent"><GitHubIcon />GitHub</a></li>
        <li><a href={site.linkedin} className="flex min-h-11 items-center gap-2 px-2 hover:text-accent"><LinkedInIcon />LinkedIn</a></li>
        <li><a href="#contact" className="flex min-h-11 items-center gap-2 px-2 hover:text-accent"><Mail className="size-5" aria-hidden="true" />Contact</a></li>
      </ul>
    </section>
  );
}

function Showcase() {
  return (
    <section aria-labelledby="technologies" className="shell pb-16 md:pb-24">
      <h2 id="technologies" className="mb-7 text-base font-medium tracking-normal text-muted">Technologies I work with</h2>
      <Technologies />
    </section>
  );
}

const anyLive = projects.some((p) => p.liveDemo);

/** Text and recording side by side, changing sides from one project to the next. Small screens show title, recording, details. */
function Feature({ project, flip }: { project: Project; flip: boolean }) {
  const page = `/projects/${project.slug}`;
  const [text, media] = flip ? (['right', 'left'] as const) : (['left', 'right'] as const);
  return (
    <article className="feature" data-flip={flip || undefined}>
      <div data-reveal={text} className="feature-title">
        <h3 className="text-2xl md:text-[1.75rem]"><Link href={page} className="transition-colors hover:text-accent">{project.name}</Link></h3>
        <p className="prose-text mt-3">{project.pitch}</p>
      </div>
      <div data-reveal={media} className="feature-media">
        <ProjectVideo slug={project.slug} name={project.name} model={project.demoModel} {...project.walkthrough} />
      </div>
      <div data-reveal={text} className="feature-details">
        <ul className="space-y-2">
          {project.capabilities.map((item) => (
            <li key={item} className="grid grid-cols-[1.6rem_minmax(0,1fr)]"><Check className="mt-1 size-4 text-accent" aria-hidden="true" />{item}</li>
          ))}
        </ul>
        <p className="mt-5 text-[0.95rem] text-muted">{project.stack.join(', ')}</p>
        <p className="mt-6 flex flex-wrap items-center gap-2.5">
          {project.liveDemo ? <a href={project.liveDemo.url} className="button button-solid" aria-label={`Live demo of ${project.name}`}>Live demo<ArrowRight className="arrow size-4" aria-hidden="true" /></a> : null}
          <Link href={page} className={project.liveDemo ? 'button' : 'button button-solid'} aria-label={`Case study: ${project.name}`}>Case study<ArrowRight className="arrow size-4" aria-hidden="true" /></Link>
          <a href={project.repository} className="button" aria-label={`GitHub: ${project.name}`}><GitHubIcon className="size-4.5" />GitHub</a>
        </p>
        {project.liveDemo ? <p className="mt-3 text-sm text-muted">Free hosting: the first page can take a minute or two to load.</p> : null}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro={`Four working applications on synthetic data. The videos are recorded walkthroughs of the real software.${anyLive ? '' : ' Public live demos are not online yet.'}`}>
      <div className="space-y-20 lg:space-y-24">
        {projects.map((project, i) => <Feature key={project.slug} project={project} flip={i % 2 === 1} />)}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="How the pieces fit together in the kind of system I build. Choose a layer to see what it does and which of my projects shows it.">
      <SkillArchitecture />
      <p className="mt-4 text-sm text-muted">A representative workflow, not the exact architecture of every project. The case studies have those.</p>
      <h3 data-reveal="up" className="mt-20 mb-3 text-2xl">Skills by area</h3>
      <p data-reveal="up" className="prose-text mb-8 text-muted">Underlined skills come from a public project rather than a job. They link to the case study.</p>
      <SkillGroups />
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education" aside>
      {education.map((entry) => (
        <div key={entry.school} data-reveal="up" className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <LogoPlaque image={entry.logo} name={entry.school} large />
          <div>
            <h3 className="text-xl md:text-2xl">{entry.school}</h3>
            <p className="mt-1">{entry.degree}</p>
          </div>
        </div>
      ))}
    </Section>
  );
}

function Contact() {
  const links = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: <Mail className="size-5" aria-hidden="true" /> },
    { label: 'LinkedIn', value: 'macharla-vimjam', href: site.linkedin, icon: <LinkedInIcon />, action: <ArrowUpRight className="contact-action size-4" aria-hidden="true" /> },
    { label: 'GitHub', value: 'sivamacharla', href: site.github, icon: <GitHubIcon />, action: <ArrowUpRight className="contact-action size-4" aria-hidden="true" /> },
    { label: 'Resume', value: 'View or download', href: '/resume', icon: <FileText className="size-5" aria-hidden="true" />, action: <ArrowRight className="contact-action size-4" aria-hidden="true" /> },
  ];
  return (
    <Section id="contact" title="Contact" aside>
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <ContactForm to={site.email} canSend={Boolean(process.env.RESEND_API_KEY)} />
        <ul data-reveal="group" className="divide-y divide-line border-y border-line xl:self-start">
          {links.map(({ label, value, href, icon, action }, i) => (
            <li key={label} style={{ '--i': i }} className="flex items-center gap-2">
              <Link href={href} className="contact-link">
                <span className="contact-icon">{icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block font-medium break-words">{value}</span>
                </span>
                {action}
              </Link>
              {label === 'Email' ? <CopyButton text={value} label="Copy the email address" /> : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
      <Hero />
      <Showcase />
      <Projects />
      <Section id="experience" title="Experience" aside><ExperienceTimeline /></Section>
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
