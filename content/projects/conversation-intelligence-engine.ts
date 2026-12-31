import chat from './images/conversation-chat.png';
import evidence from './images/conversation-evidence.png';
import insights from './images/conversation-insights.png';
import poster from './images/poster-conversation-intelligence-engine.jpg';
import type { Project } from './types';

export const conversationIntelligenceEngine: Project = {
  slug: 'conversation-intelligence-engine',
  name: 'Conversation Intelligence Engine',
  summary: 'Turns customer conversations into facts, statistics and follow-up actions, where every fact carries an exact quote and code, not the model, writes each answer.',
  pitch: 'Support teams have thousands of calls and no quick, trustworthy way to see what customers complain about.',
  capabilities: [
    'Extracts topics and facts, each with the exact customer quote behind it',
    'Answers questions with counts from SQL, and says when the data is not enough',
    'Lets agents propose follow-up actions that only a person can approve',
  ],
  stack: ['TypeScript', 'Fastify', 'React', 'PostgreSQL', 'Redis', 'Docker'],
  brief: {
    does: 'Reads customer conversations, extracts what they are about, and answers questions about them with numbers and quotes.',
    built: 'The whole system: agent runtime, API, background workers, database, web app, evaluation and AWS setup.',
    evidence: '1,658 automated tests passed in the final validation run. Of 48 unsupported chat statements, none was accepted.',
    status: 'Runs locally on synthetic data. Keyword rules stand in for the language model, and their topic accuracy drops to 28.6% on conversations they were not written for.',
  },
  walkthrough: {
    seconds: 46,
    poster,
    description: 'Opens an analyzed conversation with its quotes, looks at rising issues, asks for evidence of billing complaints, and approves an action that the worker then runs.',
  },
  demoModel: 'Simulated model: keyword rules take the place of an LLM.',
  repository: 'https://github.com/sivamacharla/conversation-intelligence-engine',
  commit: 'f1142047f87e08d0b27cba2885b32d33aab04912',
  screenshots: [
    {
      image: evidence,
      alt: 'A conversation page. The transcript is on the left. On the right, extracted fields such as intent, issue and sentiment each show an accepted label and the exact customer quote behind them.',
      caption: 'One conversation and what was extracted from it. Each value shows the quote it rests on, or says “Not mentioned”. All data is synthetic.',
    },
    {
      image: chat,
      alt: 'A chat answer listing topic shares with counts and 95% intervals, followed by a note that the figures do not establish a cause, and a second answer quoting two billing complaints.',
      caption: 'Asked why cancellations increased, the chat gives counts and says the data does not establish a cause.',
    },
    {
      image: insights,
      alt: 'The Insights page with date filters, counts of analyzed conversations, and an explanation of which numbers are facts, verified claims or unverified estimates.',
      caption: 'The Insights page separates uploaded facts, verified claims and unverified estimates.',
    },
  ],
  overview: [
    'This is a multi-tenant TypeScript platform for customer conversations. Transcripts or recordings go in. Personal data is masked, agents extract topics and facts, and SQL counts them. People can then browse the results, ask questions about them, and approve follow-up actions.[^README.md]',
    'It is an independent portfolio project on synthetic data. By default the “model” is a set of keyword rules, so the whole system runs without an API key. It is not deployed, and no real language model has been measured with it yet.[^docs/STATUS.md]',
  ],
  problem: [
    'A support team has thousands of calls and wants to know what customers complain about, whether it is getting worse, and what to do next. A language model can summarize those calls, but the summary is hard to trust. It can invent a detail, mix up two products’ numbers, or explain a trend that is only noise.',
    'I wanted to find out how much of that can be prevented by the system around the model instead of by a better prompt.',
  ],
  architecture: {
    intro: 'A Fastify API and separate workers share PostgreSQL, which holds all state. Redis only carries “look at this job” messages, so losing it loses nothing.[^docs/ARCHITECTURE.md]',
    diagram: {
      description: 'The web app calls the API. The API and the worker share PostgreSQL, which holds all state. The worker takes wake-up messages from Redis. Both call the model provider.',
      nodes: [
        { id: 'web', at: [0, 0], label: 'Web app', detail: 'React', kind: 'code' },
        { id: 'api', at: [1, 0], label: 'API', detail: 'Fastify', kind: 'code' },
        { id: 'db', at: [2, 0], label: 'PostgreSQL', detail: 'All state and jobs', kind: 'store' },
        { id: 'model', at: [1, 1], label: 'Model provider', detail: 'Mock, OpenAI, Bedrock', kind: 'model' },
        { id: 'worker', at: [2, 1], label: 'Workers', detail: 'Agents and checks', kind: 'code' },
        { id: 'redis', at: [3, 1], label: 'Redis', detail: 'Messages only', kind: 'store' },
      ],
      edges: [
        { from: 'web', to: 'api' },
        { from: 'api', to: 'db' },
        { from: 'api', to: 'model', label: 'chat' },
        { from: 'worker', to: 'db', label: 'leases, results' },
        { from: 'worker', to: 'model', label: 'extract' },
        { from: 'redis', to: 'worker', label: 'wake up' },
      ],
    },
    steps: [
      { title: 'Ingest and mask', kind: 'code', text: 'CSV and JSONL files are streamed, validated row by row and split into speaker turns. Emails, card numbers, phone numbers and similar data are replaced before anything is stored.[^packages/ingestion/src/redact.ts]' },
      { title: 'Discover topics', kind: 'model', text: 'A discovery agent reads a sample balanced by product, region and month, and proposes a list of topics.[^packages/agents/src/agents/discovery.ts]' },
      { title: 'Extract facts', kind: 'model', text: 'An extraction agent fills in intent, product, issue, sentiment, urgency, resolution and next step, and quotes the transcript for each one.[^packages/agents/src/agents/extraction.ts]' },
      { title: 'Check the quotes', kind: 'check', text: 'Code confirms that each quote exists in this conversation and is able to support its claim. A promise is not a resolution, for example.[^packages/agents/src/semantics.ts]' },
      { title: 'Challenge the claims', kind: 'model', text: 'A critic agent reviews every claim. Rejected fields are extracted again a limited number of times.[^packages/agents/src/loop.ts]' },
      { title: 'Hold what is unclear', kind: 'person', text: 'A claim that is still unsupported is held for a person. It is never silently accepted.' },
      { title: 'Count and answer', kind: 'check', text: 'SQL computes the statistics. In chat, the model only points at results, and code writes each sentence from them.[^packages/agents/src/chat/statements.ts]' },
      { title: 'Approve actions', kind: 'person', text: 'An agent can propose a follow-up, but only someone with approval rights can release it. A worker then runs it once, against a mock system.[^packages/db/src/intelligence/actions.ts]' },
    ],
  },
  contributions: [
    'Designed the monorepo: the API, the worker, the web app, and shared packages for agents, providers, ingestion, storage and evaluation.',
    'Wrote a small typed agent runtime instead of using LangChain or LangGraph, so that every retry, loop limit and state change is explicit and testable.[^docs/ADRs/0002-custom-agent-runtime.md]',
    'Built the job system: a transactional outbox, leases with fencing, retries, dead letters and recovery after a crash.[^docs/ADRs/0005-queue-outbox-and-leases.md]',
    'Enforced tenant separation with composite foreign keys, so the database itself rejects a cross-tenant reference.',
    'Added spending limits that reserve the worst-case cost in the database before a paid call is sent.[^packages/db/src/spending.ts]',
    'Wrote Terraform for two AWS setups and a release workflow with approval and rollback. These are tested against a simulated AWS and have not been applied.[^docs/AWS.md]',
  ],
  challenges: [
    {
      title: 'Right numbers can still make a wrong sentence',
      text: [
        'In an earlier version the model wrote the chat answer, and code checked that each number in it appeared in the results. That let through real numbers attached to the wrong product, and “increased” where the figure had fallen.',
        'I removed free text from the model’s output. It now returns references to results, and code decides what they support and writes the sentence. The cost is that a correct paraphrase is refused too.[^docs/ADRs/0007-claims-instead-of-prose.md]',
      ],
    },
    {
      title: 'Workers that die halfway through',
      text: [
        'A worker can stop between any two steps, and a slow one can come back after its job was given to another. Each task therefore has a lease in PostgreSQL, and every write checks that the lease is still held.[^packages/db/src/analysis/tasks.ts]',
        'I tested this by killing real worker processes and by restarting Redis and PostgreSQL during a run. In the benchmark, with a five-second lease, interrupted tasks were redone in about eight seconds and no result was lost or duplicated.[^docs/BENCHMARKS.md]',
      ],
    },
    {
      title: 'A real quote is not always a true claim',
      text: [
        'On one review set, every wrong value that had been accepted came with an exact quote. I added checks on what a quote can prove. They reduced errors on the set I had studied, from 31.8% to 22.4%, and did nothing on a set written afterwards, 21.3% against 21.9%. I kept both results in the report.[^docs/evaluation/RESULTS.md]',
      ],
    },
  ],
  security: [
    'Every table row belongs to an organization, and composite foreign keys make the database refuse a reference to another one.',
    'Card numbers, emails, phone numbers and similar data are replaced before a transcript is stored.[^packages/ingestion/src/redact.ts] Names and street addresses are not.',
    'The browser session is an httpOnly, same-site cookie, and every change also needs a header that other sites cannot send.[^apps/api/src/auth.ts]',
    'Each unit of work has a lease in PostgreSQL. A worker that lost its lease can no longer write.[^packages/db/src/analysis/tasks.ts]',
    'The production containers have a read-only file system, no shell and no Linux capabilities.[^docs/DEPLOYMENT.md]',
  ],
  evaluation: {
    intro: 'These figures are from the final validation run on December 23, 2026, on synthetic data with the keyword rules in place of a model.[^docs/STATUS.md]',
    results: [
      { label: 'Unit tests passed', value: '1,280' },
      { label: 'Integration tests passed (API and worker)', value: '347' },
      { label: 'Browser tests passed', value: '31' },
      { label: 'Mutants caught in the agent package', value: '94.1%' },
      { label: 'Accepted quotes that exist in the transcript', value: '100%' },
      { label: 'Unsupported statements accepted in chat', value: '0 of 48' },
      { label: 'Topic correct: development set / final set', value: '80.8% / 28.6%' },
      { label: 'Accepted values that are wrong, final set', value: '21.9%' },
    ],
    notes: [
      'The last two rows show that the keyword rules do not generalize to conversations they were not written for. They say nothing about a language model. The quote and chat guarantees held on every set.',
      'The largest benchmark stored and analyzed 97,500 synthetic conversations on one laptop, with a mock model that answers instantly.[^docs/BENCHMARKS.md]',
    ],
  },
  deployment: [
    'The full system runs from one Compose file, set up like production: HTTPS, password accounts, a restricted database role, health checks and separate migrations.[^docker-compose.prod.yml]',
    'For AWS there are two Terraform shapes and a release workflow. They are tested against a simulated AWS and have never been applied, so I make no claim about how they behave there.[^docs/AWS.md]',
  ],
  limitations: [
    'No real language model or transcription service has been called, so extraction quality with one is unknown.',
    'The evaluation labels were drafted by an AI assistant and have not been reviewed by people.',
    'Names and street addresses are not masked, and there has been no outside security review.[^docs/READINESS.md]',
  ],
  technologies: [
    { group: 'Application', items: ['TypeScript', 'Node.js', 'Fastify', 'React', 'Vite', 'Zod'] },
    { group: 'Data and jobs', items: ['PostgreSQL', 'Prisma', 'Redis', 'BullMQ'] },
    { group: 'Models', items: ['Mock provider by default', 'OpenAI and Amazon Bedrock adapters'] },
    { group: 'Testing', items: ['Vitest', 'Playwright', 'fast-check', 'Stryker'] },
    { group: 'Operations', items: ['Docker', 'GitHub Actions', 'OpenTelemetry', 'Terraform'] },
  ],
};
