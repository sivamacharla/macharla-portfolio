/**
 * The logos under the introduction. Everything here is on the resume except Next.js, which this site is
 * built with. Each logo is the technology's own, so something without one (pgvector, for example)
 * belongs in content/skills.ts instead.
 */
export interface Technology {
  name: string;
  /** File in public/tech/. */
  icon: string;
  /** For logos that are black on their own: draws them in the text color, so they show in the dark theme. */
  tint?: boolean;
  /** The skill in content/skills.ts that shows this logo, when it has another name there. */
  skill?: string;
}

export const technologies: Technology[] = [
  { name: 'Python', icon: 'python' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs', tint: true },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'OpenAI', icon: 'openai', tint: true, skill: 'OpenAI API and GPT models' },
  { name: 'LangGraph', icon: 'langgraph', tint: true },
  { name: 'LangChain', icon: 'langchain', tint: true },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Kafka', icon: 'kafka', tint: true },
  { name: 'Docker', icon: 'docker' },
  { name: 'Kubernetes', icon: 'kubernetes' },
  { name: 'AWS', icon: 'aws', tint: true },
  { name: 'Azure', icon: 'azure' },
  { name: 'GitHub Actions', icon: 'githubactions' },
];
