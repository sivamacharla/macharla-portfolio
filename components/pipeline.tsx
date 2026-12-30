import type { Project, StepKind } from '@/content/projects/types';
import { RichText } from './rich-text';

const LABEL: Record<StepKind, string> = { code: 'Code', model: 'Model', check: 'Check', person: 'Person' };

/** Marker shapes differ as well as colours, and each step also names its kind in text. */
const MARKER: Record<StepKind, string> = {
  code: 'bg-muted',
  model: 'rounded-full border-2 border-ink bg-paper',
  check: 'bg-accent',
  person: 'rotate-45 border-2 border-accent bg-paper',
};

/** The steps of a system in order, showing which are left to a model, checked by code or decided by a person. */
export function Pipeline({ steps, sources }: { steps: Project['architecture']['steps']; sources: string[] }) {
  return (
    <ol className="mt-10">
      {steps.map((step, i) => (
        <li key={step.title} className="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5 pb-8 last:pb-0 md:grid-cols-[1.25rem_13rem_minmax(0,1fr)]">
          {i < steps.length - 1 ? <span aria-hidden="true" className="absolute top-4 bottom-[-0.5rem] left-[0.5625rem] w-0.5 bg-line" /> : null}
          <span aria-hidden="true" className={`relative mt-[0.35rem] ml-[0.1875rem] size-3.5 ${MARKER[step.kind]}`} />
          <div>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className={`text-sm ${step.kind === 'check' || step.kind === 'person' ? 'text-accent' : 'text-muted'}`}>{LABEL[step.kind]}</p>
          </div>
          <p className="col-start-2 mt-1 max-w-[38rem] font-serif text-[1.0625rem] md:col-start-3 md:mt-0">
            <RichText text={step.text} sources={sources} />
          </p>
        </li>
      ))}
    </ol>
  );
}
