import conflict from './images/oncointake-conflict.png';
import evaluation from './images/oncointake-evaluation.png';
import type { Project } from './types';

export const oncointakeAi: Project = {
  slug: 'oncointake-ai',
  name: 'OncoIntake AI',
  summary: 'Builds an intake summary from synthetic patient records, quotes the source of every value, and shows conflicts and gaps instead of guessing.',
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
