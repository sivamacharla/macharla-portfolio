/**
 * The logos at the top of the home page. Everything here is on the resume, and each logo is the
 * technology's own, so something without one (pgvector, for example) belongs in content/skills.ts instead.
 */
export interface Technology {
  name: string;
  /** File in public/tech/. */
  icon: string;
  /** For logos that are black on their own: draws them in the text color, so they show in the dark theme. */
  tint?: boolean;
}

export const technologies: Technology[] = [
  { name: 'Python', icon: 'python' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'OpenAI', icon: 'openai', tint: true },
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
