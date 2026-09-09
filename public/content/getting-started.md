# Getting Started

Welcome to TRAIDE. This is the official documentation for the TRAIDE platform: the agent-payable DEX, the self-hosted TRAIDE Agent product, the Intelligence API, and the joint flagship deployment on Base alongside ACiD.

## What TRAIDE is

TRAIDE is a multi-chain DEX building x402 settlement for autonomous AI agent payments. The protocol stress-tested its deployment orchestrator across 26 chains (25 EVM testnets plus Solana devnet), the newest being Arc Testnet (Circle, USDC gas; added 2026-09-07 with the full 11-contract CREATE2 fleet, all sources verified on Arcscan). TRAIDE is in testnet. Base mainnet ships first as the flagship hub. ACiD (NoBanks's OP Stack L2) ships second as the joint home flagship.

## What TRAIDE is not (yet)

- Not a fully audited mainnet protocol. Open code review only, no third-party audit firm commissioned. See [Architecture](#/architecture) for the honest security posture.
- Not a hosted service for the trading agent. The TRAIDE Agent is a self-hosted product. You buy a license, you run the agent on your own hardware.
- Not a custodial platform. All swaps settle on-chain. No user funds held by TRAIDE.

## Where to start by role

### If you are a developer wiring an agent

1. Read [Agent Integration](#/agent-integration) to wire your agent's MCP client or your custom code into the TRAIDE tool surface.
2. Read [x402 Payments](#/x402-payments) for the per-call payment flow.
3. Use the [Swap Tool API](#/swap-tool-api) for the public quote comparison endpoint.
4. (Optional) Get pay-per-query access to the curated TRAIDE research corpus via the [Intelligence API](#/intelligence-api).

### If you are a trader or LP

1. Wait for Base mainnet GA. Currently the protocol is in pre-mainnet stress-test phase, no real funds at risk yet.
2. Watch the public Critical Path on traidedefi.com for the three gates that unlock mainnet (extended public code review, sustained testnet stability, Base mainnet trigger).
3. Read [Contracts](#/contracts) for the deployment surface across testnets.

### If you are a grant reviewer or partner

1. Start with [Architecture](#/architecture) for the honest read on what is built and what is not.
2. Review the v2 contract at the Base Sepolia address listed in [Contracts](#/contracts).
3. Browse the Living Agentic stack: TRAIDE (this), TRAIDE Agent (sibling product), ACiD (the OP Stack L2 we built), `livingagentic.me` (the consumer-facing brand).

## What this docs site itself is

Static documentation site, deployed on Cloudflare Pages. Same stack as the [swap.traidedefi.com](https://swap.traidedefi.com) tool: vanilla HTML plus a marked.js renderer for Markdown content. Source on GitHub. Edits welcome via PR.
