# TRAIDE Docs

**Live URL (target):** [docs.traidedefi.com](https://docs.traidedefi.com)
**Status:** v0.1 scaffold built 2026-05-19. Stub content in place, awaits real content fills as TRAIDE ships features.

The official documentation for TRAIDE: the DEX, TRAIDE Agent, the Intelligence API, the x402 integration surface, and the ACiD-side joint flagship.

## Why this exists

- **Honesty enforcement.** Public docs require precise claims, which prevents the drift that caused the 2026-05-14 CertiK lie. Docs that say "no third-party audit commissioned yet" become the source of truth.
- **Brand vehicle.** Every external dev or agent who hits docs.traidedefi.com lands inside TRAIDE's surface.
- **Foundation for Intelligence API.** Docs ingest into the RAG corpus, so the Intelligence API can answer "how do I integrate TRAIDE" from docs the same way it answers "what is x402 batch settlement" from research.
- **Required for any real ecosystem grant.** Every Base / Optimism / Superchain grant reviewer expects docs.

## Architecture

Same pattern as `traide-quote-tool`: static site, Cloudflare Pages, no build step.

```
public/
  index.html                 SPA shell with sidebar + content area
  app.js                     Hash routing, fetches MD, renders via marked.js (CDN)
  style.css                  TRAIDE brand, dark slate + purple/cyan
  content/                   Markdown source for each docs page
    getting-started.md
    architecture.md
    contracts.md
    agent-integration.md
    x402-payments.md
    swap-tool-api.md
    intelligence-api.md
    faq.md
wrangler.toml                Cloudflare Pages config
package.json                 Minimal, for wrangler dev tooling
```

No framework, no JS bundler. Pure HTML/CSS/vanilla-JS with `marked.js` for MD render. Hash routing (`docs.traidedefi.com/#/architecture` -> fetches `content/architecture.md`).

Trade-off: no full-text search built in. For search, point users at the Intelligence API once it ships (`intel.traidedefi.com/query?...`). Self-referential and on-brand.

## Why not Mintlify / Docusaurus / VitePress

Considered. Decision: stay in the existing pattern (static + Cloudflare Pages, no build) so the deploy story is identical to the quote tool and the maintenance burden is zero. If docs scale past ~30 pages or need richer features (versioned docs, OpenAPI integration, multi-language search), migrate then.

## Content categories (initial)

| Page | Audience | Status |
|---|---|---|
| Getting Started | Everyone | stub, needs real content as v2 ships |
| Architecture | Devs, agents | stub, needs contract addresses + diagrams |
| Contracts Reference | Devs, agents | stub, will pull from tokenAddresses.ts |
| Agent Integration | Agents (humans wiring them) | stub, mirror /agents/integrate page |
| x402 Payments | Agents | stub, needs x402 receiver flow |
| Swap Tool API | Devs, agents | stub, mirror swap.traidedefi.com README |
| Intelligence API | Agents, paying customers | stub, mirror intelligence-api README |
| FAQ | Everyone | stub, fill as questions come in |

## Local dev

```bash
cd /Users/nobanksnearby/Documents/traide-docs
npm install
npx wrangler pages dev public --compatibility-date=2026-05-19
```

Open http://localhost:8788. Edit MD files in `public/content/` and refresh.

## Deploy

```bash
npx wrangler pages deploy public --project-name=traide-docs
```

Add custom domain `docs.traidedefi.com` via Cloudflare Pages dashboard. Same pattern as the quote tool.

## Future enhancements (as content matures)

- Auto-extract Contracts Reference from `traide-frontend/src/config/tokenAddresses.ts` via a build step
- Pull OpenAPI spec from `traide-backend/src/openapi.json` if it gets generated
- Add a "Recently Updated" feed at the docs root
- Wire to the Intelligence API for in-docs search

## License

MIT. The docs are open, just like the contracts.
