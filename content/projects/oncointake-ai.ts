import conflict from './images/oncointake-conflict.png';
import evaluation from './images/oncointake-evaluation.png';
import poster from './images/poster-oncointake-ai.jpg';
import type { Project } from './types';

export const oncointakeAi: Project = {
  slug: 'oncointake-ai',
  name: 'OncoIntake AI',
  summary: 'Builds an intake summary from synthetic patient records, quotes the source of every value, and shows conflicts and gaps instead of guessing.',
  pitch: 'New oncology patients arrive with records from several places, and someone has to find the gaps and contradictions before the visit.',
  capabilities: [
    'Marks each field as documented, pending, missing or in conflict',
    'Quotes the record behind every value instead of paraphrasing it',
    'Compares four retrieval strategies side by side, with measured results',
  ],
  stack: ['Python', 'FastAPI', 'Qdrant', 'sentence-transformers', 'React', 'TypeScript'],
  brief: {
    does: 'Turns a fictional patient’s records into an intake summary that shows sources, conflicts and gaps.',
    built: 'Ingestion, four retrieval strategies, the extraction and conflict rules, the guardrails, the evaluation and the dashboard.',
    evidence: 'Hybrid search with reranking reached a recall@5 of 0.988 on 41 labeled queries. 311 backend tests pass.',
    status: 'A portfolio demonstration on synthetic records. It is not a medical product and has not been clinically validated.',
  },
  walkthrough: {
    seconds: 38,
    poster,
    description: 'Opens a fictional patient whose records disagree on the stage, reads the source quotes, writes the summary, and compares retrieval strategies.',
  },
  demoModel: 'No LLM: rules extract the values and code writes the summary.',
  repository: 'https://github.com/sivamacharla/oncointake-ai',
  commit: 'f4aaf3fd8ecdae3f56d35f79f121011bd2abf639',
  screenshots: [
    {
      image: conflict,
      alt: 'An intake page for a synthetic patient. A red alert says the records disagree on stage, showing Stage II and Stage III with their sources. Other fields are marked documented or missing.',
      caption: 'Two synthetic records disagree on the stage. The app shows both and does not choose.',
    },
    {
      image: evaluation,
      alt: 'The evaluation dashboard with tables comparing BM25, vector, hybrid and reranked retrieval.',
      caption: 'The evaluation page compares all four retrieval strategies.',
    },
  ],
  overview: [
    'OncoIntake AI reads a synthetic patient’s PDFs, notes and JSON exports and prepares a structured summary for a first visit. It covers diagnosis, stage, treatment history, biomarkers, goals and pending documents.[^README.md]',
    'It is a demonstration on fictional records. It gives no medical advice, has not been clinically validated, and is not affiliated with any healthcare organization.',
  ],
  problem: [
    'New oncology patients arrive with records from several places. Before the visit, someone has to work out what is documented, what is still pending, and where the records contradict each other.',
    'A model that simply summarizes the chart is risky here. It can fill a gap with a plausible guess, or pick one of two conflicting values without saying so.',
  ],
  architecture: {
    intro: 'A FastAPI backend handles ingestion, retrieval and intake, with vectors in Qdrant and a React dashboard on top. A language model is optional and off by default.[^backend/app/container.py]',
    diagram: {
      description: 'Records are screened and split, then indexed. Retrieval searches one patient’s records. Rules extract quoted values, a status is set for each field, and the summary is checked before it reaches the dashboard. A language model is optional.',
      nodes: [
        { id: 'records', at: [0, 0], label: 'Records', detail: 'PDF, text, JSON', kind: 'store' },
        { id: 'ingest', at: [1, 0], label: 'Ingest and screen', detail: 'Quarantines commands', kind: 'check' },
        { id: 'index', at: [2, 0], label: 'BM25 and Qdrant', detail: 'Two indexes', kind: 'store' },
        { id: 'retrieval', at: [3, 0], label: 'Retrieval', detail: 'One patient only', kind: 'code' },
        { id: 'dashboard', at: [0, 1], label: 'Dashboard', detail: 'React', kind: 'code' },
        { id: 'summary', at: [1, 1], label: 'Summary', detail: 'Assembled by code', kind: 'code' },
        { id: 'status', at: [2, 1], label: 'Field status', detail: 'Conflicts and gaps', kind: 'check' },
        { id: 'rules', at: [3, 1], label: 'Extraction rules', detail: 'Exact quotes', kind: 'code' },
        { id: 'model', at: [1, 2], label: 'Language model', detail: 'Optional, checked', kind: 'model' },
      ],
      edges: [
        { from: 'records', to: 'ingest' },
        { from: 'ingest', to: 'index' },
        { from: 'index', to: 'retrieval' },
        { from: 'retrieval', to: 'rules', label: 'passages' },
        { from: 'rules', to: 'status' },
        { from: 'status', to: 'summary' },
        { from: 'summary', to: 'dashboard' },
        { from: 'model', to: 'summary', label: 'off by default', optional: true },
      ],
    },
    steps: [
      { title: 'Ingest and screen', kind: 'check', text: 'Records are split by section. Text that reads like instructions to software is quarantined and never used for extraction.[^backend/app/safety.py]' },
      { title: 'Retrieve for one patient', kind: 'code', text: 'BM25 and vector search run only on that patient’s records. Their results are fused and then reranked by a cross-encoder.[^backend/app/retrieval/service.py]' },
      { title: 'Extract with quotes', kind: 'code', text: 'Rules read values word for word from the retrieved text.[^backend/app/onboarding/extract.py]' },
      { title: 'Resolve the status', kind: 'check', text: 'Each field becomes documented, pending, missing or in conflict. Follow-up questions cover only what is unresolved.[^backend/app/onboarding/engine.py]' },
      { title: 'Write the summary', kind: 'model', text: 'By default, code assembles the summary from quotes. An optional model can write it from the same records.[^backend/app/llm/generator.py]' },
      { title: 'Check the model', kind: 'check', text: 'Claims without support in the cited text are rejected and replaced with the deterministic version.[^backend/app/llm/guardrails.py]' },
    ],
  },
  contributions: [
    'Built ingestion for PDF, text and JSON, with duplicate detection and background jobs that report progress.[^backend/app/ingestion/service.py]',
    'Implemented four retrieval strategies behind one service, and a debugger that compares them side by side.[^backend/app/retrieval/service.py]',
    'Wrote the extraction and conflict rules, including negated, uncertain and retracted findings.[^backend/app/onboarding/assertions.py]',
    'Built the guardrails for optional model output.[^backend/app/llm/guardrails.py]',
    'Built the evaluation runner and the React dashboard that displays its results.[^backend/app/evaluation/runner.py]',
  ],
  challenges: [
    {
      title: 'Knowing when nothing is relevant',
      text: [
        'Vector search always returns its nearest passages, even for a question with no answer in the records. I set a minimum similarity from eight off-topic queries and measured it on eight others. All eight were then correctly left unanswered, and no answerable question was lost with the real embedding model.[^docs/evaluation.md]',
      ],
    },
    {
      title: 'Keeping patients apart',
      text: ['The patient filter is applied inside the vector database and checked again on every result. A test replaces the store with one that leaks, to prove that the second check works.[^backend/app/retrieval/service.py]'],
    },
    {
      title: 'Edge cases I had not thought of',
      text: [
        'Three separate rounds of QA added 62 tests to the project. In the first round, 24 of 38 failed. Later ones caught “stage II acute kidney injury” being read as a cancer stage, and a value marked “entered in error” being treated as valid.',
        'I fixed the rules and left the QA tests unchanged. CI verifies their checksums before running them.[^qa/round3/REMEDIATION.md]',
      ],
    },
  ],
  security: [
    'Text in a record that reads like a command to software is quarantined and shown for review. It is never used for extraction.[^backend/app/safety.py]',
    'Each search is limited to one patient inside the vector database, and every result is checked again afterwards.[^backend/app/retrieval/service.py]',
    'Output from the optional model is compared with the cited text. What is not supported is replaced by the version that code assembled.[^backend/app/llm/guardrails.py]',
    'Uploads are limited in size, page count and file type.[^backend/app/config.py]',
    'There are no real user accounts, no encryption at rest and no compliance claim. It must not hold real patient data.',
  ],
  evaluation: {
    intro: 'Retrieval was measured on 41 labeled queries over 68 passages, using MiniLM embeddings and a cross-encoder on a CPU.[^eval_results/retrieval_metrics.csv]',
    results: [
      { label: 'Recall@5: keyword search (BM25)', value: '0.780' },
      { label: 'Recall@5: vector search', value: '0.951' },
      { label: 'Recall@5: hybrid', value: '0.963' },
      { label: 'Recall@5: hybrid with reranking', value: '0.988' },
      { label: 'Median query time: hybrid / with reranking', value: '12 ms / 62 ms' },
      { label: 'Results from the wrong patient', value: '0' },
      { label: 'Backend tests passed', value: '311' },
    ],
    notes: [
      'Reranking gave the best results here and took about five times as long. The set is small and I wrote it myself, so differences of a few hundredths mean little.',
      'Three backend tests are opt-in because they load real models or call a live one. They were skipped in the run I repeated on December 30, 2026.',
    ],
  },
  deployment: [
    'Docker Compose starts the API, Qdrant and the dashboard, reachable only from the same machine.[^docker-compose.yml] The image contains both retrieval models, so nothing is downloaded while it runs.[^backend/Dockerfile]',
  ],
  limitations: [
    'The extraction rules cover the wording in this dataset. New phrasing needs new rules, which is the price of never inventing a value.',
    'No live language model was evaluated. That path is covered by mocked tests and 29 handwritten outputs.',
    'There is no real authentication, and the project should not be used with real patient data.',
  ],
  technologies: [
    { group: 'Backend', items: ['Python', 'FastAPI', 'Pydantic'] },
    { group: 'Retrieval', items: ['BM25', 'Qdrant', 'sentence-transformers', 'Cross-encoder reranking'] },
    { group: 'Interface', items: ['React', 'TypeScript', 'Vite'] },
    { group: 'Testing and delivery', items: ['Pytest', 'Vitest', 'Docker Compose', 'GitHub Actions'] },
  ],
};
