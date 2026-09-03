# Contracts

The deployed TRAIDE contracts per chain, as of 2026-09-03.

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

v1 contracts are deployed across the other 23 chains of the 25-chain surface as part of the deployment orchestrator stress test. See the [Readiness Matrix](https://traidedefi.com/readiness) on the main site for per-chain status, RPC stability, and the trigger for each chain's mainnet promotion.

| Status | Chain | Notes |
|---|---|---|
| Flagship | Base Sepolia | v2 deployed |
| Flagship | ACiD Testnet (1714) | v2 deploy queued, awaiting tunnel restore |
| New | Robinhood Chain Testnet (46630) | full 11-contract CREATE2 fleet, deployed + Blockscout-verified 2026-09-03 |
| Ready | Sepolia, Arbitrum Sepolia, Optimism Sepolia, Polygon Amoy | v1, follow Base mainnet by ~30 days |
| Staged | BSC Testnet, Avalanche Fuji, Unichain Sepolia, Sonic, Monad, Berachain | v1, demand-signal gated |
| Queued | 10 other chains | v1, partner-ask gated |
| Staged | Solana Devnet | separate program, separate audit pass |

Detailed addresses for v1 deployments live in [tokenAddresses.ts on GitHub](https://github.com/NoBanks/TRAIDE/blob/main/traide-frontend/src/config/tokenAddresses.ts).

## Robinhood Chain Testnet (46630), CREATE2 fleet

Deployed 2026-09-03 through the canonical CREATE2 proxy with the V1 salt set. All 11 sources are verified on [explorer.testnet.chain.robinhood.com](https://explorer.testnet.chain.robinhood.com). Ten of the eleven addresses are identical on every CREATE2 fleet chain; the router differs because it takes the chain's WETH as a constructor argument.

| Contract | Address |
|---|---|
| token | `0x341936d89E1182c52440351B7AA1070001CEeb99` |
| amm | `0x4b6781AfC7e91D65acdD37a424D7A43f170f9120` |
| staking | `0x61ebb11021aF722e5B88412e89C8943cC774A7Dd` |
| factory | `0xC1b443bDD37128ceB15e9b6F2c4DD3284e92259f` |
| router | `0x4709456D0ef485462c28Ec2235711d23a3f11417` |
| governance | `0x0bA8977C22EB07d8CdFbC87D7bB5c988578e0D7F` |
| timelock | `0x675eb11A7C49fE2d03a9B6eEE7aCeb6b50a03611` |
| oracle | `0xDe730c24018C0bdb7d821B331Cdc6C444041199f` |
| feeDistribution | `0xCCE43DEf5912e53ab17dA22C7805fe5698216dc3` |
| multicall | `0x1B210947E967E69bB480053F0cD2b7E1bb2A4024` |
| bridge | `0xe6F21B958592E3C4F35a1c5a654a4f626c13e3f7` |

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
