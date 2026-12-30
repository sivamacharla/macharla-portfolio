/**
 * Skills from the resume are plain strings. A skill that only appears in a public project names that
 * project, and the site links it to the case study, so nobody has to guess where it was used.
 */
export type Skill = string | { name: string; project: string };

export const skills: { category: string; items: Skill[] }[] = [
  { category: 'Programming languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    category: 'Generative AI & LLMs',
    items: ['OpenAI API and GPT models', 'Prompt engineering', 'Structured outputs', 'JSON Schema', 'LangChain', { name: 'Amazon Bedrock adapter', project: 'conversation-intelligence-engine' }],
  },
  {
    category: 'RAG & agents',
    items: [
      'LangGraph',
      'Tool and function calling',
      'Document ingestion',
      'Chunking',
      'Embeddings',
      'Hybrid keyword/vector search',
      'Reranking',
      'Source citations',
      { name: 'Cross-encoder reranking', project: 'oncointake-ai' },
      { name: 'Custom agent runtime', project: 'conversation-intelligence-engine' },
    ],
  },
  {
    category: 'Backend development',
    items: ['FastAPI', 'Asynchronous APIs', 'REST APIs', 'Microservices', 'API integration', 'Request validation', { name: 'Node.js and Fastify', project: 'conversation-intelligence-engine' }],
  },
  { category: 'Frontend development', items: ['React', { name: 'Vite', project: 'rag-knowledge-assistant' }] },
  {
    category: 'Databases, search & messaging',
    items: [
      'PostgreSQL',
      'pgvector',
      'OpenSearch',
      'Oracle',
      'MongoDB',
      'Redis',
      'Kafka',
      { name: 'Qdrant', project: 'oncointake-ai' },
      { name: 'Prisma', project: 'conversation-intelligence-engine' },
      { name: 'BullMQ', project: 'conversation-intelligence-engine' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'GitHub Actions', 'CI/CD', { name: 'Terraform', project: 'conversation-intelligence-engine' }],
  },
  { category: 'Security', items: ['OAuth2/OIDC', 'JWT', 'RBAC', 'Prompt-injection testing'] },
  {
    category: 'Testing, evaluation & monitoring',
    items: ['Pytest', 'API testing', 'LLM evaluation', 'OpenTelemetry', 'Grafana', { name: 'Vitest', project: 'conversation-intelligence-engine' }, { name: 'Playwright', project: 'conversation-intelligence-engine' }],
  },
];
