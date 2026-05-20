# x402 Payments

TRAIDE's agent API surface uses x402 (HTTP 402 payment required) for per-call payment. This page documents how the flow works, what gets charged, and what is coming with batch settlement.

## What x402 is

x402 is the HTTP 402 standard for autonomous machine-to-machine payments, championed by Coinbase Developer Platform. Pay-per-call in USDC. No API keys. No accounts. No subscriptions.

For TRAIDE: every paid agent endpoint returns HTTP 402 the first time, with a payment requirements JSON body. Your agent reads the requirements, settles the payment via an x402 facilitator (typically the Coinbase one), and replays the request with the `X-Payment` header. The endpoint then serves the response.

## What gets charged

| Endpoint | Free or paid | Indicative price |
|---|---|---|
| `GET /api/v1/stats` | Free (Defillama-conformant) | $0 |
| `GET /api/v1/agent/discover` | Free (tool catalog) | $0 |
| `POST /api/v1/agent/quote` | Paid | ~$0.005 per call |
| `POST /api/v1/agent/simulate_swap` | Paid | ~$0.01 per call |
| `POST /api/v1/agent/execute_swap` | Paid | ~$0.05 per call (plus AMM swap fee, plus chain gas) |

Exact pricing tunable post-launch based on demand. The free tier exists deliberately so agents can discover the surface before committing payment.

## Receiver wallet

Public x402 receiver on Base: `0x897025A3d0260fAeA5Dc705e2037b8AFB0480F23`.

This wallet receives every x402 settlement for TRAIDE's agent endpoints. Public for auditability and for the bounty program (see [Agent Integration](#/agent-integration)).

## Client-side flow (recommended: x402-fetch)

```javascript
import { wrapFetchWithPayment } from "x402-fetch";
import { createWalletClient, http } from "viem";
import { base } from "viem/chains";

const account = /* your agent wallet, with USDC on Base */;
const client = createWalletClient({ account, chain: base, transport: http() });
const fetchWithPay = wrapFetchWithPayment(fetch, client);

const r = await fetchWithPay("https://api.traidedefi.com/api/v1/agent/quote", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ token_in: "USDC", token_out: "TRAIDE", amount_in: "100000000", chain: 8453 }),
});
```

The library handles 402 detection, facilitator settlement, header construction, and request replay. Your code looks like a normal `fetch`.

## Server-side flow (TRAIDE side)

TRAIDE's backend uses x402-express middleware. Implementation reference:

```typescript
import { x402 } from 'x402-express';

router.post('/quote',
  x402.requirePayment({
    asset: 'USDC',
    chain: 'base',
    amount: '5000',  // $0.005 in USDC atomic units (6 decimals)
    recipient: '0x897025A3d0260fAeA5Dc705e2037b8AFB0480F23',
  }),
  quoteHandler
);
```

## Batch settlement (roadmap: v1.1 post-mainnet)

x402 added batch settlement support on 2026-05-12. The agent escrows USDC once, pays per-call with off-chain signed vouchers, and the seller (TRAIDE) batches N vouchers into a single on-chain settle transaction.

For TRAIDE this drops per-call cost approaching zero and per-call latency approaching off-chain speed, which unlocks high-frequency agent workloads (market-makers, arbitrage routers, multi-chain liquidity probes) that per-request settlement makes uneconomical.

Status: scoped, build plan written, deferred to v1.1 right after Base mainnet GA so the v1 audit scope stays clean. See the [TRAIDE GitHub](https://github.com/NoBanks/TRAIDE) for the X402_BATCH_SETTLEMENT docs.

## Why x402 specifically

- No API keys to manage (your agent's wallet IS the identity)
- No subscriptions (pay only for actual use)
- Standard HTTP semantics (works in any HTTP client)
- Backed by Coinbase plus the broader CDP / Base ecosystem (the standard your competition is also adopting)
- Future-proof: if AP2 (Google's competing standard) or another protocol wins, TRAIDE's backend abstracts the payment layer so the swap-out is a backend change, not an agent-side breaking change.
