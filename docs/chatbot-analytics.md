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

```mermaid
sequenceDiagram
    autonumber
    actor Visitor
    participant UI as Chat UI - Chatbot.tsx
    participant Worker as Cloudflare Worker - worker/index.ts
    participant Limiter as Rate Limiter - worker/rateLimiter.ts
    participant KB as Knowledge Retriever - worker/knowledge.ts
    participant Groq as Groq Client and Verifier - worker/groq.ts

    Visitor->>UI: Enter question in Bhava 2.0
    UI->>Worker: POST /api/chat with message and chat_session_id
    Worker->>Worker: Validate Origin allow-list, 4 KB body cap, and 500-char limit
    Worker->>Limiter: Check CHAT_ENABLED and sliding-window IP quota

    alt Disallowed Origin, rate-limited, or prompt injection
        Worker-->>UI: Structured HTTP 403 / 429 or safe refusal reply
    else Valid portfolio question
        Worker->>KB: retrieveRelevantKnowledge
        KB-->>Worker: Top matching portfolio chunks in under 1 ms
        alt Zero matching chunks
            Worker-->>UI: Polite fallback reply without LLM call
        else Grounded chunks found
            Worker->>Groq: Generate reply with first-person system prompt + evidence
            Groq->>Groq: Strip meta-phrases and verify grounded claims
            Groq-->>Worker: Verified conversational reply
            Worker-->>UI: 200 OK clean conversational reply
        end
    end
    UI-->>Visitor: Display formatted message bubble without UI citations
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
