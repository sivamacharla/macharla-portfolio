/**
 * Skills from the resume are plain strings. A skill that only appears in a public project names that
 * project and says how it was used there. The site links it to the case study.
 */
export type Skill = string | { name: string; project: string; note: string };

export interface SkillGroup {
  category: string;
  items: Skill[];
  /** How the skills were used together. Taken from the resume. */
  practice: string;
}

export const skills: SkillGroup[] = [
  {
    category: 'AI and language models',
    items: [
      'OpenAI API and GPT models',
      'Prompt engineering',
      'Structured outputs',
      'JSON Schema',
      { name: 'Amazon Bedrock adapter', project: 'conversation-intelligence-engine', note: 'An adapter for Bedrock models. It has not been run against the live service.' },
    ],
    practice: 'At Worldpay I connect GPT models to enterprise APIs for case analysis, exception classification and summaries. Structured responses are validated with JSON Schema.',
  },
  {
    category: 'Agent orchestration',
    items: [
      'LangGraph',
      'LangChain',
      'Tool and function calling',
      { name: 'Custom agent runtime', project: 'conversation-intelligence-engine', note: 'A small typed runtime where every retry, loop limit and state change is explicit.' },
    ],
    practice: 'My LangGraph agents call only approved payment and customer-context APIs. Sensitive payment actions wait for a person.',
  },
  {
    category: 'RAG and retrieval',
    items: [
      'Document ingestion',
      'Chunking',
      'Embeddings',
      'Hybrid keyword/vector search',
      'Reranking',
      'Source citations',
      'pgvector',
      'OpenSearch',
      { name: 'Qdrant', project: 'oncointake-ai', note: 'Vector store, with the patient filter applied inside each query.' },
      { name: 'Cross-encoder reranking', project: 'oncointake-ai', note: 'Measured against three other retrieval strategies.' },
    ],
    practice: 'At Bluepine Software I built the pipeline from PDF and Office files to retrieved passages, with metadata filtering and reranking.',
  },
  {
    category: 'Backend engineering',
    items: [
      'Python',
      'FastAPI',
      'Asynchronous APIs',
      'REST APIs',
      'Microservices',
      'API integration',
      'Request validation',
      { name: 'Node.js and Fastify', project: 'conversation-intelligence-engine', note: 'The API and its background workers.' },
    ],
    practice: 'I build Python/FastAPI services with retries, timeouts, circuit breakers, idempotency and correlation IDs around the calls they make.',
  },
  {
    category: 'Frontend engineering',
    items: ['React', 'TypeScript', 'JavaScript', { name: 'Vite', project: 'rag-knowledge-assistant', note: 'Builds the interface with streaming answers and clickable citations.' }],
    practice: 'I have built React/TypeScript interfaces for payment operations, enterprise search, document Q&A, reporting and case management.',
  },
  {
    category: 'Databases and messaging',
    items: [
      'PostgreSQL',
      'SQL',
      'Oracle',
      'MongoDB',
      'Redis',
      'Kafka',
      { name: 'Prisma', project: 'conversation-intelligence-engine', note: 'Schema and migrations for the multi-tenant database.' },
      { name: 'BullMQ', project: 'conversation-intelligence-engine', note: 'Wakes the workers. The jobs themselves live in PostgreSQL.' },
    ],
    practice: 'At Worldpay I process payment status and exception events through Kafka, and use Redis to avoid repeated database calls.',
  },
  {
    category: 'Cloud and DevOps',
    items: [
      'AWS',
      'Azure',
      'Docker',
      'Kubernetes',
      'OpenShift',
      'Jenkins',
      'GitHub Actions',
      'CI/CD',
      { name: 'Terraform', project: 'conversation-intelligence-engine', note: 'Two AWS setups, tested against a simulated AWS and never applied.' },
    ],
    practice: 'I deploy containerized FastAPI services on Kubernetes and OpenShift, and have supported Jenkins and GitHub pipelines.',
  },
  {
    category: 'Testing, security and observability',
    items: [
      'Pytest',
      'API testing',
      'LLM evaluation',
      'Prompt-injection testing',
      'OAuth2/OIDC',
      'JWT',
      'RBAC',
      'OpenTelemetry',
      'Grafana',
      { name: 'Vitest', project: 'conversation-intelligence-engine', note: 'Unit and integration tests of the TypeScript packages.' },
      { name: 'Playwright', project: 'conversation-intelligence-engine', note: 'Browser tests of the web app.' },
    ],
    practice: 'Before a release I run regression checks on structured responses, injection attempts and fallbacks. After it, I follow requests through OpenTelemetry traces and central logs.',
  },
];
