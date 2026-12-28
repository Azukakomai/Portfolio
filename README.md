# Mohammad Azka — Portfolio + RAG Assistant

A frontend repository for my personal portfolio and its embedded AI assistant, paired with a standalone backend repository:

- **`frontend/`** — Next.js (App Router) + React + TypeScript + CSS Modules. Editorial portfolio with a pinned WebGL scroll journey, a turnable 3D project wheel, sticky footer wordmark, self-hosted Involve typeface, and a bottom-right streaming chat popup. No-WebGL and reduced-motion fallbacks are included.
- **Backend API** — lives in its own repository: [`Azukakomai/Portfolio-Backend`](https://github.com/Azukakomai/Portfolio-Backend). FastAPI RAG API using a small, committed, file-based index (no database): hybrid search over NumPy cosine similarity and BM25, fused with Reciprocal Rank Fusion, then streamed answers from Groq.
- **`_archive/raw-portfolio/`** — the original static HTML/CSS/JS site, kept as the visual and content reference during the migration.

The two apps deploy as **two separate Vercel projects** (frontend from this repository, backend from `Portfolio-Backend`), with no external database or vector store.

---

## Architecture

```text
Browser
  │
  │  static portfolio + chat widget
  ▼
Next.js frontend (frontend/)  ──── POST {NEXT_PUBLIC_API_URL}/api/chat ────┐
                                                                           │
                                                                           ▼
                                                              FastAPI backend (Portfolio-Backend)
                                                                 │
                                      ┌──────────────────────────┴──────────────────────────┐
                                      │  Hybrid retrieval (in memory, no DB)                 │
                                      │  • Gemini query embedding (RETRIEVAL_QUERY, 768-d)   │
                                      │  • NumPy cosine similarity over embeddings.npy       │
                                      │  • BM25Okapi keyword ranking over chunk text         │
                                      │  • Reciprocal Rank Fusion (k=60) → top 4 chunks      │
                                      └──────────────────────────┬──────────────────────────┘
                                                                 │
                                                                 ▼
                                                          Groq chat completion
                                                  openai/gpt-oss-120b, streamed plain text
                                                                 │
                                      ◄────── text/plain stream ─┘
```

- **Knowledge source:** `data/portfolio.md` in `Portfolio-Backend` is split into semantic `---`-delimited chunks.
- **Build-time indexing:** `build_index.py` embeds each chunk with Google AI Studio `gemini-embedding-001` (`RETRIEVAL_DOCUMENT`, 768 dimensions), L2-normalizes the vectors, and writes `data/rag_index.json` + `data/embeddings.npy`. Both generated files are committed so cold starts only load static files into RAM.
- **Runtime:** the backend loads the index on first use (cached in memory), embeds the user's question, runs hybrid retrieval, injects the top 4 chunks into the system prompt, and streams the Groq response as `text/plain; charset=utf-8` chunks. The frontend reads the response with `fetch` + `ReadableStream` and renders Markdown incrementally.

---

## Repository layout

```text
.
├── frontend/
│   ├── app/
│   │   ├── layout.tsx          # metadata, viewport, font preload, ChatWidget
│   │   ├── page.tsx            # skip link, Journey, WorkSection, Footer
│   │   └── globals.css         # tokens, reset, focus styles, chat Markdown styles
│   ├── components/
│   │   ├── Journey.tsx         # pinned WebGL opening + intro/hero/portal copy
│   │   ├── JourneyHeader.tsx   # in-journey nav, brand mark, Get in touch CTA
│   │   ├── WorkSection.tsx     # About, Projects, Experience, Highlights, Skills, Contact
│   │   ├── ProjectCarousel.tsx # selected project detail synced with the wheel
│   │   ├── WorksWheel.tsx      # 3D project wheel (wheel, drag, touch, keyboard, index)
│   │   ├── ExperienceTabs.tsx  # Experience / Education / Organizations tabs
│   │   ├── ContactSection.tsx  # copy email/phone, social + resume links
│   │   ├── Rhythm.tsx          # dotted gradient rings
│   │   ├── Footer.tsx          # sticky footer + gradient wordmark
│   │   ├── WheelGlide.tsx      # wheel inertia wrapper
│   │   ├── chat/ChatWidget.tsx # FAB, popup, streaming, Markdown, reset/error states
│   │   └── *.module.css        # component-scoped styles
│   ├── lib/
│   │   ├── content.ts          # typed portfolio content + starter prompts
│   │   ├── journey.ts          # scroll-stage choreography + canvas fallback
│   │   ├── shader.ts, math.ts  # WebGL shader and helpers
│   │   └── wheelGlide.ts       # page-wide wheel inertia
│   ├── public/
│   │   ├── assets/             # images, resume PDFs
│   │   ├── fonts/              # self-hosted Involve-Regular.woff2
│   │   ├── mark.svg, azka-wordmark.svg, portal-river.webp
│   ├── .env.example
│   └── vercel.json
├── _archive/raw-portfolio/     # original static site (reference)
├── .gitignore
└── README.md
```

The FastAPI backend lives in its own repository, [`Azukakomai/Portfolio-Backend`](https://github.com/Azukakomai/Portfolio-Backend):

```text
Portfolio-Backend/
├── app/
│   ├── main.py                 # FastAPI app, CORS, validation, rate limit, /api/chat
│   ├── rag.py                  # index loading, Gemini query embedding, BM25 + RRF
│   └── config.py               # env-driven settings
├── data/
│   └── portfolio.md            # source-of-truth chunks (20 semantic chunks)
├── build_index.py              # regenerates rag_index.json + embeddings.npy
├── tests/test_backend.py
├── requirements.txt            # production dependencies (pinned to Vercel)
├── requirements-dev.txt        # + uvicorn, pytest, httpx
├── .env.example
├── .python-version             # 3.12
└── vercel.json                 # bundles data/** with app/main.py, maxDuration 30
```

---

## Local development

Prerequisites: **Node.js 22+** (npm included) and **Python 3.12**.

### 1. Backend (separate repository)

```powershell
git clone https://github.com/Azukakomai/Portfolio-Backend.git
cd Portfolio-Backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
Copy-Item .env.example .env
```

Fill in `Portfolio-Backend/.env`:

```dotenv
GEMINI_API_KEY=your_google_ai_studio_key
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

- `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) is used both by `build_index.py` and at runtime to embed questions.
- `GROQ_API_KEY` is only needed at runtime for `POST /api/chat`.
- `ALLOWED_ORIGINS` is optional locally; when unset it defaults to `http://localhost:3000,http://127.0.0.1:3000`.

Build (or rebuild) the committed RAG index once the key is in place:

```powershell
.\.venv\Scripts\python.exe build_index.py
```

This writes `data/rag_index.json` and `data/embeddings.npy` in `Portfolio-Backend`. **Commit both files together** whenever `portfolio.md` changes.

Run the API:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Useful checks:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/api/health
.\.venv\Scripts\python.exe -m pytest -q
```

API surface:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Returns `{ status, chunks, index_ready }`. Reports `degraded` if the index files are missing. |
| `POST` | `/api/chat` | Body: `{ "messages": [{ "role": "user" \| "assistant", "content": "..." }] }`. Returns a streamed `text/plain; charset=utf-8` answer. |

Input validation: non-empty messages, user messages up to 1,000 characters, the last message must be from the user, and only the last 8 turns are replayed. Older assistant turns are trimmed before being sent to the model so long answers never block a follow-up. Basic rate limiting is **20 requests per minute per client IP, in memory** (per server instance — it resets on restart and is not shared across Vercel function instances).

### 2. Frontend

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. `frontend/.env.local` sets the backend URL:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Notes:

- `NEXT_PUBLIC_API_URL` is inlined at build time. Restart `npm run dev` after changing it, and set it in Vercel **before** building the production deployment.
- Without a running backend (or with missing keys), the chat popup still opens and degrades cleanly: it shows an inline offline message with Azka's email instead of breaking the page.
- Production build check: `npm run build` then `npm start -- -p 3000`.

### Chat widget behavior

- Bottom-right floating button (`Ask AI about Azka`) opens a popup anchored above it; the tooltip hides while open and `Escape` closes the popup and returns focus to the button.
- First open shows a welcome card and four starter chips. Enter sends, Shift+Enter adds a newline.
- Streamed Markdown is rendered incrementally with auto-scroll. Header status switches between `Portfolio assistant` and `Thinking...`.
- Reset clears the conversation; closing keeps it for the next open. HTTP/streaming failures remove the empty assistant bubble and show the offline card with a `mailto:` contact link.

---

## Content updates

When portfolio copy, projects, experience, or skills change:

1. Update the display components/content in `frontend/lib/content.ts`.
2. Update the matching chunk(s) in `data/portfolio.md` in the `Portfolio-Backend` repository.
3. Re-run `build_index.py` in `Portfolio-Backend` and commit the refreshed `data/rag_index.json` and `data/embeddings.npy` there.
4. Run backend tests in `Portfolio-Backend` and `npm run build` in `frontend/`.

RAG answers are intentionally limited to facts present in `portfolio.md`; the system prompt instructs the model to say when it lacks information and point to Azka's email instead of inventing details.

---

## Deployment (two Vercel projects)

No Vercel projects are created by these repositories; create them from the Vercel dashboard or CLI — the backend from `Azukakomai/Portfolio-Backend` and the frontend from this repository.

### Project 1 — Backend (Azukakomai/Portfolio-Backend)

1. **Import** the `Azukakomai/Portfolio-Backend` repository in Vercel.
2. **Root Directory:** repository root (`.`).
3. **Framework Preset:** FastAPI — Vercel's FastAPI preset auto-detects `app/main.py`. `.python-version` pins Python `3.12`, and `vercel.json` bundles `data/**` with the function and sets `maxDuration: 30`.
4. **Environment Variables** (Production and Preview as needed):

   | Name | Value |
   | --- | --- |
   | `GEMINI_API_KEY` | Google AI Studio API key used for query embeddings |
   | `GROQ_API_KEY` | Groq API key used for chat completions |
   | `GROQ_MODEL` | `openai/gpt-oss-120b` |
   | `ALLOWED_ORIGINS` | Comma-separated frontend origins, e.g. `http://localhost:3000,https://<your-frontend-project>.vercel.app` (include `https://<project>-<git-branch>-<scope>.vercel.app` too if you use preview deployments) |

5. Deploy and note the backend URL, e.g. `https://<backend-project>.vercel.app`. Check `GET /api/health` returns `index_ready: true`.

> `GEMINI_API_KEY` must also be present when you run `build_index.py` locally; the index is built at development time and committed, not generated on Vercel.

### Project 2 — Frontend (`frontend/`)

1. **Import** this repository (`Azukakomai/Portfolio`) in Vercel.
2. **Root Directory:** `frontend`.
3. **Framework Preset:** Next.js (`frontend/vercel.json` sets `"framework": "nextjs"`).
4. **Environment Variables:**

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | Deployed backend origin, e.g. `https://<backend-project>.vercel.app` (no trailing slash) |

   This value is embedded into the client bundle at build time, so set it before the first build; after changing it, redeploy.
5. Deploy, then add the resulting frontend origin to the backend project's `ALLOWED_ORIGINS` and redeploy the backend if CORS blocks requests.

### CORS and origins

- The backend only allows origins listed in `ALLOWED_ORIGINS` (defaults to `http://localhost:3000,http://127.0.0.1:3000` when unset).
- Trailing slashes are stripped automatically. Include both the production frontend domain and any custom domain you attach.

---

## Troubleshooting

| Symptom | Likely cause / fix |
| --- | --- |
| `503 ... GROQ_API_KEY is not configured` | Add `GROQ_API_KEY` to `.env` in `Portfolio-Backend` (or Vercel env vars) and restart/redeploy. |
| `503 RAG index is missing` / `/api/health` reports `index_ready: false` | Run `python build_index.py` in `Portfolio-Backend` and make sure `data/rag_index.json` and `data/embeddings.npy` exist. |
| `503 ... GEMINI_API_KEY is not configured` while answering | Add `GEMINI_API_KEY` for runtime query embeddings. |
| CORS error in the browser console | Add the exact frontend origin (scheme + host, no trailing slash) to `ALLOWED_ORIGINS` on the backend and redeploy. |
| `429 Too many messages` | In-memory rate limit (20/min/IP). Wait a moment; each server instance has its own bucket. |
| Chat shows the offline card | Backend URL is wrong/unreachable, or the backend returned an error status; the card displays the server's message plus Azka's email. |
| Fonts or visuals differ from the reference | `frontend/public/fonts/` holds the self-hosted Involve face, and `_archive/raw-portfolio/` keeps the original site as a content reference. Journey and editorial styles live in the `*.module.css` files next to their components. |

---

## Archive

`_archive/raw-portfolio/` contains the original static site (`index.html`, `styles.css`, `main.js`, assets, and its original README) preserved with `git mv` for reference and visual parity checks. It is not served by either app and can be removed once the migration is no longer needed as a reference.
