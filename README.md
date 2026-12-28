# PerqRadar MCP Server (`perqradar-mcp`)

[![perqradar-mcp MCP server](https://glama.ai/mcp/servers/qqgets/perqradar-mcp/badges/score.svg)](https://glama.ai/mcp/servers/qqgets/perqradar-mcp)

Official read-only **Model Context Protocol (MCP)** server for [PerqRadar](https://perqradar.com) — letting AI coding and chat assistants search 6-lock verified official digital perks, AI/cloud credits, 9,980+ free developer tools, newest-first open-source AI models by GPU VRAM & commercial license, and curated GitHub AI agent skills.

- **Zero API keys required** (public read-only endpoints only)
- **Zero runtime npm dependencies** (pure Node.js >= 20 ESM; works over `stdio` or stateless `streamable-http`)
- **Zero browser extensions, zero cashback pools, zero fake promo codes, zero refurbished goods**
- **Read-only tool annotations** (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`)

## Try Online on Glama

Browse the official [PerqRadar MCP Server listing on Glama](https://glama.ai/mcp/servers/qqgets/perqradar-mcp) before installing to:

- Browse all 7 verified tools, schemas, and automated quality/security scores
- Test the server directly in your browser using [MCP Inspector](https://glama.ai/mcp/inspector)

## Quick Setup

### Option 1: Remote Streamable HTTP (Zero Install)
Connect any MCP client that supports remote Streamable HTTP directly to:
```text
https://perqradar.com/api/mcp
```

### Option 2: `npx` via stdio (Claude Desktop, Cursor, Windsurf, Cline, VS Code)
Add to your MCP configuration file:
```json
{
  "mcpServers": {
    "perqradar": {
      "command": "npx",
      "args": ["-y", "perqradar-mcp"]
    }
  }
}
```

### Option 3: Claude Code CLI
```bash
claude mcp add perqradar -- npx -y perqradar-mcp
```

### Option 4: Local Source Checkout
```json
{
  "mcpServers": {
    "perqradar": {
      "command": "node",
      "args": ["/path/to/perqradar-mcp/src/index.mjs"]
    }
  }
}
```

Optional local HTTP mode (binds to `127.0.0.1` with DNS-rebinding origin protection):
```bash
node src/index.mjs --http --port=3333
```

## Available Tools (7 Read-Only Tools)

| Tool | Description |
| :--- | :--- |
| `perqradar_search_deals` | Search live verified deals, verbatim official promo codes, cloud/AI credits, and playtests |
| `perqradar_list_deals` | Browse verified deals filtered by channel, tier (`S`/`A`/`B`/`C`), risk quick-filter (`no_card`, `free_forever`, `has_code`, `auto_renew_safe`, `ending_soon`), identity (`student`, `developer`, `startup_founder`, etc.), country, and pagination |
| `perqradar_get_deal_detail` | Fetch full 6-point risk matrix, claim steps, trial cancel link, official source quote, and related deal for a slug |
| `perqradar_search_tools` | Search 9,980+ evergreen free developer, cloud, AI, Linux open-source desktop, and CC0 3D tools |
| `perqradar_search_ai_models` | Filter newest-first open-weights & frontier AI models by GPU VRAM (`cpu_4gb` → `multi_gpu` / `cloud_api`), modality, commercial license, and runtime (`ollama`/`vllm`/`comfyui`) |
| `perqradar_search_ai_skills` | Search curated GitHub AI agent skills, MCP tools, ComfyUI workflows, and RAG frameworks by category & stars |
| `perqradar_platform_status` | Live API health, total verified deals, free tools count, AI models count, and AI skills count |

All tools accept `responseFormat: "json"` (default) or `responseFormat: "markdown"`.

## Available Resources (3)

- `perqradar://llms.txt` — Live machine-readable platform directory (`https://perqradar.com/llms.txt`)
- `perqradar://health` — Real-time platform health JSON
- `perqradar://catalog-summary` — Combined deals, tools, models, and skills catalog snapshot

## Available Prompts (3)

- `find_local_ai_models` — Pick newest commercially safe open-weights models for a GPU VRAM tier
- `find_startup_and_student_credits` — Assemble a verified free cloud/AI credit checklist with risk-matrix audit
- `find_free_dev_alternatives` — Discover free developer tools and GitHub AI skills for a given engineering task

## Testing

```bash
# Full test suite (offline unit/adversarial tests + live https://perqradar.com integration tests)
npm test

# Offline unit & protocol tests only
npm run test:offline
```

## Security & Disclosure

- Strictly read-only; stores no user credentials, requires no login, and transmits no secrets.
- Every active promo code returned by PerqRadar is verified verbatim against official first-party pages.
- Some outbound merchant links on PerqRadar are affiliate links, transparently disclosed on every deal page.
