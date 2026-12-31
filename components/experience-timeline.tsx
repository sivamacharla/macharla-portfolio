import { ChevronRight } from 'lucide-react';
import { experience } from '@/content/experience';
import { LogoPlaque } from './logo-plaque';

export function ExperienceTimeline() {
  return (
    <ol className="timeline">
      {experience.map((role) => (
        <li key={role.company} data-reveal="role">
          <LogoPlaque image={role.logo} name={role.company} />
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl md:text-2xl">{role.company}</h3>
            <p className="text-muted">
              <time dateTime={role.dates.start}>{role.dates.label.split(' – ')[0]}</time>
              {' – '}
              {role.dates.end ? <time dateTime={role.dates.end}>{role.dates.label.split(' – ')[1]}</time> : 'Present'}
            </p>
          </div>
          <p className="mt-1 font-medium">{role.title}</p>
          <p className="prose-text mt-3">{role.summary}</p>
          {role.results.length ? (
            <dl className="mt-6 grid max-w-[46rem] gap-x-8 gap-y-3 sm:grid-cols-2">
              {role.results.map((result) => (
                <div key={result.text} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline">
                  <dt className="text-xl font-semibold text-accent">{result.figure}</dt>
                  <dd className="text-[0.95rem] leading-snug">{result.text}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <details className="details mt-4">
            <summary><ChevronRight className="size-4" aria-hidden="true" />More about my work at {role.company}</summary>
            <div className="max-w-[42rem] pt-2 pb-1">
              <ul className="list-disc space-y-2 pl-5 marker:text-muted">
                {[...role.responsibilities, ...role.contributions].map((text) => <li key={text}>{text}</li>)}
              </ul>
              <p className="mt-4 text-[0.95rem] text-muted">{role.technologies.join(', ')}</p>
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
