#!/usr/bin/env node
import http from "node:http";
import readline from "node:readline";
import { createMcpHandler, SERVER_INFO, SUPPORTED_PROTOCOL_VERSIONS } from "./server.mjs";

const MAX_HTTP_BODY_BYTES = 64 * 1024;

function parseArgs(argv) {
  const opts = {
    mode: "stdio",
    port: Number.parseInt(process.env.PORT || "3333", 10) || 3333,
    host: process.env.HOST || "127.0.0.1",
    help: false,
    version: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--http") {
      opts.mode = "http";
    } else if (arg === "--stdio") {
      opts.mode = "stdio";
    } else if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--version" || arg === "-v") {
      opts.version = true;
    } else if (arg.startsWith("--port=")) {
      const p = Number.parseInt(arg.slice("--port=".length), 10);
      if (!Number.isNaN(p) && p > 0 && p < 65536) opts.port = p;
    } else if (arg === "--port" && argv[i + 1]) {
      const p = Number.parseInt(argv[i + 1], 10);
      if (!Number.isNaN(p) && p > 0 && p < 65536) opts.port = p;
      i += 1;
    } else if (arg.startsWith("--host=")) {
      opts.host = arg.slice("--host=".length);
    } else if (arg === "--host" && argv[i + 1]) {
      opts.host = argv[i + 1];
      i += 1;
    }
  }
  return opts;
}

function isLoopbackHost(host) {
  const h = String(host || "").trim().toLowerCase();
  return h === "127.0.0.1" || h === "localhost" || h === "::1" || h === "[::1]";
}

function formatHostForUrl(host) {
  const h = String(host || "127.0.0.1").trim();
  if (h.includes(":") && !h.startsWith("[")) {
    return `[${h}]`;
  }
  return h;
}

function isAllowedLocalOrigin(origin) {
  if (!origin) return true;
  try {
    const u = new URL(origin);
    return u.hostname === "localhost" || u.hostname === "127.0.0.1" || u.hostname === "[::1]";
  } catch {
    return false;
  }
}

function prefersEventStream(acceptHeader) {
  const accept = String(acceptHeader || "").toLowerCase();
  return accept.includes("text/event-stream") && !accept.includes("application/json");
}

function startStdio(handler) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  let inFlight = 0;
  let stdinClosed = false;

  const maybeExit = () => {
    if (stdinClosed && inFlight === 0) {
      if (process.stdout.writableNeedDrain) {
        process.stdout.once("drain", () => process.exit(0));
      } else {
        process.exit(0);
      }
    }
  };

  const write = (obj) => {
    process.stdout.write(JSON.stringify(obj) + "\n");
  };

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      write({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
      return;
    }
    inFlight += 1;
    Promise.resolve()
      .then(() => handler.handleMessage(parsed))
      .then((response) => {
        if (response !== null && response !== undefined) {
          write(response);
        }
      })
      .catch((err) => {
        process.stderr.write(`[perqradar-mcp] Unexpected error: ${err?.message || err}\n`);
      })
      .finally(() => {
        inFlight -= 1;
        maybeExit();
      });
  });

  rl.on("close", () => {
    stdinClosed = true;
    maybeExit();
  });
}

function startHttp(handler, host, port) {
  const urlHost = formatHostForUrl(host);
  const loopback = isLoopbackHost(host);

  const server = http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    const corsHeaders = {
      "Access-Control-Allow-Origin": loopback ? origin || "*" : "*",
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
    };

    try {
      if (loopback && !isAllowedLocalOrigin(origin)) {
        res.writeHead(403, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Forbidden origin (DNS rebinding protection)" }));
        return;
      }

      let url;
      try {
        url = new URL(req.url || "/", `http://${urlHost}:${port}`);
      } catch {
        res.writeHead(400, { ...corsHeaders, "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Malformed request URL" }));
        return;
      }

      if (url.pathname !== "/mcp" && url.pathname !== "/") {
        res.writeHead(404, { ...corsHeaders, "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not found. Use POST /mcp for MCP JSON-RPC 2.0." }));
        return;
      }

      if (req.method === "OPTIONS" || req.method === "DELETE") {
        res.writeHead(204, corsHeaders);
        res.end();
        return;
      }

      if (req.method === "GET") {
        // Per MCP Streamable HTTP spec, stateless servers without SSE streams MUST return 405
        // when a client probes GET with Accept: text/event-stream.
        if (prefersEventStream(req.headers.accept)) {
          res.writeHead(405, {
            ...corsHeaders,
            Allow: "POST, OPTIONS",
            "Content-Type": "application/json; charset=utf-8",
          });
          res.end(
            JSON.stringify({
              error: "Method Not Allowed: this stateless MCP endpoint does not provide server-initiated SSE streams.",
            })
          );
          return;
        }

        res.writeHead(200, { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" });
        res.end(
          JSON.stringify({
            name: SERVER_INFO.name,
            title: SERVER_INFO.title,
            version: SERVER_INFO.version,
            transport: "streamable-http",
            stateless: true,
            supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS,
            endpoint: "/mcp",
          })
        );
        return;
      }

      if (req.method !== "POST") {
        res.writeHead(405, {
          ...corsHeaders,
          Allow: "GET, POST, DELETE, OPTIONS",
          "Content-Type": "application/json",
        });
        res.end(JSON.stringify({ error: "Method not allowed" }));
        return;
      }

      const chunks = [];
      let totalBytes = 0;
      for await (const chunk of req) {
        totalBytes += chunk.length;
        if (totalBytes > MAX_HTTP_BODY_BYTES) {
          res.writeHead(413, { ...corsHeaders, "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Request body too large (max 64KB)" }));
          req.destroy();
          return;
        }
        chunks.push(chunk);
      }

      let parsed;
      try {
        parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      } catch {
        res.writeHead(400, { ...corsHeaders, "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            jsonrpc: "2.0",
            id: null,
            error: { code: -32700, message: "Parse error" },
          })
        );
        return;
      }

      const response = await handler.handleMessage(parsed);
      if (response === null) {
        res.writeHead(202, corsHeaders);
        res.end();
        return;
      }

      res.writeHead(200, { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(response));
    } catch (err) {
      process.stderr.write(`[perqradar-mcp] HTTP handler error: ${err?.message || err}\n`);
      if (!res.headersSent) {
        res.writeHead(500, { ...corsHeaders, "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            jsonrpc: "2.0",
            id: null,
            error: { code: -32603, message: "Internal server error" },
          })
        );
      } else if (!res.writableEnded) {
        res.end();
      }
    }
  });

  server.listen(port, host, () => {
    process.stderr.write(
      `[perqradar-mcp] Streamable HTTP listening at http://${urlHost}:${port}/mcp\n`
    );
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

const opts = parseArgs(process.argv.slice(2));

if (opts.version) {
  process.stdout.write(`${SERVER_INFO.name} ${SERVER_INFO.version}\n`);
  process.exit(0);
}

if (opts.help) {
  process.stdout.write(
    [
      `${SERVER_INFO.name} v${SERVER_INFO.version} — ${SERVER_INFO.title}`,
      "",
      "Usage:",
      "  perqradar-mcp                   Run in stdio mode (default for Claude Desktop / Cursor / Claude Code)",
      "  perqradar-mcp --http [--port=3333]  Run local Streamable HTTP server on 127.0.0.1",
      "",
      "Environment:",
      "  PERQRADAR_BASE_URL              Override API base URL (default: https://perqradar.com)",
      "",
    ].join("\n")
  );
  process.exit(0);
}

const handler = createMcpHandler();
if (opts.mode === "http") {
  startHttp(handler, opts.host, opts.port);
} else {
  startStdio(handler);
}
