# Portfolio Platform — Deployment & Operations

## 1. Deployment Goal

Deploy and operate the portfolio at **\$0/month** across Vercel (static React + Vite frontend) and Cloudflare Workers (stateless Bhava 2.0 chatbot API powered by Groq).

```mermaid
flowchart LR
    Repo["GitHub Repository"]

    subgraph Actions["GitHub Actions CI/CD"]
        Checks["Lint + Unit Tests + Content Sync + Offline Chatbot Eval"]
        DeployWorker["Wrangler Deploy + Smoke Check"]
        Nightly["Nightly Live Groq Eval"]
        Checks --> DeployWorker
    end

    subgraph Hosting["Zero-Cost Production Topology ($0/mo)"]
        Vercel["Vercel CDN: React 19 + Vite SPA (bhavadharani.me)"]
        CFWorker["Cloudflare Workers: Stateless Chatbot API (api.bhavadharani.me)"]
        Groq["Groq Cloud API (openai/gpt-oss-20b)"]
    end

    Repo -->|"Push / PR"| Checks
    Repo -->|"Scheduled Cron"| Nightly
    Repo -->|"Git Integration"| Vercel
    DeployWorker -->|"npx wrangler deploy"| CFWorker
    Vercel -->|"POST /api/chat"| CFWorker
    CFWorker -->|"Grounded Prompt"| Groq
    Nightly -.->|"Live Quality Benchmark"| Groq
```

---

## 2. Environments

| Environment | Frontend | Chatbot API |
|---|---|---|
| **Local** | `npm run dev` (`http://localhost:3000`) | `server.ts` proxies `/api/*` to `worker/index.ts` |
| **Staging** | Vercel v2 preview/project URL (`*.vercel.app`) | `portfolio-api-staging` on `workers.dev` |
| **Production** | `https://bhavadharani.me` | `https://api.bhavadharani.me` (or `portfolio-api.<subdomain>.workers.dev`) |

---

## 3. Required Configuration

```text
Frontend (Vercel / .env)
- VITE_API_BASE (empty locally; staging or production Cloudflare Worker URL in Vercel)

Cloudflare Worker (wrangler.jsonc + Cloudflare Secrets / .dev.vars)
- GROQ_API_KEY (Cloudflare secret / local .dev.vars)
- ALLOWED_ORIGINS (comma-separated allowed origins; fail-closed on POST)
- RATE_LIMIT_PER_MINUTE (default: "10")
- GROQ_MODEL (default: "openai/gpt-oss-20b")
- CHAT_ENABLED ("true" or "false" instant kill switch)
- BUILD_SHA (injected at deploy time by CI)
```

Never commit `.env` or `.dev.vars` files containing real secrets.

---

## 4. Cloudflare Worker Deployment (No D1 Required)

Because the Worker is completely stateless, deployment requires only setting `GROQ_API_KEY` and deploying with Wrangler:

### Staging
```bash
npx wrangler login
npx wrangler secret put GROQ_API_KEY --env staging
npx wrangler deploy --env staging
npm run smoke -- https://portfolio-api-staging.<your-subdomain>.workers.dev http://localhost:3000
```

### Production
```bash
npx wrangler secret put GROQ_API_KEY --env=""
npx wrangler deploy --env=""
npm run smoke -- https://api.bhavadharani.me https://bhavadharani.me
```

---

## 5. Vercel Frontend Deployment

1. Import `Personal_portfolio_v2` into Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
2. Set `VITE_API_BASE` in Vercel Environment Variables to your deployed Cloudflare Worker URL (no trailing slash) and redeploy.
3. Add your production Worker URL's frontend origin (`https://bhavadharani.me,https://www.bhavadharani.me`) to `ALLOWED_ORIGINS` in `wrangler.jsonc`.

---

## 6. Free-Tier Register & Quota Behaviour

| Service | Plan | Key Resource Monitored | Degraded / Overage Behaviour |
|---|---|---|---|
| **Cloudflare Workers** | Free | Daily requests & CPU time per invocation | Frontend portfolio stays 100% usable; Chatbot shows friendly offline fallback |
| **Groq Cloud API** | Free | Requests/min, requests/day, tokens/min | Protected by per-IP rate limiting, 500-char input cap, and `CHAT_ENABLED` switch |
| **Vercel** | Hobby (Free) | Static CDN bandwidth & build minutes | Static Vite SPA (`dist/`) served from CDN cache with zero serverless invocations |
| **GitHub Actions** | Free (Public Repo) | Workflow minutes | PR CI runs offline checks; nightly workflow runs live Groq evaluation |

---

## 7. Rollback & Incident Controls

- **Emergency Chatbot Kill Switch (< 1 min)**: Set `"CHAT_ENABLED": "false"` in `wrangler.jsonc` (or Cloudflare Dashboard Worker Variables) and deploy. The Worker immediately returns a polite `429` fallback without calling Groq.
- **Worker Code Rollback**: Run `npx wrangler rollback --env=""` and verify with `npm run smoke`.
- **Frontend Rollback**: Promote the previous deployment in Vercel Dashboard (or re-attach `bhavadharani.me` to `portfolio-v1`).
