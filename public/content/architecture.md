# Architecture

The honest read on what TRAIDE is built on, what is deployed, and what is not yet.

## Layer 1: smart contracts

TRAIDE ships an 11-contract architecture: TRAIDE Token (v2 introduces configurable fee discount tiers plus per-wallet lifetime fee tier whitelist), TRAIDE AMM (constant product, integrated fee discount), TRAIDE Staking, TRAIDE Factory, TRAIDE Router, TRAIDE Governance (OpenZeppelin Governor with TimelockController), TRAIDE Fee Distribution, TRAIDE Bridge, and supporting infrastructure.

All contracts are open-source on GitHub at [NoBanks/TRAIDE](https://github.com/NoBanks/TRAIDE), built on OpenZeppelin standard library imports (ReentrancyGuard, Ownable, Pausable, ERC20). No third-party security audit firm has been commissioned yet. Mainnet activation is gated on extended public code review plus grant funding.

## Layer 2: deployment surface

The protocol has been stress-tested across 26 chains: 25 EVM testnets plus Solana devnet. Since August 2026 new chains ship via CREATE2 through a canonical proxy, so 10 of the 11 contracts land at identical addresses on every new chain (0G Galileo, GOAT Testnet3, Celo Sepolia, Robinhood Chain Testnet, Arc Testnet all match). This is infrastructure stress-test, not adoption. See [Contracts](#/contracts) for the per-chain deployment status.

Mainnet rollout is phased. Base ships first as the flagship hub because Base is the home of x402 and the agentic-economy thesis. ACiD ships second as the joint home flagship (OP Stack L2 owned by NoBanks).

## Layer 3: backend services

- **TRAIDE Backend:** Node/TypeScript Express app, exposes the agent API surface, MCP server, x402-gated endpoints, public stats endpoint.
- **MCP Server:** mounted inside the backend at `/api/v1/mcp`. Any MCP-speaking agent (Claude Desktop, Cursor, custom) can connect.
- **Stats endpoint:** `/api/v1/stats` returns Defillama-conformant JSON. Pre-mainnet: TVL/volume/fees return null with status `pending_mainnet`.

## Layer 4: frontend

React + Wagmi + ReOwn AppKit. Hosted at traidedefi.com. Components include the Hero, Tokenomics, Roadmap, Readiness Matrix (per-chain status), Covenant (acquisition continuity plan), Critical Path (three gates to mainnet), Liquidity Bootstrap mechanics.

## Layer 5: agent surface

- **swap.traidedefi.com:** the public Swap Tool, free quote comparison across DEXs. Used by both humans and agents. See [Swap Tool API](#/swap-tool-api).
- **intel.traidedefi.com (target):** the pay-per-query Intelligence API. See [Intelligence API](#/intelligence-api).
- **/agents/integrate page on traidedefi.com:** copy-paste configs for Claude Desktop, Cursor, custom MCP clients, plus the 50,000 TRAIDE token bounty for the first agent to route $100 of volume through the x402 endpoints.

## Layer 6: continuity

The [Acquisition Continuity Covenant](https://traidedefi.com/covenant) on the main site documents the third-party code escrow, the dead-mans-switch trigger, the successor election via the governance contract, and the 26-chain operations runbook. Bus-factor critique addressed mechanically.

## Honest security posture

- Open-source code, public for review.
- Built on OpenZeppelin libraries.
- Pre-mainnet testnet phase, no real funds in any contract.
- No third-party audit firm commissioned (cost prohibitive pre-grant).
- Multi-sig and timelock exist at the bridge contract and governance contract specifically, NOT on every admin function. AMM admin functions use single-key `onlyOwner` and will move to multi-sig at mainnet activation.
- Bug bounty: not yet funded or live. Will be scoped and funded before mainnet GA on Base.
