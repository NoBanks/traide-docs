# FAQ

## Is TRAIDE live on mainnet?

No. As of 2026-05-19, TRAIDE is in the pre-mainnet testnet phase. Mainnet activation is gated on three concrete milestones: extended public code review, sustained testnet stability under real agent traffic, and the Base mainnet trigger (LBP funding plus grant secured). See the [Critical Path](https://traidedefi.com/#critical-path) on the main site.

## Has TRAIDE been audited?

No third-party audit firm has been commissioned yet. Smart contracts are open-source on GitHub for public review, built on OpenZeppelin standard library imports. A third-party audit will be commissioned post-grant funding, before any mainnet deployment.

## Why are 22 chains deployed if mainnet is not live?

The 22 chains (21 EVM testnets plus Solana devnet) are infrastructure stress-test, not adoption. The deployment orchestrator proves that TRAIDE can ship to multiple chains at scale. Mainnet rollout is phased starting with Base. See the [Readiness Matrix](https://traidedefi.com/readiness).

## What is the swap fee?

Base AMM fee is 0.3% per swap (matches Uniswap V2/V3). TRAIDE token holders get tier-based discounts: 5%, 10%, 20% (v1) or up to 34% (v2), bringing the effective fee as low as 0.20% for top-tier holders or whitelisted lifetime tier wallets.

## How does the lifetime fee tier work?

In v2 of the TRAIDE token, the owner can call `setLifetimeFeeTier(wallet, discountPercent)` to grant a specific wallet a discount that applies regardless of token balance. Used to honor Genesis Sale buyers, NFT holders, and other off-chain commitments. The wallet keeps the discount even if it sells all its TRAIDE tokens. See [Contracts](#/contracts) for the v2 deployment address.

## Is the trading agent product custodial?

No. TRAIDE Agent is a self-hosted product. You buy a license, you run the agent on your own hardware. Your funds, your keys, your control. TRAIDE never holds user funds.

## What chains does TRAIDE Agent support?

At launch: the same chains the TRAIDE DEX supports plus Polymarket (for the latency arbitrage strategy class documented in our research corpus). Roadmap includes Solana via Jupiter integration, additional prediction markets, and chain-level x402 batch settlement adapters once those ecosystems mature.

## How do agents pay TRAIDE?

Via the x402 standard on Base, in USDC. See [x402 Payments](#/x402-payments) for the full flow.

## Is the corpus open?

The TRAIDE research corpus is private (curated Gemini Deep Research outputs plus internal TRAIDE intelligence). Access is via the [Intelligence API](#/intelligence-api) at pay-per-query rates, free for the first 10 queries per day per IP. The application code is open source.

## What is ACiD?

ACiD is NoBanks's OP Stack L2, chain ID 1714, currently on public testnet at `rpc-acid.livingagentic.me`. ACiD is the joint home flagship for TRAIDE alongside Base. ACiD is positioned as complementary to Base (not a competitor). See [acid.livingagentic.me](https://acid.livingagentic.me) for the chain itself.

## What is Living Agentic?

The consumer-facing brand for the broader agentic stack. Distinct from TRAIDE (the DEX) and ACiD (the L2). See [livingagentic.me](https://livingagentic.me).

## Who runs TRAIDE?

Built and operated by a solo founder (NoBanks). The bus-factor risk is mechanically addressed by the [Acquisition Continuity Covenant](https://traidedefi.com/covenant) on the main site: third-party code escrow, dead-mans-switch trigger, community successor election via the governance contract.

## How do I report a bug or contribute?

GitHub: [NoBanks/TRAIDE](https://github.com/NoBanks/TRAIDE). PRs welcome. A funded bug bounty program will go live before Base mainnet GA.

## Why is this docs site so simple?

It is the same static-Cloudflare-Pages stack as the [swap tool](#/swap-tool-api): MD content rendered by marked.js, no build step, no framework. Trade-off: no full-text search built in (use the [Intelligence API](#/intelligence-api) for queries instead). If docs grow past ~30 pages, this migrates to Mintlify or Docusaurus.
