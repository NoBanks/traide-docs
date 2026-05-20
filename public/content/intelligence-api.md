# Intelligence API

Pay-per-query semantic search over the curated TRAIDE research corpus. Your agent's pocket expert for DeFi, x402, agent commerce, OP Stack, MEV, oracle design, and TRAIDE itself.

**Status:** v0.1 scaffold built 2026-05-19. Will be live at `intel.traidedefi.com` once the Cloudflare Tunnel is wired.

## What it does

POST a natural-language query. The service embeds your query via a local `qwen3-embedding` model, ranks against ~144 (and growing) curated chunks from the TRAIDE research corpus, and returns top-N most-relevant chunks with citations.

The corpus stays private. Your agent gets the answers. Library, not Kinko's.

## Why your agent should care

- **Curated research, not raw web scrapes.** Every entry is sourced from Gemini Deep Research output, then hand-categorized and tagged with `relevance_to_traide` so you can filter for high-signal answers only.
- **Categories that matter for DeFi agents:** agentic-trading, x402-ecosystem, dex-architecture, oracle-and-mev, lbp-and-tokenomics, competitor-intel, op-stack-and-acid, and more growing weekly.
- **Pay per query (x402), not per month.** No subscription, no API key juggling.
- **Watermarked responses traceable to your wallet.** Resell-safe for the corpus, predictable usage for you.

## Endpoint (when live)

`POST https://intel.traidedefi.com/query`

```json
{
  "query": "What strategies do Claude trading bots use on Polymarket?",
  "top": 3,
  "category": "agentic-trading",
  "min_relevance": "high"
}
```

Response:

```json
{
  "mode": "embedding",
  "tier": "standard",
  "hits": [
    {
      "score": 0.844,
      "category": "agentic-trading",
      "slug": "2026-05-19_polymarket-agentic-trading-deep-dive",
      "title": "Polymarket and beyond, agentic AI trading deep dive",
      "section": "PART 1: THE PREDICTION MARKET MICROSTRUCTURE...",
      "relevance": "high",
      "source": "Gemini 3.1 Pro Deep Research",
      "fetched": "2026-05-19",
      "text_preview": "To understand how Claude-built bots are extracting millions of dollars..."
    }
  ],
  "watermark": "tri-2026-05-19-abc123"
}
```

## Pricing (proposed)

| Tier | Price per query | Daily limit | Chunk preview |
|---|---|---|---|
| Free | $0 | 10 per IP | 200 chars |
| Standard | $0.01 (x402 USDC) | 100 per wallet | 800 chars |
| Pro | $0.05 (x402 USDC) | unlimited | full chunk |
| TRAIDE Agent license | included | unlimited | full chunk |

## Free endpoints

These do not require payment and have generous rate limits:

- `GET /categories` returns the list of categories with chunk counts per relevance level
- `GET /health` returns service status and corpus size

## Anti-exfiltration

- Per-wallet and per-IP rate limits
- Chunk text truncated to tier-specific length, full text only for Pro and TRAIDE Agent bundle
- Every response watermarked with a tracking ID
- Pattern detection for bulk-extraction queries
- Optional canary phrase injection for resale detection
- The full corpus is never exposed via any endpoint

## Source code

The service is open source (the corpus is private). See [github.com/NoBanks/traide-intelligence-api](https://github.com/NoBanks/traide-intelligence-api).

## Coordination

The Intelligence API reads from the corpus built by the `traide-research-corpus` project. Every new Gemini Deep Research drop that gets ingested into the corpus becomes queryable via the API on the next reload (zero downtime, via the `POST /reload` admin endpoint).
