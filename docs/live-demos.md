# Live demos: plan and status

Status on December 31, 2026: **nothing is deployed yet.** Three of the four addresses that Render would assign were requested and answered 404. Each project has a demo container that was built and checked on my
computer, with the limits of the free host. The remaining step needs a hosting account, which only I can create.

| Project | Demo files | Start at 0.1 CPU | Memory used, of 512 MB | Outside checks |
| --- | --- | --- | --- | --- |
| Conversation Intelligence Engine | `infra/demo/`, `render.yaml` | 33–67 s | up to 168 MB | 31 passed |
| LLM Agent with Secured Tool Gateway | `demo/`, `render.yaml` | 73–90 s | up to 142 MB | 19 passed |
| RAG Knowledge Assistant | `demo/`, `render.yaml` | 36–65 s | up to 95 MB | 15 passed |
| OncoIntake AI | `demo/`, `render.yaml` | 53–84 s | up to 140 MB | 15 passed |

The longer times are from runs where several demos started at once on a busy laptop. Real times on the host are not known yet.

## What each project needs

| | Conversation Engine | Agent gateway | RAG assistant | OncoIntake |
| --- | --- | --- | --- | --- |
| Frontend | React, static files | same | same | same |
| Backend | Fastify API and a separate worker (Node.js) | Two FastAPI services | FastAPI | FastAPI |
| Data | PostgreSQL 17, Redis | SQLite | PostgreSQL with pgvector and Redis, or memory | Qdrant, embedded or separate |
| Model provider | Optional: OpenAI or Bedrock | Optional: OpenAI | Optional: OpenAI | Optional: any OpenAI-compatible |
| Existing containers | Production and development Compose files | Compose | Compose | Compose |
| Existing CI | Tests, browser tests, evaluation, image scan | Tests, red team, images | Tests, evaluation gate, images | Tests, evaluation, images |
| What stood in the way | Refuses demo sign-in in production mode; needs five processes | Public accounts share one database; its token endpoint must stay private | Anyone could upload or delete documents | PyTorch does not fit into 512 MB; anyone could upload or edit |
| In the demo | One container, database filled at build time, worker included | Both services, secrets made at start | Memory instead of PostgreSQL and Redis | Hashing embedder, no reranker |

## Why Render

| Host | Fit | Cost |
| --- | --- | --- |
| **Render, free web service** | Runs a container with 512 MB. Sleeps after 15 minutes without visitors. 750 hours a month for all services together, which is enough when they sleep | $0. Without a payment method on file it stops at the limit instead of billing ([docs](https://render.com/docs/free)) |
| Vercel | Right for this portfolio. The demos keep state in memory or run background processes, which functions do not | $0 for the portfolio |
| Hugging Face Spaces | Would fit PyTorch, but Docker Spaces need a paid plan ([docs](https://huggingface.co/docs/hub/en/spaces-overview)) | Paid plan |
| Railway | Works, but the free allowance is a small monthly credit | About $5 a month |
| AWS | The Conversation Engine has Terraform for it, never applied | From about $84 a month, estimated in that repository |

To get rid of the sleep, the smallest paid Render plan can be set for one service at a time.

## Put them online

1. Merge the `live-demo` branch in each project repository. Its checks build the container and test it from outside.
2. Create a free account at [render.com](https://render.com) with GitHub. Do not add a payment method.
3. For each project choose **New > Blueprint**, select the repository and apply. `render.yaml` has every setting.
4. Run the **demo** workflow on GitHub with the public address. It repeats the outside checks against the real deployment.
5. Add the address, the commit and the date to `liveDemo` in `content/projects/<project>.ts`:

   ```ts
   liveDemo: { url: 'https://….onrender.com', commit: '<commit from /version.json>', checked: 'January 2, 2027' },
   ```

   The home page and the case study then show the demo button and the version. Do this only after step 4 has passed.

## Evidence to keep for each deployment

Address, commit from `/version.json`, the workflow run from step 4, the deploy log in Render, and the date. Nothing here yet.

## Recordings

Until then the site shows recordings of the same containers, made with `node scripts/record-walkthroughs.mjs`. They contain no
edits. Captions are separate `.vtt` files.
