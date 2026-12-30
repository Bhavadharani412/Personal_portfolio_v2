# Portfolio Platform — Architecture

## 1. Purpose

This portfolio is designed as a small, dependable web product combining a creative sketchbook-meets-npm presentation layer with a stateless serverless AI assistant (**Bhava 2.0**).

Primary responsibilities:
1. Serve the portfolio reliably on Vercel.
2. Provide a grounded portfolio chatbot via Cloudflare Workers and Groq.
3. Keep zero database overhead and zero visitor tracking.
4. Run through an automated validation and deployment pipeline.

---

## 2. Architecture at a Glance

```text
Visitor
   |
   | HTTPS
   v
Vercel (React 19 + Vite SPA)
   |-- Portfolio UI (@bhavadharani/portfolio)
   |-- Projects, Journey, Blogs, Open Source, Skills, Contact & Resume Link
   `-- Chat UI (Bhava 2.0)
          |
          | HTTPS API (VITE_API_BASE -> POST /api/chat)
          v
Cloudflare Worker (worker/index.ts)
   |-- fail-closed Origin validation & 4 KB body cap
   |-- IP rate limiting (CF-Connecting-IP)
   |-- CHAT_ENABLED instant kill switch
   |-- deterministic in-memory knowledge retrieval
   |-- grounded prompt orchestration & claim verification
   `-- structured operational request logs
          |
          v
        Groq
    LLM inference

Repository Markdown (content/*.md)
   |---> Website content (verified via validate-content CI sync)
   `---> Chatbot knowledge (worker/knowledge.ts)
```

---

## 3. Technology Stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 19 + Vite 6 + TypeScript + Tailwind CSS 4 | Portfolio SPA |
| Hosting | Vercel | Static bundle delivery & security headers |
| API | Cloudflare Workers | Stateless server-side chatbot API boundary |
| AI | Groq (`openai/gpt-oss-20b`) | Grounded LLM inference |
| Source control | GitHub | Code and Markdown content |
| CI/CD | GitHub Actions | Typecheck, test, content sync, chatbot eval & Worker deploy |
| Domain | `bhavadharani.me` / `api.bhavadharani.me` | Public portfolio & edge API addresses |

No database (no D1, Redis, or vector DB) and no analytics tracking scripts are required.

---

## 4. Component Responsibilities

### React + Vite / Vercel
Renders the portfolio chapters, interactive release timeline, package cards, field-note blogs, direct Google Docs resume link, and the Bhava 2.0 chat drawer. It never contains `GROQ_API_KEY` or server secrets.

### Cloudflare Worker
Acts as the stateless public server-side boundary:
- enforces `ALLOWED_ORIGINS` (`403 Forbidden` on missing/disallowed `Origin`)
- enforces 4 KB body size and 500-character message limits
- rate-limits requests per IP (`CF-Connecting-IP`)
- retrieves relevant portfolio knowledge from `worker/knowledge.ts`
- calls Groq with a timeout and post-generation claim verification
- returns clean conversational answers (without raw source-file citations in the UI)
- emits lightweight operational JSON logs (`request_id`, `route`, `status`, `duration_ms`, `error_type`)

### Groq
Provides fast LLM inference behind the Cloudflare Worker (`Browser -> Worker -> Groq`).

---

## 5. Reliability & Failure Isolation

The portfolio must remain 100% usable even if the Cloudflare Worker or Groq API is unreachable:
1. All portfolio chapters, links, articles, and the resume link work independently of the Worker.
2. Chat requests are bounded and rate-limited at the edge.
3. Upstream Groq timeouts or errors return a polite fallback message without exposing stack traces or secrets.
