import type { StaticImageData } from 'next/image';

/**
 * Text fields marked "rich" accept two bits of markup:
 *   `code`            inline code
 *   [^path/to/file]   a numbered citation, linked to that file in the repository at `commit`
 */
export type Rich = string;

export type StepKind = 'code' | 'model' | 'check' | 'person';

export interface Screenshot {
  image: StaticImageData;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  /** One sentence for the home page, search results and link previews. */
  summary: string;
  /** Repository address without a trailing slash, and the commit the citations point to. */
  repository: string;
  commit: string;
  /** Leave out when there is no public deployment. */
  liveDemo?: string;
  /** Shown first in the case study and on the home page. */
  screenshots: [Screenshot, ...Screenshot[]];
  overview: Rich[];
  problem: Rich[];
  architecture: { intro: Rich; steps: { title: string; kind: StepKind; text: Rich }[] };
  contributions: Rich[];
  challenges: { title: string; text: Rich[] }[];
  evaluation: { intro: Rich; results: { label: string; value: string }[]; notes: Rich[] };
  limitations: Rich[];
  technologies: { group: string; items: string[] }[];
}
