import answer from './images/rag-answer.png';
import poster from './images/poster-rag-knowledge-assistant.jpg';
import type { Project } from './types';

export const ragKnowledgeAssistant: Project = {
  slug: 'rag-knowledge-assistant',
  name: 'Full-Stack RAG Knowledge Assistant',
  summary: 'Answers questions from uploaded documents with inline citations, checks its own answers against the sources, and says so when the documents do not contain the answer.',
  pitch: 'Company documents answer most routine questions, but finding the right paragraph is slow and a model may make one up.',
  capabilities: [
    'Cites a numbered source for each sentence, with the passage one click away',
    'Shows which passages were retrieved and how they scored',
    'Says “I don’t know” when the documents do not contain the answer',
  ],
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'React'],
  brief: {
    does: 'Answers questions from uploaded documents, with a source for every sentence.',
    built: 'Ingestion, two kinds of search and their fusion, answer streaming, the grounding check, the interface and the evaluation.',
    evidence: 'On 21 labeled questions, 17 of 18 answers were correct and all 3 unanswerable questions were declined. The build fails if quality drops.',
    status: 'Runs locally with OpenAI models or fully offline. The published figures are from offline mode, on four short documents.',
  },
  walkthrough: {
    seconds: 23,
    poster,
    description: 'Asks about unused vacation days, opens the cited passages with their scores, and asks a question that the documents cannot answer.',
  },
  demoModel: 'No LLM: answers are sentences copied from the documents.',
  repository: 'https://github.com/sivamacharla/rag-knowledge-assistant',
  commit: 'd376b3c5e5c062652b41a0bc81f3dcdb50a552c4',
  screenshots: [
    {
      image: answer,
      alt: 'The assistant answers a question about unused PTO days in two sentences, each with a numbered citation and a label reading “Grounded 100%”. Below, five retrieved passages are listed with their scores, and the cited one is highlighted.',
      caption: 'An answer from a fictional company handbook. Clicking a citation opens the retrieved passages with their scores. Offline mode, with in-memory storage.',
    },
  ],
  overview: [
    'This is a full-stack document Q&A application. You upload PDF, Markdown or text files and ask questions. Answers stream in with a citation on each factual sentence.[^README.md]',
    'It runs with OpenAI models, PostgreSQL/pgvector and Redis, or fully offline with in-memory replacements, which is how the demo and the evaluation in CI run.[^backend/app/services.py]',
  ],
  problem: [
    'Internal documents answer most routine questions, if someone can find the right paragraph. Keyword search misses paraphrases, and vector search can miss exact terms. A model on top of either can still answer confidently from nothing.',
    'I wanted answers a reader can check in one click, and an evaluation that fails the build when quality drops.',
  ],
  architecture: {
    intro: 'A FastAPI service handles ingestion, retrieval and generation. The React app receives sources first, then tokens, then a final event with citations and a groundedness score.[^backend/app/main.py]',
    diagram: {
      description: 'The web app sends a question to the API. Retrieval searches PostgreSQL in two ways and caches results in Redis. The API passes the numbered sources to the model and checks the answer against them.',
      nodes: [
        { id: 'web', at: [0, 0], label: 'Web app', detail: 'React', kind: 'code' },
        { id: 'api', at: [1, 0], label: 'API', detail: 'FastAPI', kind: 'code' },
        { id: 'retrieval', at: [2, 0], label: 'Retrieval', detail: 'Fuse and rerank', kind: 'code' },
        { id: 'db', at: [3, 0], label: 'PostgreSQL', detail: 'pgvector, full text', kind: 'store' },
        { id: 'check', at: [0, 1], label: 'Grounding check', detail: 'Every sentence', kind: 'check' },
        { id: 'model', at: [1, 1], label: 'Model', detail: 'OpenAI or extractive', kind: 'model' },
        { id: 'redis', at: [2, 1], label: 'Redis', detail: 'Cache, sessions', kind: 'store' },
      ],
      edges: [
        { from: 'web', to: 'api' },
        { from: 'api', to: 'retrieval' },
        { from: 'retrieval', to: 'db' },
        { from: 'retrieval', to: 'redis' },
        { from: 'api', to: 'model', label: 'numbered sources' },
        { from: 'model', to: 'check', label: 'answer' },
        { from: 'check', to: 'web', label: 'answer and score' },
      ],
    },
    steps: [
      { title: 'Ingest', kind: 'code', text: 'Text is extracted, cleaned and split along headings and sentences. IDs come from a hash of the content, so uploading a file twice does not duplicate it.[^backend/app/ingestion.py]' },
      { title: 'Search two ways', kind: 'code', text: 'pgvector finds passages with similar meaning, and PostgreSQL full-text search finds matching words.[^backend/app/store.py]' },
      { title: 'Fuse and rerank', kind: 'code', text: 'Reciprocal Rank Fusion merges the two lists, and a reranker orders the result.[^backend/app/retrieval.py]' },
      { title: 'Generate', kind: 'model', text: 'The model answers only from numbered sources and cites them. Document text is marked as data, not instructions.[^backend/app/generation.py]' },
      { title: 'Check the grounding', kind: 'check', text: 'Each sentence must cite a valid source, and enough of its terms must appear in that source.[^backend/app/grounding.py]' },
    ],
  },
  contributions: [
    'Built the ingestion pipeline for PDF, Markdown and text.[^backend/app/ingestion.py]',
    'Implemented hybrid retrieval, with an optional cross-encoder as the reranker.[^backend/app/retrieval.py]',
    'Added Redis for retrieval caching and conversation sessions.[^backend/app/cache.py]',
    'Built the React/TypeScript interface with streaming answers and clickable citations.[^frontend/src/App.tsx]',
    'Wrote the evaluation harness and set it up as a gate in CI.[^backend/eval/run_eval.py]',
  ],
  challenges: [
    {
      title: 'Two searches with scores that cannot be compared',
      text: ['Cosine similarity and full-text rank use different scales, and weights tuned on a few documents rarely carry over. I used Reciprocal Rank Fusion, which looks only at positions and favors passages that both searches found.[^backend/app/retrieval.py]'],
    },
    {
      title: 'A cache that must never be stale',
      text: ['A cached result is wrong as soon as a document is added or removed. Each cache key includes a version number for the whole collection, and every upload or deletion raises it, so old entries can no longer be read.[^backend/app/retrieval.py]'],
    },
    {
      title: 'Checking an answer without a second model',
      text: ['The groundedness check compares terms and does not call another model. It is fast and gives the same result every time, so it can run on every answer and in CI. It catches uncited and invented sentences, but it does not prove that an answer is faithful.[^backend/app/grounding.py]'],
    },
  ],
  security: [
    'Document text reaches the model marked as data, with the instruction to ignore any commands inside it.[^backend/app/generation.py]',
    'Uploads are limited in size and to PDF, Markdown and text.[^backend/app/main.py] The container does not run as root.[^backend/Dockerfile]',
    'If Redis is unavailable at startup, the app continues with an in-memory cache.[^backend/app/services.py]',
    'If the model fails during an answer, the reader sees an error instead of a cut-off answer that looks complete.[^backend/app/main.py]',
    'There is no sign-in. Everyone who can open the app sees all of its documents, so it is not ready for private ones.',
  ],
  evaluation: {
    intro: 'The labeled set has 18 questions that the sample documents answer and 3 that they do not. I ran the evaluation and the tests again on December 30, 2026, in offline mode.[^backend/eval/dataset.jsonl]',
    results: [
      { label: 'Expected document in the top five', value: '100%' },
      { label: 'Answer accuracy', value: '94%' },
      { label: 'Correctly declined to answer', value: '3 of 3' },
      { label: 'Answers with unsupported sentences', value: '0' },
      { label: 'Tests passed', value: '28' },
    ],
    notes: [
      'This is a small set over four short documents, so it works as a regression check and not as a general benchmark. Offline mode copies sentences from the sources, which makes high groundedness expected. Results with OpenAI models are not published.',
      'The one missed answer comes from a paraphrase. The offline answerer declined instead of guessing.',
      'Two more tests need live PostgreSQL and Redis. They were skipped locally, and CI provides both services.[^.github/workflows/ci.yml]',
    ],
  },
  deployment: [
    'Docker Compose starts the API, the web app, PostgreSQL with pgvector, and Redis.[^docker-compose.yml] CI lints, tests, runs the evaluation and builds both images on every change.[^.github/workflows/ci.yml]',
  ],
  limitations: [
    'Groundedness is measured by word overlap, so a sentence can pass while changing the meaning.',
    'Switching the embedding model means indexing the documents again.',
  ],
  technologies: [
    { group: 'Backend', items: ['Python', 'FastAPI', 'Server-Sent Events'] },
    { group: 'Retrieval', items: ['PostgreSQL', 'pgvector', 'Full-text search', 'OpenAI Embeddings'] },
    { group: 'Caching and sessions', items: ['Redis'] },
    { group: 'Interface', items: ['React', 'TypeScript', 'Vite'] },
    { group: 'Delivery', items: ['Docker', 'GitHub Actions', 'Pytest'] },
  ],
};
