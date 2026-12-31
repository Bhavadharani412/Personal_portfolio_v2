# Portfolio Platform — Engineering

## 1. Engineering Goals

1. **Clear Separation of Concerns**: Static frontend on Vercel; stateless AI API boundary on Cloudflare Workers.
2. **Security at Trust Boundaries**: Browser input is untrusted; secrets remain strictly on the Worker.
3. **Zero Database Complexity**: No D1 or external database dependencies; knowledge lives in version-controlled code synchronized with `content/*.md`.
4. **Automated Verification**: TypeScript lint, unit/API tests, content drift checks, and chatbot grounding evaluations run in CI.
5. **Graceful Degradation**: Optional AI features never block core portfolio browsing.

---

## 2. Repository Structure

```text
personal-portfolio-v2/
├── README.md
├── SECURITY.md
├── docs/
│   ├── architecture.md
│   ├── engineering.md
│   ├── chatbot-analytics.md
│   └── deployment-operations.md
├── content/
│   ├── profile.md
│   ├── journey.md
│   ├── experience.md
│   ├── skills.md
│   ├── writing.md
│   └── projects/
├── src/
│   ├── components/
│   ├── data/
│   └── utils/
├── worker/
│   ├── index.ts
│   ├── groq.ts
│   ├── knowledge.ts
│   ├── rateLimiter.ts
│   └── types.ts
├── chatbot/
│   └── evaluation/
├── scripts/
├── tests/
└── .github/
    └── workflows/
```

---

## 3. Worker API Surface

### `POST /api/chat`

Request:
```json
{
  "message": "What projects have you built?",
  "chat_session_id": "cs_optional"
}
```

Response:
```json
{
  "reply": "...",
  "chat_session_id": "cs_...",
  "request_id": "req_..."
}
```

Responsibilities:
- enforce `Origin` allow-list (`ALLOWED_ORIGINS`, fail-closed `403`)
- cap request body size at 4 KB (`readJson`) and message length at 500 characters
- check `CHAT_ENABLED` kill switch
- rate-limit by client IP (`CF-Connecting-IP`)
- retrieve relevant portfolio context from `worker/knowledge.ts`
- call Groq with a 12-second timeout, sanitize Markdown formatting, and verify grounded claims
- return a clean conversational reply without exposing internal file citations

### `GET /api/health`

Lightweight health check returning `{ status: "ok", engineer: "Bhavadharani", system: "Portfolio Chatbot Worker API", build, request_id }`.

---

## 4. Source-of-Truth Content Validation

`npm run validate-content` (`scripts/validate-content.ts`) verifies that every project in `content/projects/*.md`, `src/data/portfolioData.ts`, and `worker/knowledge.ts` stays in sync so UI cards and chatbot knowledge never drift apart.

```mermaid
flowchart LR
    MD["content/projects/*.md"] --> Sync["scripts/validate-content.ts"]
    UI["src/data/portfolioData.ts"] --> Sync
    KB["worker/knowledge.ts"] --> Sync
    EvalSet["chatbot/evaluation/questions.json"] --> Eval["scripts/eval-chatbot.ts"]
    KB --> Eval
    Sync --> Gate{"CI Verification Gate"}
    Eval --> Gate
```

---

## 5. Observability

The Worker emits structured operational logs to Cloudflare Observability (`wrangler tail` / Workers Logs) without storing personal data or chat transcripts:

```json
{
  "request_id": "req_...",
  "route": "/api/chat",
  "status": 200,
  "duration_ms": 412
}
```
