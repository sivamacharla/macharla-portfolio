/**
 * The technology overview at the top of the home page. `jobs` and `projects` say where each one was
 * used, and were checked against the resume and the repositories. Leave a list empty rather than guess.
 */
export interface Technology {
  name: string;
  /** File in public/tech/. `tint` draws it in the text color, for logos that are black on their own. */
  icon: string;
  tint?: boolean;
  jobs: ('Worldpay' | 'Bluepine Software' | 'mTouch Labs')[];
  /** Project slugs. */
  projects: string[];
  note?: string;
}

const engine = 'conversation-intelligence-engine';
const gateway = 'llm-agent-tool-gateway';
const rag = 'rag-knowledge-assistant';
const onco = 'oncointake-ai';
const everywhere: Technology['jobs'] = ['Worldpay', 'Bluepine Software', 'mTouch Labs'];

export const technologies: { group: string; items: Technology[] }[] = [
  {
    group: 'Building',
    items: [
      { name: 'Python', icon: 'python', jobs: everywhere, projects: [gateway, rag, onco] },
      { name: 'TypeScript', icon: 'typescript', jobs: everywhere, projects: [engine, gateway, rag, onco] },
      { name: 'React', icon: 'react', jobs: everywhere, projects: [engine, gateway, rag, onco] },
      { name: 'FastAPI', icon: 'fastapi', jobs: ['Worldpay', 'Bluepine Software'], projects: [gateway, rag, onco] },
    ],
  },
  {
    group: 'AI',
    items: [
      { name: 'OpenAI', icon: 'openai', tint: true, jobs: ['Worldpay', 'Bluepine Software'], projects: [gateway, rag], note: 'The projects also run without a key.' },
      { name: 'LangGraph', icon: 'langgraph', tint: true, jobs: ['Worldpay'], projects: [gateway] },
      { name: 'LangChain', icon: 'langchain', tint: true, jobs: [], projects: [], note: 'On my resume, but not used in the four projects below.' },
    ],
  },
  {
    group: 'Data',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', jobs: everywhere, projects: [engine, rag] },
      { name: 'pgvector', icon: 'postgresql', jobs: [], projects: [rag] },
      { name: 'Redis', icon: 'redis', jobs: ['Worldpay'], projects: [engine, rag] },
      { name: 'Kafka', icon: 'kafka', tint: true, jobs: ['Worldpay', 'mTouch Labs'], projects: [] },
    ],
  },
  {
    group: 'Shipping',
    items: [
      { name: 'Docker', icon: 'docker', jobs: ['Bluepine Software', 'mTouch Labs'], projects: [engine, gateway, rag, onco] },
      { name: 'Kubernetes', icon: 'kubernetes', jobs: everywhere, projects: [] },
      { name: 'AWS', icon: 'aws', tint: true, jobs: [], projects: [engine], note: 'The Terraform setup is tested against a simulated AWS and has not been applied.' },
      { name: 'Azure', icon: 'azure', jobs: [], projects: [], note: 'On my resume, but not used in the four projects below.' },
      { name: 'GitHub Actions', icon: 'githubactions', jobs: ['mTouch Labs'], projects: [engine, gateway, rag, onco] },
    ],
  },
];
