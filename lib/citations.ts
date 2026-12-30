import type { Project } from '@/content/projects/types';

const CITATION = /\[\^([^\]]+)\]/g;

/** Every file cited in a case study, in reading order. The position in this list is the citation number. */
export function citedFiles(project: Project): string[] {
  const { overview, problem, architecture, contributions, challenges, security, evaluation, deployment, limitations } = project;
  const text = [
    ...overview,
    ...problem,
    architecture.intro,
    ...architecture.steps.map((s) => s.text),
    ...contributions,
    ...challenges.flatMap((c) => c.text),
    ...security,
    evaluation.intro,
    ...evaluation.notes,
    ...deployment,
    ...limitations,
  ].join('\n');
  return [...new Set([...text.matchAll(CITATION)].map((m) => m[1]!))];
}

export const fileUrl = (project: Project, path: string) => `${project.repository}/blob/${project.commit}/${path}`;
