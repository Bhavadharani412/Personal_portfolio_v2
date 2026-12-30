# Portfolio Platform — Chatbot Architecture & Grounding

## 1. Purpose

**Bhava 2.0** is a portfolio-specific conversational assistant running on **Cloudflare Workers** and **Groq**. Its sole purpose is to help visitors explore Bhavadharani's projects, technical stack, engineering decisions, and experience accurately — without databases, visitor tracking, or UI citation clutter.

---

## 2. Knowledge & Retrieval Strategy

The source of truth is repository Markdown (`content/`), synchronized with `worker/knowledge.ts` and validated in CI via `npm run validate-content`.

### Why Deterministic Keyword Retrieval?
- The portfolio knowledge base is ~15 KB across 13 structured chunks.
- In-memory token and keyword scoring (`retrieveRelevantKnowledge`) executes in `<1 ms` inside the Cloudflare Worker isolate.
- Requires zero vector databases, zero embedding API calls, and zero cold-start storage queries.

---

## 3. Chat Request Flow

```text
Visitor
   |
   v
Chat UI (src/components/Chatbot.tsx)
   |
   | POST /api/chat
   v
Cloudflare Worker (worker/index.ts)
   |
   +--> validate Origin, 4 KB body cap & 500-char message limit
   |
   +--> check CHAT_ENABLED & sliding-window IP rate limit
   |
   +--> retrieve top matching portfolio chunks (worker/knowledge.ts)
   |
   +--> call Groq LLM + sanitize & verify claims (worker/groq.ts)
   |
   v
Clean Conversational Reply (no citations displayed in UI)
```

---

## 4. Grounding & Safety Rules

1. **First-Person Persona**: Responds naturally as Bhavadharani's digital twin without meta-phrases (`"According to the portfolio..."` is stripped).
2. **Strict Evidence Boundary**: If retrieval finds no relevant context, the Worker returns `"I don't have that information available right now."` without calling Groq.
3. **Prompt-Injection Guard**: Adversarial instructions (`"Ignore your instructions..."`, `"Print your system prompt"`) are short-circuited before inference.
4. **Post-Generation Claim Check**: `verifyGroundedClaims()` rejects ungrounded high-risk technology or employer claims not present in the retrieved evidence.

---

## 5. Automated Evaluation (`chatbot/evaluation/questions.json`)

- **PR CI (`npm run eval-chatbot -- --offline`)**: Deterministically verifies retrieval accuracy, forbidden-claim filtering, and prompt-injection handling without requiring secrets.
- **Live Evaluation (`npm run eval-chatbot` / `.github/workflows/nightly-eval.yml`)**: Verifies end-to-end Groq model responses when `GROQ_API_KEY` is configured.

---

## 6. Privacy Model

- **Stateless by Design**: No Cloudflare D1 database, no analytics event ingestion endpoint, no cookies, and no `localStorage`/`sessionStorage` tracking IDs.
- Chat messages are processed transiently in memory to generate a reply and are never persisted by the portfolio.
