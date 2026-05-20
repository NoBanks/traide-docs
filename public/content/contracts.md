# Contracts

The deployed TRAIDE contracts per chain, as of 2026-05-19.

## Base Sepolia (testnet, current v2)

| Contract | Address |
|---|---|
| TRAIDETokenV2 | `0x2c45A6cF5c95B61D4F89af81649B3fc317cdE3e8` |
| TRAIDEAMM (v2-paired) | `0xeB5ADe6C2Dd7247eD07B96baFbC2a6E0e64fbd4D` |
| Deployer | `0xcEDdA90b60748e04Ff9C4123c5f49544611748e5` |

Verify on Basescan:
- [TRAIDETokenV2 on Basescan](https://sepolia.basescan.org/address/0x2c45A6cF5c95B61D4F89af81649B3fc317cdE3e8)
- [TRAIDEAMM on Basescan](https://sepolia.basescan.org/address/0xeB5ADe6C2Dd7247eD07B96baFbC2a6E0e64fbd4D)

v2 features over v1:
- Configurable discount tier table (up to 20 tiers, owner-managed)
- Per-wallet lifetime fee tier whitelist (`setLifetimeFeeTier(wallet, discountPercent)`)
- Default tier table installed at deploy: 7 tiers from 5% to 34% discount, producing effective fees from 0.29% down to 0.20% on the AMM
- Same `getFeeDiscount(address)` signature as v1, so the AMM works against v2 with no code change

## Other testnet chains (v1 stress-test deployments)

v1 contracts are deployed across an additional 20 chains as part of the deployment orchestrator stress test. See the [Readiness Matrix](https://traidedefi.com/readiness) on the main site for per-chain status, RPC stability, and the trigger for each chain's mainnet promotion.

| Status | Chain | Notes |
|---|---|---|
| Flagship | Base Sepolia | v2 deployed |
| Flagship | ACiD Testnet (1714) | v2 deploy queued, awaiting tunnel restore |
| Ready | Sepolia, Arbitrum Sepolia, Optimism Sepolia, Polygon Amoy | v1, follow Base mainnet by ~30 days |
| Staged | BSC Testnet, Avalanche Fuji, Unichain Sepolia, Sonic, Monad, Berachain | v1, demand-signal gated |
| Queued | 9 other chains | v1, partner-ask gated |
| Staged | Solana Devnet | separate program, separate audit pass |

Detailed addresses for v1 deployments live in [tokenAddresses.ts on GitHub](https://github.com/NoBanks/TRAIDE/blob/main/traide-frontend/src/config/tokenAddresses.ts).

## Mainnet (none yet)

No mainnet deployment exists as of 2026-05-19. Mainnet activation is gated on three concrete milestones, in order:

1. Extended public code review window
2. Sustained testnet stability under real agent traffic
3. Base mainnet trigger (LBP funding plus grant secured)

See the [Critical Path](https://traidedefi.com/#critical-path) on the main site.

## How to integrate against the contracts

For now, use the testnet addresses on Base Sepolia. The interfaces are stable across v2; v1 addresses are orphaned but still on-chain.

Reading from the contracts (read-only, no gas):

```javascript
import { createPublicClient, http } from 'viem';
import { baseSepolia } from 'viem/chains';

const client = createPublicClient({ chain: baseSepolia, transport: http() });

// Read the discount tier a wallet would receive
const discount = await client.readContract({
  address: '0x2c45A6cF5c95B61D4F89af81649B3fc317cdE3e8',
  abi: [{ name: 'getFeeDiscount', type: 'function', inputs: [{ type: 'address' }], outputs: [{ type: 'uint256' }], stateMutability: 'view' }],
  functionName: 'getFeeDiscount',
  args: ['0xYOUR_WALLET'],
});
console.log('discount:', discount, 'percent'); // e.g. 20 for tier-3 holder
```

ABI files: the v2 contracts compile via Hardhat. Run `npm run compile` in the TRAIDE repo root, ABIs land in `artifacts/contracts/`.
