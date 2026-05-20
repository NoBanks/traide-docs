# Agent Integration

Wire any MCP-speaking agent to TRAIDE in 90 seconds. Or use the REST surface directly if you do not run MCP.

## Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "traide": {
      "url": "https://api.traidedefi.com/api/v1/mcp",
      "transport": "http"
    }
  }
}
```

Restart Claude Desktop. The TRAIDE tool surface appears in your tool list: `get_protocol_stats`, `get_quote`, `simulate_swap`, `execute_swap`, `list_supported_chains`, `list_protocol_contracts`.

Free tools (stats, list chains, list contracts) answer inline. Paid tools (quote, simulate, execute) redirect to the x402-gated REST endpoint.

## Cursor

Add to your `.cursor/mcp.json` at the project or user level:

```json
{
  "mcpServers": {
    "traide": {
      "url": "https://api.traidedefi.com/api/v1/mcp",
      "transport": "http"
    }
  }
}
```

The TRAIDE tools become available to any chat or agent context inside Cursor.

## Custom MCP client (TypeScript)

```typescript
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { HttpClientTransport } from "@modelcontextprotocol/sdk/client/http.js";

const transport = new HttpClientTransport(new URL("https://api.traidedefi.com/api/v1/mcp"));
const client = new Client({ name: "my-agent", version: "0.1.0" }, { capabilities: {} });
await client.connect(transport);

const tools = await client.listTools();
const stats = await client.callTool({ name: "get_protocol_stats", arguments: {} });
console.log(stats);
```

## REST direct (no MCP)

If your agent stack does not run MCP yet, hit the REST surface directly. See [x402 Payments](#/x402-payments) for the per-call payment flow.

```javascript
import { wrapFetchWithPayment } from "x402-fetch";
import { createWalletClient, http } from "viem";
import { base } from "viem/chains";

const account = /* your agent wallet */;
const client = createWalletClient({ account, chain: base, transport: http() });
const fetchWithPay = wrapFetchWithPayment(fetch, client);

const r = await fetchWithPay("https://api.traidedefi.com/api/v1/agent/quote", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    token_in:  "USDC",
    token_out: "TRAIDE",
    amount_in: "100000000",
    chain:     8453,
  }),
});
console.log(await r.json());
```

The first call returns 402 with payment instructions. `x402-fetch` settles in USDC on Base via the x402 facilitator and replays the request. No API keys to manage.

## Public bounty for first agent integrators

> **The first developer whose autonomous agent routes a cumulative $100 in volume through the TRAIDE x402 endpoints earns 50,000 TRAIDE token tier rewards.**

Volume measured at the public x402 receiver wallet on Base: `0x897025A3d0260fAeA5Dc705e2037b8AFB0480F23`. One bounty, first proof wins. We pay the humans wiring the bots, not the bots themselves.

Submit proof to: traide bounties via the contact form on traidedefi.com. Public GitHub gist preferred.
