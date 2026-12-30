# Personal Portfolio v2 — `@bhavadharani/portfolio`

> **Product Positioning:** An interactive, sketchbook-meets-npm developer portfolio featuring a grounded AI digital twin (**Bhava 2.0**) running on Cloudflare Workers and Groq — built to give recruiters and engineers fast, accurate answers about Bhavadharani's engineering work.

**Live Product:** [bhavadharani.me](https://bhavadharani.me)  
**Resume:** [View Resume (Google Docs)](https://docs.google.com/document/d/17u_csX-cTN70aA5Aik19WEQMervqLPRdLVWG2ymZD54/edit?usp=sharing)  
**Architecture Target:** Zero-cost serverless edge infrastructure ($0/month) with zero databases, zero tracking cookies, and sub-second responsiveness.

---

## 1. Product Overview

### The Solution
A creative, clean developer portfolio (`@bhavadharani/portfolio — A little world of code & creativity`) paired with a stateless serverless AI assistant:
- **Sketchbook-Meets-npm Portfolio UI**: Warm cream pages (`#FFF6D9`), deep navy-teal outlines (`#084463`), playful package cards, spiral-notebook field notes, release-history milestones, and hand-drawn SVG illustrations.
- **Bhava 2.0 Grounded AI Digital Twin**: Answers technical questions in first person via a Cloudflare Worker and Groq LLM inference using deterministic in-memory portfolio retrieval without hallucinations.
- **Stateless Edge API & Protection Layer**: Implements fail-closed `Origin` enforcement, payload size caps, sliding-window IP rate limiting, and an instant `CHAT_ENABLED` kill switch on Cloudflare Workers — with zero database overhead or visitor tracking.

---

## 2. System Architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                     Client Layer (Browser / SPA)                        │
│   React 19 + Vite + TypeScript + Motion + Tailwind CSS + Sketchbook UI  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTPS JSON (POST /api/chat, GET /api/health)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                Edge API & Protection Layer (Serverless)                 │
│      Cloudflare Worker API (worker/index.ts) / Express Dev Proxy        │
│                                                                         │
│   ├── Fail-Closed Origin Check & CORS Preflight                         │
│   ├── 4 KB Request Cap & 500-Char Message Validation                    │
│   ├── Sliding-Window IP Rate Limiter (worker/rateLimiter.ts)            │
│   └── In-Memory Knowledge Retriever Engine (worker/knowledge.ts)        │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Grounded System Prompt
                                     ▼
                      ┌──────────────────────────────┐
                      │     AI Inference Layer       │
                      │     Groq LLM Service         │
                      │    (openai/gpt-oss-20b)      │
                      └──────────────────────────────┘
```

### Why Each Layer Exists
1. **Frontend SPA Layer**: Single-page React 19 + Vite application deployed on Vercel for instant rendering, distinct creative section layouts, and graceful fallback if the AI layer is offline.
2. **Cloudflare Worker Edge API**: Stateless API boundary (`worker/index.ts`) isolating `GROQ_API_KEY` from the browser, enforcing `ALLOWED_ORIGINS`, throttling per-IP bursts, and retrieving verified portfolio chunks before calling Groq.
3. **Groq Inference Layer**: Fast LLM inference executing grounded prompts with post-generation claim verification and output sanitization.

---

## 3. Key Engineering Decisions & Trade-Offs

| Decision | Alternative Considered | Chosen Approach | Engineering Rationale |
|---|---|---|---|
| **Knowledge Retrieval** | Vector DB (Pinecone / Vectorize) | In-Memory Token & Keyword Engine | Portfolio evidence is compact (~15 KB). In-memory retrieval in `worker/knowledge.ts` runs in <1 ms with zero external DB latency or monthly costs. |
| **Stateless Edge Design** | Relational Analytics DB (Cloudflare D1) | Stateless Worker + Structured Logs | Eliminates database maintenance, schema migrations, and visitor tracking while keeping operational logs inspectable via Cloudflare Observability. |
| **Markdown Rendering** | Heavy External Parser Libs | Custom Lightweight Inline Renderer | `FormattedChatMessage` formats bold text, bullets, code spans, and links cleanly without raw Markdown leaks or XSS risk. |
| **Local / Edge Parity** | Wrangler-only workflow | Express 5 + Worker Fetch Proxy (`server.ts`) | Allows single-command local development (`npm run dev`) while running the exact Cloudflare Worker `fetch` handler. |

---

## 4. Chatbot Architecture & Quality Evaluation

### Grounded Retrieval Flow
1. **Input Normalization**: Query string is lowercased, stripped of noise, and tokenized with stopword removal.
2. **Evidence Retrieval**: Matched against `PORTFOLIO_KNOWLEDGE` chunks in `worker/knowledge.ts`, synchronized with `content/*.md`.
3. **LLM Execution**: Grounded prompt sent to Groq (`openai/gpt-oss-20b`) with strict first-person persona rules.
4. **Sanitization & Claim Verification**: Output is stripped of meta-phrases and checked against ungrounded employer/technology claims (`verifyGroundedClaims`) before returning a clean reply.

### Automated Evaluation Benchmark (`scripts/eval-chatbot.ts`)
Tested against 9 benchmark cases in `chatbot/evaluation/questions.json` covering project facts, architecture, backend stack, internship experience, unsupported claims, and prompt-injection resistance:

```bash
# Deterministic offline retrieval & safety check (used in PR CI)
npm run eval-chatbot -- --offline

# Live Groq model-verified check (when GROQ_API_KEY is configured)
npm run eval-chatbot
```

---

## 5. Project Structure

```text
personal-portfolio-v2/
├── content/                     # Source-of-truth Markdown portfolio content
│   ├── profile.md
│   ├── journey.md
│   ├── experience.md
│   ├── skills.md
│   ├── writing.md
│   └── projects/                # Individual project Markdown files
├── src/                         # Frontend React 19 + Vite Sketchbook SPA
│   ├── components/              # UI chapters (Hero, AboutMe, Journey, Projects, Blogs, Chatbot, Doodles, etc.)
│   ├── data/                    # Structured UI portfolio data & links
│   ├── utils/                   # Configurable API URL helper (api.ts)
│   └── types.ts
├── worker/                      # Stateless Cloudflare Worker Chatbot API
│   ├── index.ts                 # API router (/api/chat, /api/health) & CORS/Origin guard
│   ├── knowledge.ts             # Knowledge base & keyword retrieval engine
│   ├── groq.ts                  # Groq LLM integration, claim check & output sanitizer
│   ├── rateLimiter.ts           # Sliding-window IP rate limiter
│   └── types.ts
├── chatbot/evaluation/          # Automated chatbot benchmark dataset (questions.json)
├── scripts/                     # Test runner, chatbot eval, content sync validator & smoke check
├── tests/                       # Unit & Worker API test suite
├── server.ts                    # Express 5 local dev proxy delegating /api to Worker handler
├── wrangler.jsonc               # Cloudflare Worker configuration (production & staging)
└── package.json
```

---

## 6. Local Development & Verification

```bash
# Install dependencies
npm install

# Start local Vite + Worker proxy server at http://localhost:3000
npm run dev

# Run verification suite
npm run lint
npm test
npm run validate-content
npm run eval-chatbot -- --offline
npm run build
```

---

## 7. Environment Variables & Configuration

| Variable | Scope | Purpose | Default |
|---|---|---|---|
| `VITE_API_BASE` | Frontend (Build-time) | Base URL for Cloudflare Worker API (empty locally for `server.ts` proxy) | `""` |
| `GROQ_API_KEY` | Server / Worker Secret | Secret key for Groq LLM API inference | *Required for live AI* |
| `GROQ_MODEL` | Worker Env | Groq model identifier | `openai/gpt-oss-20b` |
| `ALLOWED_ORIGINS` | Worker Env / `.env` | Comma-separated allowed `Origin` list (fail-closed on POST) | `https://bhavadharani.me,...` |
| `RATE_LIMIT_PER_MINUTE` | Worker Env / `.env` | Max requests allowed per IP per sliding-window minute | `10` |
| `CHAT_ENABLED` | Worker Env | Instant kill switch (`"true"` / `"false"`) for chatbot inference | `true` |
| `PORT` | Local Express Server | Port for `server.ts` dev execution | `3000` |
