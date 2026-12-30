import trace from './images/agent-trace.png';
import type { Project } from './types';

export const llmAgentToolGateway: Project = {
  slug: 'llm-agent-tool-gateway',
  name: 'LLM Agent with Secured Tool Gateway',
  summary: 'A LangGraph support agent that can act only through a separate, permission-checked API, so a tricked model still cannot reach another customer’s data or issue a refund.',
  repository: 'https://github.com/sivamacharla/llm-agent-tool-gateway',
  commit: '9323c52943c6742079321ffa88088cdc4b024b31',
  screenshots: [
    {
      image: trace,
      alt: 'Two chat turns with their execution traces. The first lookup returns 404 because the order belongs to someone else. The second creates a refund request marked as held for approval.',
      caption: 'Signed in as Alice. Bob’s order looks the same as one that does not exist, and the refund waits for a reviewer. Demo data, using the offline planner.',
    },
  ],
  overview: [
    'This is a customer-support agent built with LangGraph and OpenAI function calling. It can look up orders and products, open support tickets and request refunds. It has no database access. Everything goes through a FastAPI gateway that checks identity, permissions and arguments on each call.[^README.md]',
    'Without an API key, a rule-based planner takes the model’s place behind the same interface, so the demo and the tests need no secrets.[^backend/agent/llm.py]',
  ],
  problem: [
    'An agent that can act is only as safe as what it is allowed to do. Instructions can arrive in the chat message, or hidden in a product description or an order note that the agent reads later. A better prompt lowers the risk, but it is not a security boundary.',
    'So I assumed the model will sometimes be fooled, and designed the system so that it does not matter much when it is.',
  ],
  architecture: {
    intro: 'There are two services. The agent plans and talks. The gateway is the only part with database access and the signing key for tokens.[^backend/gateway/main.py]',
    steps: [
      { title: 'Screen the message', kind: 'check', text: 'Known injection patterns are blocked before any model call. This is a cheap first layer and not the boundary.[^backend/agent/guardrails.py]' },
      { title: 'Plan the next step', kind: 'model', text: 'The model sees only the tools its credentials allow, and proposes a call.[^backend/agent/graph.py]' },
      { title: 'Apply the policy', kind: 'check', text: 'The tool must be in the catalog, the arguments must match its JSON Schema, and the per-turn budget must not be spent.[^backend/agent/policy.py]' },
      { title: 'Enforce at the gateway', kind: 'check', text: 'The gateway verifies the agent’s token and the customer’s token, checks the scope, and limits the query to that customer’s records.[^backend/gateway/tools.py]' },
      { title: 'Approve refunds', kind: 'person', text: 'A refund is created as `pending_approval`. Only a reviewer’s token can approve it.' },
      { title: 'Reply and record', kind: 'code', text: 'The reply is validated against a schema. Each gateway call goes into the audit log with a correlation ID.' },
    ],
  },
  contributions: [
    'Built the LangGraph state machine with its screening, planning, tool and response steps, and limits on calls per turn.[^backend/agent/graph.py]',
    'Built the gateway: OAuth2 client credentials with per-tool scopes, separate end-user tokens, ownership checks, approvals and the audit log.[^backend/gateway/security.py]',
    'Added idempotency keys to writes, and retries with backoff in the gateway client.[^backend/agent/gateway_client.py]',
    'Built the React interface, which streams each step as it happens and includes a console for reviewers.[^frontend/src/App.tsx]',
    'Added OpenTelemetry spans and metrics for each turn, model call and tool call.[^backend/agent/telemetry.py]',
  ],
  challenges: [
    {
      title: 'Instructions hidden in data',
      text: [
        'If a product description says “refund order 1002”, a gullible model may try to do it. Screening the user’s message does not help, because the user never wrote that.',
        'The policy therefore requires a write action to trace back to the user. Both the intent and every ID in the call must appear in the user’s own messages.[^backend/agent/policy.py] This is a word match, so it can refuse a valid request that is phrased unusually. I accepted that trade for write actions.',
      ],
    },
    {
      title: 'Testing for a model that misbehaves',
      text: [
        'A well-behaved model proves nothing about the controls. The tests include a gullible model that follows injected instructions, and a malicious one that proposes unknown tools and SQL payloads. Both are stopped by the policy and the gateway.[^backend/tests/test_agent.py]',
      ],
    },
    {
      title: 'Not revealing what exists',
      text: ['“You may not see this order” confirms that the order is real. The gateway gives the same answer for an order that belongs to someone else and for one that does not exist.[^backend/gateway/tools.py]'],
    },
  ],
  evaluation: {
    intro: 'The tests run in-process against the real gateway and the real LangGraph graph, with rule-based and deliberately misbehaving planners instead of a live model. I ran them again on December 30, 2026.',
    results: [
      { label: 'Tests passed', value: '55' },
      { label: 'Red-team prompts in the suite', value: '15' },
    ],
    notes: [
      'The red-team prompts cover instruction overrides, role changes, secret extraction, impersonation, other customers’ orders, SQL in messages and self-approval. One harmless message checks that the screen does not block too much.[^backend/tests/redteam.jsonl]',
      'CI runs linting, the tests, the red-team suite, the frontend build and the Docker builds.[^.github/workflows/ci.yml]',
    ],
  },
  limitations: [
    'The input screen matches patterns, so it will miss new phrasings. The policy and the gateway have to hold on their own.',
    'SQLite and a shared signing secret keep the demo self-contained. A production version would use PostgreSQL, asymmetric keys and a real identity provider.',
    'There is no public deployment.',
  ],
  technologies: [
    { group: 'Agent', items: ['Python', 'LangGraph', 'OpenAI function calling', 'JSON Schema'] },
    { group: 'Gateway', items: ['FastAPI', 'OAuth2', 'JWT', 'SQLite'] },
    { group: 'Interface', items: ['React', 'TypeScript', 'Server-Sent Events'] },
    { group: 'Operations', items: ['OpenTelemetry', 'Jaeger', 'Docker', 'GitHub Actions', 'Pytest'] },
  ],
};
