# Swap Tool API

[swap.traidedefi.com](https://swap.traidedefi.com) hosts the free public quote comparison tool. The same data is available as a clean JSON API.

## Endpoint

`GET https://swap.traidedefi.com/api/quote`

| Param | Required | Example | Notes |
|---|---|---|---|
| `chain` | yes | `base`, `eth`, `arbitrum`, `optimism`, `polygon`, `solana` | Lowercase chain id |
| `sell` | yes | `USDC` or `0x833589f...` | Symbol for popular tokens, or full address |
| `buy` | yes | `ETH` or `0x4200000...` | Same |
| `amount` | yes | `100` | In sell-token human units (not wei) |

## Example

```bash
curl 'https://swap.traidedefi.com/api/quote?chain=base&sell=USDC&buy=ETH&amount=100'
```

## Response

```json
{
  "chain": "base",
  "sell": "USDC",
  "buy": "ETH",
  "sellAmount": "100",
  "quotes": [
    {
      "source": "1inch",
      "buyAmount": "0.0287",
      "gasEstimate": "180000",
      "executeUrl": "https://app.1inch.io/...",
      "latencyMs": 412
    },
    {
      "source": "TRAIDE",
      "status": "pending_mainnet",
      "note": "TRAIDE quote available at Base mainnet GA."
    }
  ],
  "best": "1inch",
  "fetchedAt": "2026-05-19T22:14:00Z"
}
```

## Sources

Currently integrated:

| Chain | Source | API key |
|---|---|---|
| Solana | Jupiter Quote API v6 | none required |
| EVM (Ethereum, Base, Arbitrum, Optimism, Polygon) | 1inch Aggregator v6 | free tier from portal.1inch.dev |
| Base (post-mainnet) | TRAIDE AMM router | none required |

v1.5 will add: 0x Swap API, CoW Protocol, KyberSwap, ParaSwap.

## Caching

Each unique query is cached at the Cloudflare edge for 5 seconds. Repeat queries within that window return cached responses with sub-50ms latency.

## Rate limits

No hard rate limit on the free public endpoint. If abuse appears, we will add Cloudflare-side limiting (typically 100 req/min per IP). For agents needing guaranteed throughput, the v1.5 x402-tip path will offer paid priority queries.

## Status check

```bash
curl https://swap.traidedefi.com/api/health
```

Returns service status, supported chains, and whether the 1inch key is configured upstream.

## Source code

Open source: [github.com/NoBanks/traide-quote-tool](https://github.com/NoBanks/traide-quote-tool). MIT licensed. Forks welcome.

## Why this exists

The same aggregator logic is used by TRAIDE's swap UI internally. Productizing it as a free public tool gives TRAIDE brand impressions on every quote query (even when TRAIDE doesn't win), gives agents a one-endpoint price discovery surface, and validates the dual-use thesis: every piece of TRAIDE infrastructure can also be a public good.
