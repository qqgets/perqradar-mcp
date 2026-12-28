import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawn } from "node:child_process";
import readline from "node:readline";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createMcpHandler, TOOLS, RESOURCES, PROMPTS } from "../src/server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "..");
const serverPath = path.resolve(pkgRoot, "src", "index.mjs");
const SKIP_LIVE = process.env.PERQRADAR_SKIP_LIVE_TESTS === "1";

function createMockFetch() {
  const calls = [];
  const fetchImpl = async (urlInput) => {
    const u = new URL(String(urlInput));
    calls.push(`${u.pathname}${u.search}`);

    const jsonRes = (body, status = 200) => ({
      ok: status >= 200 && status < 300,
      status,
      json: async () => body,
      text: async () => JSON.stringify(body),
    });

    if (u.pathname === "/api/v1/health") {
      return jsonRes({
        status: "ok",
        site: "https://perqradar.com",
        totalLiveDeals: 2507,
        database: { configured: true, connected: true },
        timestamp: "2026-12-28T00:00:00Z",
      });
    }
    if (u.pathname === "/api/v1/search") {
      return jsonRes({
        query: u.searchParams.get("q"),
        page: Number(u.searchParams.get("page") || 1),
        pageSize: Number(u.searchParams.get("pageSize") || 8),
        hasMore: true,
        liveCodes: [
          {
            slug: "mock-cloud-credits",
            merchantName: "MockCloud",
            titleEn: "$500 Free GPU Credits",
            valueAnchorText: "$500 Free",
            tier: "S",
            channelGroup: "ai_compute",
            codes: [{ codeText: "DEV500" }],
            verifiedAt: "2026-12-28T00:00:00Z",
            riskMatrix: { noCard: { status: "green" } },
          },
        ],
        playtestsAndTrials: [],
        radarMatches: [
          {
            sourceId: "neon_pricing_free",
            sourceName: "Neon Free Tier",
            titleEn: "Neon Serverless Postgres — 100 Free Projects",
            priceTagEn: "$0 Forever",
            tier: "S",
            channelGroup: "cloud_dev",
            extractedCode: null,
            sourceUrl: "https://neon.tech/pricing",
            contentHash: "ab6dbd430cca62a4ff3fdbea084b0f10",
            verifiedAt: "2026-12-28T00:00:00Z",
          },
        ],
        totalRadarMatches: 12,
      });
    }
    if (u.pathname === "/api/v1/deals") {
      return jsonRes({
        totalDeals: 40,
        totalGroups: 25,
        offset: Number(u.searchParams.get("offset") || 0),
        limit: Number(u.searchParams.get("limit") || 10),
        hasMore: true,
        tierCounts: { S: 5, A: 20 },
        groups: [
          {
            lead: {
              slug: "mock-student-pack",
              merchantName: "MockEdu",
              titleEn: "Student Cloud Starter Pack",
              valueAnchorText: "$200 Credit",
              tier: "S",
              channelGroup: "identity_edu",
              codes: [],
              verifiedAt: "2026-12-28T00:00:00Z",
              riskMatrix: { cardRequired: { status: "green" } },
            },
          },
        ],
      });
    }
    if (u.pathname === "/api/v1/deals/mock-student-pack") {
      return jsonRes({
        deal: {
          slug: "mock-student-pack",
          merchantName: "MockEdu",
          titleEn: "Student Cloud Starter Pack",
          summaryZh: "学生免费云额度",
          valueAnchorText: "$200 Credit",
          tier: "S",
          status: "live",
          channelGroup: "identity_edu",
          codes: [{ codeText: "EDU200" }],
          riskMatrix: {
            cardRequired: { status: "green", noteEn: "No credit card required" },
          },
          stepsHint: "Verify .edu email on official portal.",
          cancelUrl: null,
          trialDays: null,
          sourceQuote: "Students receive $200 in credits with valid .edu email.",
          verifiedAt: "2026-12-28T00:00:00Z",
          expiresAt: null,
        },
        related: {
          slug: "mock-related-deal",
          merchantName: "MockHost",
          titleEn: "Free Domain for Students",
          valueAnchorText: "1 Year Free",
          tier: "A",
          channelGroup: "cloud_dev",
          codes: [],
          verifiedAt: "2026-12-28T00:00:00Z",
        },
      });
    }
    if (u.pathname === "/api/v1/deals/server-error-slug") {
      return {
        ok: false,
        status: 500,
        text: async () => "Internal upstream error",
      };
    }
    if (u.pathname === "/api/v1/tools") {
      return jsonRes({
        total: 120,
        totalDirectoryCount: 9985,
        page: 1,
        totalPages: 12,
        hasMore: true,
        items: [
          {
            name: "Supabase",
            category: "dev_cloud",
            subcategory: "database",
            badgeEn: "Always Free Tier",
            summaryEn: "Open-source Postgres backend with generous free tier.",
            vendorDomain: "supabase.com",
            sourceUrl: "https://supabase.com",
            isMonetized: true,
            verifiedAt: "2026-12-28T00:00:00Z",
          },
        ],
      });
    }
    if (u.pathname === "/api/v1/ai-models") {
      return jsonRes({
        total: 15,
        page: 1,
        totalPages: 2,
        summary: { catalogTotal: 140, commercial_ok: 110, open_weights: 125 },
        skillsCount: 320,
        models: [
          {
            id: "qwen-coder-32b",
            name: "Qwen Coder 32B",
            org: "Alibaba Qwen",
            releasedAt: "2026-10-01",
            modality: "coding",
            accessType: "open_weights",
            license: "Apache 2.0",
            commercialStatus: "commercial_ok",
            commercialNoteEn: "Free commercial use under Apache 2.0.",
            paramSizes: ["32B"],
            minVramGb: 20,
            vramTier: "gpu_24gb",
            vramSummaryEn: "Fits single 24GB GPU in Q4 GGUF.",
            quickRunCommand: "ollama run qwen2.5-coder:32b",
            recommendedRuntimes: ["ollama", "vllm"],
            weightVariants: [
              {
                label: "Q4_K_M GGUF",
                format: "gguf",
                sizeGb: 19.8,
                minVramGb: 22,
                url: "https://huggingface.co/example",
              },
            ],
            downloads: { huggingFace: "https://huggingface.co/example" },
          },
        ],
      });
    }
    if (u.pathname === "/api/v1/ai-skills") {
      return jsonRes({
        total: 8,
        catalogTotal: 320,
        page: 1,
        totalPages: 1,
        skills: [
          {
            id: "playwright-mcp",
            owner: "microsoft",
            name: "playwright-mcp",
            repoUrl: "https://github.com/microsoft/playwright-mcp",
            stars: 12500,
            forks: 900,
            license: "Apache-2.0",
            commercialStatus: "commercial_ok",
            updatedAt: "2026-12-20",
            category: "browser_web",
            descriptionEn: "Playwright MCP server for browser automation.",
            recommendedModalities: ["llm", "coding"],
          },
        ],
      });
    }
    if (u.pathname === "/llms.txt") {
      return {
        ok: true,
        status: 200,
        text: async () => "# PerqRadar\nOfficial verified perks.",
      };
    }
    return { ok: false, status: 404, text: async () => "Not Found" };
  };
  return { fetchImpl, calls };
}

test("Offline unit suite: protocol negotiation, annotations, all 7 tools (JSON & Markdown), resources, prompts, and edge cases", async () => {
  const { fetchImpl, calls } = createMockFetch();
  const handler = createMcpHandler({ baseUrl: "https://perqradar.com", fetchImpl });

  // 1. Protocol version negotiation
  const init2024 = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2024-11-05" },
  });
  assert.equal(init2024.result.protocolVersion, "2024-11-05");
  assert.ok(init2024.result.instructions.includes("https://perqradar.com"));
  assert.ok(init2024.result.capabilities.prompts);

  const initFuture = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 2,
    method: "initialize",
    params: { protocolVersion: "2099-01-01" },
  });
  assert.equal(initFuture.result.protocolVersion, "2025-06-18");

  // 2. Notifications return null (no response emitted)
  const notif = await handler.handleMessage({
    jsonrpc: "2.0",
    method: "notifications/initialized",
  });
  assert.equal(notif, null);

  // 3. Ping, invalid request, unknown method
  const ping = await handler.handleMessage({ jsonrpc: "2.0", id: 3, method: "ping" });
  assert.deepEqual(ping.result, {});

  const badReq = await handler.handleMessage({ id: 4 });
  assert.equal(badReq.error.code, -32600);

  const unknownMethod = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 5,
    method: "nonexistent/method",
  });
  assert.equal(unknownMethod.error.code, -32601);

  // 4. Tools list & read-only annotations check
  const toolsList = await handler.handleMessage({ jsonrpc: "2.0", id: 6, method: "tools/list" });
  assert.equal(toolsList.result.tools.length, TOOLS.length);
  assert.equal(toolsList.result.tools.length, 7);
  for (const tool of toolsList.result.tools) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.annotations.destructiveHint, false);
    assert.equal(tool.annotations.idempotentHint, true);
  }

  // 5. All 7 tools in JSON mode + Markdown mode
  const searchJsonRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 10,
    method: "tools/call",
    params: { name: "perqradar_search_deals", arguments: { q: "gpu", page: 2, limit: 5 } },
  });
  assert.equal(searchJsonRes.result.isError, false);
  const searchData = JSON.parse(searchJsonRes.result.content[0].text);
  assert.equal(searchData.liveCodes[0].codes[0], "DEV500");
  assert.equal(searchData.page, 2);
  assert.equal(searchData.radarMatches.length, 1);
  assert.equal(searchData.radarMatches[0].merchant, "Neon Free Tier");
  assert.equal(searchData.radarMatches[0].slug, null);
  assert.ok(!searchData.radarMatches[0].perqradarUrl.includes("undefined"));

  const searchMdRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 11,
    method: "tools/call",
    params: { name: "perqradar_search_deals", arguments: { q: "gpu", responseFormat: "markdown" } },
  });
  assert.equal(searchMdRes.result.isError, false);
  assert.ok(searchMdRes.result.content[0].text.includes("# PerqRadar Deal Search"));
  assert.ok(searchMdRes.result.content[0].text.includes("DEV500"));
  assert.ok(!searchMdRes.result.content[0].text.includes("slug: `null`"));

  const listRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 12,
    method: "tools/call",
    params: {
      name: "perqradar_list_deals",
      arguments: { identity: "student", sortBy: "newest", offset: 10, limit: 5 },
    },
  });
  assert.equal(listRes.result.isError, false);
  const listData = JSON.parse(listRes.result.content[0].text);
  assert.equal(listData.hasMore, true);
  assert.equal(listData.nextOffset, 11);

  // Verify deal detail fetches includeRelated=1 and maps relatedDeal properly
  const detailRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 13,
    method: "tools/call",
    params: { name: "perqradar_get_deal_detail", arguments: { slug: "mock-student-pack" } },
  });
  assert.equal(detailRes.result.isError, false);
  const detailData = JSON.parse(detailRes.result.content[0].text);
  assert.equal(detailData.deal.slug, "mock-student-pack");
  assert.equal(detailData.relatedDeal.slug, "mock-related-deal");
  assert.ok(calls.some((c) => c === "/api/v1/deals/mock-student-pack?includeRelated=1"));

  const detailMd = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 14,
    method: "tools/call",
    params: {
      name: "perqradar_get_deal_detail",
      arguments: { slug: "mock-student-pack", responseFormat: "markdown" },
    },
  });
  assert.ok(detailMd.result.content[0].text.includes("## 6-Point Risk Matrix"));
  assert.ok(detailMd.result.content[0].text.includes("## Related Deal"));

  // Verify tools omits internal isMonetized field (AGENTS.md Rule 9)
  const toolsRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 15,
    method: "tools/call",
    params: { name: "perqradar_search_tools", arguments: { q: "postgres", category: "dev_cloud" } },
  });
  assert.equal(toolsRes.result.isError, false);
  const toolsData = JSON.parse(toolsRes.result.content[0].text);
  assert.equal(toolsData.tools[0].name, "Supabase");
  assert.equal("isMonetized" in toolsData.tools[0], false);

  // AI Models
  const modelsRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 16,
    method: "tools/call",
    params: {
      name: "perqradar_search_ai_models",
      arguments: { accessType: "open_weights", vramTier: "gpu_24gb", sort: "recommended" },
    },
  });
  assert.equal(modelsRes.result.isError, false);
  const modelsData = JSON.parse(modelsRes.result.content[0].text);
  assert.equal(modelsData.models[0].weightVariants.length, 1);

  // AI Skills
  const skillsRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 17,
    method: "tools/call",
    params: {
      name: "perqradar_search_ai_skills",
      arguments: { category: "browser_web", sort: "stars_desc", responseFormat: "markdown" },
    },
  });
  assert.equal(skillsRes.result.isError, false);
  assert.ok(skillsRes.result.content[0].text.includes("microsoft/playwright-mcp"));

  // Platform status
  const statusRes = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 18,
    method: "tools/call",
    params: { name: "perqradar_platform_status", arguments: {} },
  });
  assert.equal(statusRes.result.isError, false);
  const statusData = JSON.parse(statusRes.result.content[0].text);
  assert.equal(statusData.health.totalLiveDeals, 2507);
  assert.equal(statusData.catalog.freeToolsCount, 9985);
  assert.equal(statusData.catalog.aiModelsCount, 140);
  assert.equal(statusData.catalog.aiSkillsCount, 320);

  // 6. Resources
  const resList = await handler.handleMessage({ jsonrpc: "2.0", id: 20, method: "resources/list" });
  assert.equal(resList.result.resources.length, RESOURCES.length);
  for (const r of RESOURCES) {
    const read = await handler.handleMessage({
      jsonrpc: "2.0",
      id: 21,
      method: "resources/read",
      params: { uri: r.uri },
    });
    assert.ok(read.result.contents[0].text.length > 10);
  }
  const badResource = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 22,
    method: "resources/read",
    params: { uri: "perqradar://secret" },
  });
  assert.equal(badResource.error.code, -32602);

  // 7. Prompts
  const promptList = await handler.handleMessage({ jsonrpc: "2.0", id: 30, method: "prompts/list" });
  assert.equal(promptList.result.prompts.length, PROMPTS.length);
  const p1 = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 31,
    method: "prompts/get",
    params: { name: "find_local_ai_models", arguments: { vramTier: "gpu_24gb", modality: "coding" } },
  });
  assert.ok(p1.result.messages[0].content.text.includes("gpu_24gb"));
  const pMissingArg = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 32,
    method: "prompts/get",
    params: { name: "find_free_dev_alternatives", arguments: {} },
  });
  assert.equal(pMissingArg.error.code, -32602);

  // 8. Adversarial & invalid input guards
  const badCases = [
    { name: "perqradar_get_deal_detail", arguments: { slug: "../etc/passwd" } },
    { name: "perqradar_search_deals", arguments: { q: "   " } },
    { name: "perqradar_search_ai_models", arguments: { sort: "featured" } }, // regression guard for live 400
    { name: "perqradar_list_deals", arguments: { country: "INVALID_COUNTRY!" } },
    { name: "perqradar_list_deals", arguments: { tier: "Z" } },
    { name: "perqradar_search_tools", arguments: { category: "nonexistent" } },
    { name: "perqradar_get_deal_detail", arguments: { slug: "server-error-slug" } },
    { name: "perqradar_list_deals", arguments: ["not-an-object"] }, // Array arguments guard
    { name: "unknown_tool", arguments: {} },
  ];
  for (const params of badCases) {
    const r = await handler.handleMessage({
      jsonrpc: "2.0",
      id: 40,
      method: "tools/call",
      params,
    });
    assert.equal(r.result.isError, true, `Expected isError=true for ${JSON.stringify(params)}`);
  }

  // 9. JSON-RPC 2.0 notification & client-response compliance guards
  const notifToolsList = await handler.handleMessage({
    jsonrpc: "2.0",
    method: "tools/list",
  });
  assert.equal(notifToolsList, null, "Notification without id must not emit a response");

  const clientResp = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 99,
    result: {},
  });
  assert.equal(clientResp, null, "Client-sent JSON-RPC response must return null (202 Accepted)");

  const badPromptArgs = await handler.handleMessage({
    jsonrpc: "2.0",
    id: 41,
    method: "prompts/get",
    params: { name: "find_local_ai_models", arguments: ["bad"] },
  });
  assert.equal(badPromptArgs.error.code, -32602);
});

test("Registry metadata & package hygiene: server.json schema limits, glama.json, and no internal guides", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf8"));
  const serverJson = JSON.parse(fs.readFileSync(path.join(pkgRoot, "server.json"), "utf8"));
  const glamaJson = JSON.parse(fs.readFileSync(path.join(pkgRoot, "glama.json"), "utf8"));

  assert.equal(serverJson.name, pkg.mcpName);
  assert.equal(serverJson.version, pkg.version);
  assert.ok(serverJson.title.length >= 1 && serverJson.title.length <= 100, "server.json title maxLength is 100");
  assert.ok(
    serverJson.description.length >= 1 && serverJson.description.length <= 100,
    `server.json description must be <= 100 chars (got ${serverJson.description.length})`
  );
  assert.equal(serverJson.packages[0].identifier, pkg.name);
  assert.equal(serverJson.packages[0].version, pkg.version);
  assert.equal(serverJson.packages[0].runtimeHint, "npx");
  assert.ok(Array.isArray(glamaJson.maintainers) && glamaJson.maintainers.includes("qqgets"));
  assert.equal(
    fs.existsSync(path.join(pkgRoot, "PUBLISH_GUIDE.md")),
    false,
    "Internal PUBLISH_GUIDE.md must not sit inside the public mcp-server/ directory"
  );
});

test("Stdio piped EOF drains in-flight async requests before exiting", async () => {
  const proc = spawn(process.execPath, [serverPath], {
    stdio: ["pipe", "pipe", "pipe"],
  });
  let stdout = "";
  proc.stdout.on("data", (chunk) => {
    stdout += String(chunk);
  });
  proc.stdin.end(
    JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }) +
      "\n" +
      JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) +
      "\n"
  );
  const exitCode = await new Promise((resolve) => proc.on("exit", resolve));
  assert.equal(exitCode, 0);
  const lines = stdout
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
  assert.equal(lines.length, 2, "Both responses must flush before stdio process exits on EOF");
  assert.equal(lines[0].id, 1);
  assert.equal(lines[1].id, 2);
});

test("Local Streamable HTTP transport (--http): metadata, SSE 405, JSON-RPC, 202, DNS-rebinding & IPv6 ::1", async () => {
  const port = 34190 + Math.floor(Math.random() * 500);
  const proc = spawn(process.execPath, [serverPath, "--http", `--port=${port}`], {
    stdio: ["ignore", "pipe", "pipe"],
  });

  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("HTTP server startup timeout")), 5000);
      proc.stderr.on("data", (chunk) => {
        if (String(chunk).includes("Streamable HTTP listening")) {
          clearTimeout(timer);
          resolve();
        }
      });
      proc.on("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`HTTP server exited early with ${code}`));
      });
    });

    const endpoint = `http://127.0.0.1:${port}/mcp`;

    // GET metadata (JSON discovery)
    const getRes = await fetch(endpoint, { headers: { Accept: "application/json" } });
    assert.equal(getRes.status, 200);
    const meta = await getRes.json();
    assert.equal(meta.name, "perqradar-mcp");
    assert.equal(meta.transport, "streamable-http");

    // GET with Accept: text/event-stream -> 405 Method Not Allowed per MCP Streamable HTTP spec
    const sseRes = await fetch(endpoint, { headers: { Accept: "text/event-stream" } });
    assert.equal(sseRes.status, 405);
    assert.ok((sseRes.headers.get("allow") || "").includes("POST"));

    // POST initialize
    const initRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: { protocolVersion: "2025-06-18" },
      }),
    });
    assert.equal(initRes.status, 200);
    const initJson = await initRes.json();
    assert.equal(initJson.result.serverInfo.name, "perqradar-mcp");

    // POST notification -> 202 Accepted
    const notifRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    });
    assert.equal(notifRes.status, 202);

    // POST client-sent JSON-RPC response -> 202 Accepted
    const respRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 7, result: {} }),
    });
    assert.equal(respRes.status, 202);

    // DNS rebinding guard: evil Origin -> 403
    const evilRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://evil.example.com" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping" }),
    });
    assert.equal(evilRes.status, 403);
  } finally {
    proc.kill();
  }

  // IPv6 loopback (--host=::1) stability + Origin guard
  const v6Port = 34700 + Math.floor(Math.random() * 400);
  const v6Proc = spawn(process.execPath, [serverPath, "--http", "--host=::1", `--port=${v6Port}`], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("IPv6 HTTP server startup timeout")), 5000);
      v6Proc.stderr.on("data", (chunk) => {
        if (String(chunk).includes("Streamable HTTP listening")) {
          clearTimeout(timer);
          resolve();
        }
      });
      v6Proc.on("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`IPv6 HTTP server exited early with ${code}`));
      });
    });

    const v6Endpoint = `http://[::1]:${v6Port}/mcp`;
    const okRes = await fetch(v6Endpoint);
    assert.equal(okRes.status, 200);
    const blockedRes = await fetch(v6Endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://evil.example.com" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
    });
    assert.equal(blockedRes.status, 403);
  } finally {
    v6Proc.kill();
  }
});

class McpStdioClient {
  constructor() {
    this.proc = spawn(process.execPath, [serverPath], {
      stdio: ["pipe", "pipe", "pipe"],
    });
    this.nextId = 1;
    this.pending = new Map();
    this.rl = readline.createInterface({ input: this.proc.stdout });
    this.rl.on("line", (line) => {
      if (!line.trim()) return;
      const msg = JSON.parse(line);
      if (msg.id !== undefined && this.pending.has(msg.id)) {
        const { resolve } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        resolve(msg);
      }
    });
  }

  request(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timeout waiting for ${method}`));
      }, 20000);
      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
      });
      this.proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    });
  }

  notify(method, params = {}) {
    this.proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, params }) + "\n");
  }

  close() {
    this.rl.close();
    this.proc.kill();
  }
}

test(
  "Live production stdio end-to-end suite against https://perqradar.com",
  { skip: SKIP_LIVE },
  async () => {
    const client = new McpStdioClient();
    try {
      const init = await client.request("initialize", {
        protocolVersion: "2025-06-18",
        capabilities: {},
        clientInfo: { name: "mcp-live-test", version: "1.0.0" },
      });
      assert.equal(init.result.serverInfo.name, "perqradar-mcp");
      client.notify("notifications/initialized");

      const toolsList = await client.request("tools/list");
      assert.equal(toolsList.result.tools.length, 7);

      const statusRes = await client.request("tools/call", {
        name: "perqradar_platform_status",
        arguments: {},
      });
      assert.equal(statusRes.result.isError, false);
      const statusJson = JSON.parse(statusRes.result.content[0].text);
      assert.equal(statusJson.health.status, "ok");
      assert.ok(statusJson.health.totalLiveDeals > 1000);
      assert.ok(statusJson.catalog.freeToolsCount > 5000);

      const listRes = await client.request("tools/call", {
        name: "perqradar_list_deals",
        arguments: { tier: "S", limit: 3 },
      });
      assert.equal(listRes.result.isError, false);
      const listJson = JSON.parse(listRes.result.content[0].text);
      assert.ok(listJson.items.length > 0);
      const firstSlug = listJson.items[0].slug;

      const detailRes = await client.request("tools/call", {
        name: "perqradar_get_deal_detail",
        arguments: { slug: firstSlug },
      });
      assert.equal(detailRes.result.isError, false);
      const detailJson = JSON.parse(detailRes.result.content[0].text);
      assert.equal(detailJson.deal.slug, firstSlug);
      assert.ok(detailJson.deal.perqradarUrl.startsWith("https://perqradar.com/deals/"));

      const searchRes = await client.request("tools/call", {
        name: "perqradar_search_deals",
        arguments: { q: "cloud", limit: 3 },
      });
      assert.equal(searchRes.result.isError, false);
      const searchJson = JSON.parse(searchRes.result.content[0].text);
      assert.ok(searchJson.radarMatches.length > 0, "Expected non-empty radarMatches for 'cloud'");
      assert.ok(searchJson.radarMatches[0].title && !searchJson.radarMatches[0].perqradarUrl.includes("undefined"));

      const toolsRes = await client.request("tools/call", {
        name: "perqradar_search_tools",
        arguments: { q: "database", category: "dev_cloud", limit: 3 },
      });
      assert.equal(toolsRes.result.isError, false);
      const toolsJson = JSON.parse(toolsRes.result.content[0].text);
      assert.ok(toolsJson.totalDirectoryCount > 5000);
      assert.ok(toolsJson.tools.length > 0);
      assert.equal("isMonetized" in toolsJson.tools[0], false);

      const modelsRes = await client.request("tools/call", {
        name: "perqradar_search_ai_models",
        arguments: { vramTier: "gpu_24gb", sort: "recommended", limit: 3 },
      });
      assert.equal(modelsRes.result.isError, false);
      const modelsJson = JSON.parse(modelsRes.result.content[0].text);
      assert.ok(modelsJson.models.length > 0);

      const skillsRes = await client.request("tools/call", {
        name: "perqradar_search_ai_skills",
        arguments: { category: "coding_dev", sort: "stars_desc", limit: 3 },
      });
      assert.equal(skillsRes.result.isError, false);
      const skillsJson = JSON.parse(skillsRes.result.content[0].text);
      assert.ok(skillsJson.skills.length > 0);
      assert.ok(skillsJson.skills[0].repoUrl.startsWith("https://github.com/"));

      const llmsRes = await client.request("resources/read", { uri: "perqradar://llms.txt" });
      assert.ok(llmsRes.result.contents[0].text.includes("# PerqRadar"));

      const catalogRes = await client.request("resources/read", {
        uri: "perqradar://catalog-summary",
      });
      assert.ok(JSON.parse(catalogRes.result.contents[0].text).health.status === "ok");
    } finally {
      client.close();
    }
  }
);
