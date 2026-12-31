import type { StaticImageData } from 'next/image';
import bluepine from './logos/bluepine-software.png';
import mtouch from './logos/mtouch-labs.png';
import worldpay from './logos/worldpay.png';

/** Employment history. Every line, figure and qualifier comes from the resume. */
export interface Role {
  company: string;
  /** The company's own artwork, from its website. Sources are in docs/brand/README.md. */
  logo: StaticImageData;
  title: string;
  /** Shown as written; `start` and `end` are the machine-readable versions. */
  dates: { label: string; start: string; end?: string };
  /** Two sentences at most, always visible. The rest opens on request. */
  summary: string;
  responsibilities: string[];
  contributions: string[];
  results: { figure: string; text: string }[];
  technologies: string[];
}

export const experience: Role[] = [
  {
    company: 'Worldpay',
    logo: worldpay,
    title: 'Gen AI Engineer',
    dates: { label: 'Feb 2026 – Present', start: '2026-02' },
    summary: 'I build AI services and LangGraph agents for payment operations. They analyze cases and classify exceptions, and they can act only through approved, permission-checked APIs.',
    responsibilities: [
      'Design, develop and deploy Python/FastAPI services that connect OpenAI GPT models to secured enterprise REST APIs. They cover payment-case analysis, exception classification, operational summaries and structured responses.',
      'Build the APIs and React/TypeScript workflows for payment operations and case management on PostgreSQL.',
    ],
    contributions: [
      'LangGraph agent workflows that call only approved payment and customer-context APIs, with protected data and sensitive actions kept behind secured application services.',
      'Secured tool execution: OAuth2/OIDC, JWT, RBAC, data masking, audit logging, and human approval for sensitive payment actions.',
      'Kafka processing of payment status and exception events, with Redis caching.',
      'JSON Schema validation, retries, timeouts, circuit breakers, idempotency, correlation IDs and fallbacks around API and agent calls.',
      'Pytest and REST regression checks before release, covering structured LLM responses, prompt-injection attempts and fallback scenarios.',
      'Containerized deployments on Kubernetes/OpenShift, with OpenTelemetry traces, centralized logs and Kafka/service metrics.',
    ],
    results: [
      { figure: '10%', text: 'less API processing time in selected operational processes' },
      { figure: '15%', text: 'fewer repeated database calls in selected workflows' },
      { figure: '10%', text: 'fewer recurring integration failures in selected interactions' },
      { figure: '7%', text: 'less time to identify an issue' },
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI GPT models', 'LangGraph', 'React', 'TypeScript', 'PostgreSQL', 'Kafka', 'Redis', 'Kubernetes', 'OpenShift', 'OpenTelemetry', 'Pytest'],
  },
  {
    company: 'Bluepine Software',
    logo: bluepine,
    title: 'Generative AI Full Stack Engineer',
    dates: { label: 'Jul 2025 – Dec 2025', start: '2025-07', end: '2025-12' },
    summary: 'I built document search and question answering for enterprise users, from ingesting PDF and Office files to the React interface that shows the sources.',
    responsibilities: [
      'Built document Q&A, summarization and classification services in Python/FastAPI, including conversation context and response validation.',
      'Built the React/TypeScript interfaces for enterprise search, document Q&A, generated summaries, source references, user feedback and case management.',
    ],
    contributions: [
      'Ingestion pipelines for PDF and Office documents: text extraction, chunking, metadata enrichment, embeddings, validation and indexing.',
      'RAG retrieval with the OpenAI Embeddings API, vector search, metadata filtering and reranking.',
      'Secured REST APIs for customer and case information, with business validation and service-level authorization on PostgreSQL.',
      'Controlled LLM function calling to secured enterprise APIs, with automated Pytest and retrieval checks.',
      'Support for Docker/Kubernetes CI/CD, monitoring and production troubleshooting.',
    ],
    results: [
      { figure: '20%', text: 'less manual document preparation effort' },
      { figure: '8%', text: 'better retrieved-context relevance during internal testing' },
      { figure: '10%', text: 'less response-processing time, from caching and asynchronous execution' },
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI Embeddings API', 'RAG', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Kubernetes', 'Pytest'],
  },
  {
    company: 'mTouch Labs',
    logo: mtouch,
    title: 'Software Engineer',
    dates: { label: 'Mar 2020 – Dec 2023', start: '2020-03', end: '2023-12' },
    summary: 'I developed Python services and React applications for enterprise workflows, reporting and transaction processing, connected through Kafka.',
    responsibilities: [
      'Developed Python backend services and REST APIs for enterprise workflows and transaction processing, on PostgreSQL and Oracle data sources.',
      'Built React/TypeScript applications for operational reporting, search and case management.',
    ],
    contributions: [
      'Kafka-based asynchronous messaging, OAuth2/JWT authentication, RBAC, audit logging and caching across enterprise services.',
      'Unit and integration tests, Docker containers, and support for Kubernetes/OpenShift deployments and Jenkins/GitHub CI/CD pipelines.',
    ],
    results: [],
    technologies: ['Python', 'React', 'TypeScript', 'PostgreSQL', 'Oracle', 'Kafka', 'OAuth2/JWT', 'Docker', 'Kubernetes', 'OpenShift', 'Jenkins'],
  },
];
