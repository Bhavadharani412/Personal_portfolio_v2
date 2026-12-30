# Security Policy

## Scope

This security policy covers the Personal Portfolio v2 web application (`bhavadharani.me`) and its stateless Cloudflare Worker chatbot API (`worker/`).

## Security Controls in Place

- **Secret Isolation**: `GROQ_API_KEY` and Cloudflare deployment credentials are kept strictly in platform-managed secrets (`.dev.vars` or `.env` locally, Cloudflare Worker secrets and GitHub Actions secrets in production).
- **Fail-Closed Origin Enforcement**: `POST /api/chat` validates the request `Origin` against an explicit `ALLOWED_ORIGINS` list and returns `403 Forbidden` when missing or disallowed.
- **Payload & Input Bounding**: Request bodies are capped at 4 KB (`readJson`) and chat messages are capped at 500 characters.
- **Abuse & Quota Protection**:
  - Per-IP sliding-window rate limiter keyed on `CF-Connecting-IP` (`worker/rateLimiter.ts`).
  - Instant `CHAT_ENABLED` kill switch (`"true"` / `"false"`) to pause LLM calls without taking down the portfolio.
- **Safe Output Rendering**: Assistant replies are sanitized, checked for ungrounded claims, and rendered as React text elements without `dangerouslySetInnerHTML`.
- **Zero Visitor Data Storage**: The portfolio operates statelessly without cookies, analytics databases, or persisted visitor chat logs.

## Reporting a Vulnerability

If you discover a security issue or unintended exposure, please report it directly via email:

- **Contact**: `mailto:bhavadharanik412@gmail.com`
- Please include steps to reproduce and the affected endpoint or component.
