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

/** A recording of the running application, with captions. Files live in public/walkthroughs/. */
export interface Walkthrough {
  seconds: number;
  /** What the recording shows, for people who do not play it. */
  description: string;
  /** A frame of the recording, shown on the home page until it plays. */
  poster: StaticImageData;
}

export interface DiagramNode {
  id: string;
  /** Column 0-3 and row 0-2. */
  at: [column: number, row: number];
  label: string;
  detail?: string;
  kind: StepKind | 'store';
}

/** The parts of a system and what passes between them. Connected parts share a row or a column. */
export interface Diagram {
  description: string;
  nodes: DiagramNode[];
  edges: { from: string; to: string; label?: string; optional?: boolean }[];
  /** A dashed outline around some parts, for a trust boundary. */
  boundary?: { label: string; around: string[] };
}

export interface Project {
  slug: string;
  name: string;
  /** One sentence for the home page, search results and link previews. */
  summary: string;
  /** The problem in one sentence, and what the application can do, for the home page. */
  pitch: string;
  capabilities: string[];
  stack: string[];
  /** The half-minute version at the top of the case study. */
  brief: { does: string; built: string; evidence: string; status: string };
  /** Repository address without a trailing slash, and the commit the citations point to. */
  repository: string;
  commit: string;
  /** Leave out until the address has been opened and checked from outside (README, "Live demos"). */
  liveDemo?: { url: string; commit: string; checked: string };
  walkthrough: Walkthrough;
  /** What answers in the demo and the recording: a real language model, or what stands in for it. */
  demoModel: string;
  /** The first one opens the case study and is its link preview. */
  screenshots: [Screenshot, ...Screenshot[]];
  overview: Rich[];
  problem: Rich[];
  architecture: { intro: Rich; diagram: Diagram; steps: { title: string; kind: StepKind; text: Rich }[] };
  contributions: Rich[];
  challenges: { title: string; text: Rich[] }[];
  security: Rich[];
  evaluation: { intro: Rich; results: { label: string; value: string }[]; notes: Rich[] };
  deployment: Rich[];
  limitations: Rich[];
  technologies: { group: string; items: string[] }[];
}
