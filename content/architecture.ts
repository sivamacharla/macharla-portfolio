/**
 * The layers of a typical AI application, for the interactive diagram in the skills section.
 * Technologies come from the resume; each example describes something in that project's case study.
 */
export interface Layer {
  id: 'interface' | 'api' | 'agent' | 'retrieval' | 'data' | 'evaluation';
  name: string;
  /** What this layer is responsible for. */
  role: string;
  /** What it hands to the next one, shown on the connection. */
  passes?: string;
  technologies: string[];
  examples: { project: string; text: string }[];
}

export const layers: Layer[] = [
  {
    id: 'interface',
    name: 'User interface',
    role: 'Takes the request and shows more than an answer: where it came from, what the agent did, and what is waiting for approval.',
    passes: 'request',
    technologies: ['React', 'TypeScript', 'JavaScript'],
    examples: [
      { project: 'llm-agent-tool-gateway', text: 'Streams each step of the agent, and gives reviewers their own console.' },
      { project: 'rag-knowledge-assistant', text: 'Streams the answer, then links every citation to its passage.' },
    ],
  },
  {
    id: 'api',
    name: 'Backend API',
    role: 'Decides who is asking and what they may do. It validates input before anything reaches a model.',
    passes: 'checked input',
    technologies: ['Python', 'FastAPI', 'REST APIs', 'OAuth2/OIDC', 'JWT', 'RBAC'],
    examples: [
      { project: 'llm-agent-tool-gateway', text: 'A FastAPI gateway checks identity, scope and arguments on every tool call.' },
      { project: 'conversation-intelligence-engine', text: 'Composite foreign keys make the database refuse a reference to another tenant.' },
    ],
  },
  {
    id: 'agent',
    name: 'Agent orchestration',
    role: 'Runs the model in small, bounded steps: plan, call a tool, check the result, stop.',
    passes: 'tool calls',
    technologies: ['LangGraph', 'LangChain', 'OpenAI API and GPT models', 'Structured outputs'],
    examples: [
      { project: 'llm-agent-tool-gateway', text: 'A LangGraph state machine with a limit on calls per turn.' },
      { project: 'conversation-intelligence-engine', text: 'A critic agent challenges each extracted claim, a limited number of times.' },
    ],
  },
  {
    id: 'retrieval',
    name: 'Retrieval and tools',
    role: 'Finds the passages an answer may rest on, and carries out the few actions an agent is allowed to take.',
    passes: 'queries',
    technologies: ['Embeddings', 'Hybrid keyword/vector search', 'Reranking', 'pgvector', 'OpenSearch', 'Tool and function calling'],
    examples: [
      { project: 'rag-knowledge-assistant', text: 'Vector and full-text results are fused, then reranked.' },
      { project: 'oncointake-ai', text: 'Four retrieval strategies behind one service, compared side by side.' },
    ],
  },
  {
    id: 'data',
    name: 'Data services',
    role: 'Holds the state and the events, so that a crash or a retry neither loses nor repeats work.',
    passes: 'traces and results',
    technologies: ['PostgreSQL', 'Redis', 'Kafka', 'Oracle', 'MongoDB'],
    examples: [
      { project: 'conversation-intelligence-engine', text: 'PostgreSQL holds every job and lease. Losing Redis loses nothing.' },
      { project: 'rag-knowledge-assistant', text: 'Cache keys carry a collection version, so stale results cannot be read.' },
    ],
  },
  {
    id: 'evaluation',
    name: 'Evaluation and observability',
    role: 'Measures whether answers are right before a release, and shows what happened after one.',
    technologies: ['LLM evaluation', 'Prompt-injection testing', 'Pytest', 'OpenTelemetry', 'Grafana'],
    examples: [
      { project: 'rag-knowledge-assistant', text: 'A labeled question set fails the build when quality drops.' },
      { project: 'llm-agent-tool-gateway', text: '15 red-team prompts and two deliberately misbehaving models run in the tests.' },
    ],
  },
];
