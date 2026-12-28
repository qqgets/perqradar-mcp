export const SERVER_INFO = {
  name: "perqradar-mcp",
  title: "PerqRadar — Verified AI/Cloud Credits, Free Tools & Open AI Models",
  version: "1.0.0",
};

export const SUPPORTED_PROTOCOL_VERSIONS = [
  "2025-11-25",
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
];

export const DEFAULT_PROTOCOL_VERSION = "2025-06-18";
export const FETCH_TIMEOUT_MS = 15000;

export const DISCLOSURE_NOTE =
  "Source: https://perqradar.com — 6-lock official-source verified digital perks, zero browser extensions, zero cashback pools, zero refurbished goods. Some outbound vendor links on PerqRadar are affiliate links.";

export const SERVER_INSTRUCTIONS = [
  "PerqRadar is a read-only official-source directory of verified AI/cloud credits, developer perks, 9,980+ free tools, open-source AI models by GPU VRAM & commercial license, and curated GitHub AI agent skills.",
  "Always include the returned https://perqradar.com URL so users can inspect the full 6-point risk matrix, official source snapshot, and claim instructions.",
  "Never invent promo codes; only present codes explicitly returned in the 'codes' field.",
].join(" ");

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
};

const VALID_CHANNELS = new Set([
  "all",
  "ai_compute",
  "cloud_dev",
  "software_assets",
  "games_playtest",
  "subs_cards_travel",
  "identity_edu",
  "online_shopping",
]);

const VALID_TIERS = new Set(["all", "S", "A", "B", "C"]);

const VALID_FILTERS = new Set([
  "all",
  "no_card",
  "free_forever",
  "has_code",
  "auto_renew_safe",
  "ending_soon",
]);

const VALID_IDENTITIES = new Set([
  "all",
  "developer",
  "student",
  "gamer",
  "creator",
  "startup_founder",
  "cardholder",
  "traveler",
  "military",
  "healthcare",
  "gov_ngo",
  "senior",
]);

const VALID_DEAL_SORTS = new Set(["score", "newest"]);

const VALID_TOOL_CATEGORIES = new Set([
  "all",
  "ai_tools",
  "dev_cloud",
  "assets_3d",
  "desktop_oss",
  "design_media",
  "writing_marketing",
  "automation_data",
  "utilities_other",
]);

const VALID_TOOL_SORTS = new Set(["featured", "az", "newest"]);

const VALID_MODALITIES = new Set([
  "all",
  "llm",
  "coding",
  "multimodal",
  "image",
  "video",
  "audio",
  "embedding",
]);

const VALID_ACCESS_TYPES = new Set(["all", "open_weights", "api_hosted"]);

const VALID_VRAM_TIERS = new Set([
  "all",
  "cpu_4gb",
  "gpu_8gb",
  "gpu_12_16gb",
  "gpu_24gb",
  "gpu_48gb",
  "multi_gpu",
  "cloud_api",
]);

const VALID_LICENSES = new Set([
  "all",
  "permissive",
  "community_commercial",
  "non_commercial",
]);

const VALID_COMMERCIAL = new Set([
  "all",
  "commercial_ok",
  "conditional",
  "non_commercial",
]);

const VALID_RUNTIMES = new Set([
  "all",
  "ollama",
  "lmstudio",
  "vllm",
  "comfyui",
  "diffusers",
  "transformers",
]);

const VALID_MODEL_SORTS = new Set([
  "newest",
  "recommended",
  "params_desc",
  "params_asc",
  "weight_asc",
  "vram_asc",
]);

const VALID_SKILL_CATEGORIES = new Set([
  "all",
  "coding_dev",
  "agent_orchestration",
  "image_gen",
  "video_gen",
  "audio_voice",
  "deployment_infra",
  "rag_knowledge",
  "browser_web",
  "ui_frontend",
  "vertical_domain",
]);

const VALID_SKILL_SORTS = new Set(["stars_desc", "updated_desc"]);

const VALID_RESPONSE_FORMATS = new Set(["json", "markdown"]);

export const TOOLS = [
  {
    name: "perqradar_search_deals",
    title: "Search Verified Deals & Promo Codes",
    description:
      "Search PerqRadar's live verified deals, verbatim official promo codes, AI/cloud credits, software giveaways, and game playtests.",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          description: "Search keywords (e.g., 'cloud gpu', 'elevenlabs', 'steam', 'student').",
        },
        page: {
          type: "integer",
          minimum: 1,
          maximum: 50,
          default: 1,
          description: "1-based page number for radarMatches pagination.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 25,
          default: 8,
          description: "Max items returned per section (1-25).",
        },
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
          description: "Output format: 'json' (default) or human-readable 'markdown'.",
        },
      },
      required: ["q"],
      additionalProperties: false,
    },
  },
  {
    name: "perqradar_list_deals",
    title: "Browse Filtered Verified Deals",
    description:
      "Browse PerqRadar's verified deals with structured filters for channel, tier (S/A/B/C), risk quick-filters (no_card, free_forever, has_code, auto_renew_safe, ending_soon), identity eligibility (student, developer, startup_founder, etc.), country, and pagination.",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        channel: {
          type: "string",
          enum: Array.from(VALID_CHANNELS),
          default: "all",
          description: "PerqRadar channel group filter.",
        },
        tier: {
          type: "string",
          enum: Array.from(VALID_TIERS),
          default: "all",
          description: "Deal quality tier ('S' = spotlight, 'A' = curated, 'B'/'C' = standard).",
        },
        filter: {
          type: "string",
          enum: Array.from(VALID_FILTERS),
          default: "all",
          description: "Risk quick-filter (e.g., 'no_card', 'free_forever', 'has_code').",
        },
        identity: {
          type: "string",
          enum: Array.from(VALID_IDENTITIES),
          default: "all",
          description: "Target eligibility group (e.g., 'student', 'developer', 'startup_founder').",
        },
        country: {
          type: "string",
          default: "US",
          description: "2-letter ISO country code (e.g., 'US', 'CA', 'GB').",
        },
        sortBy: {
          type: "string",
          enum: Array.from(VALID_DEAL_SORTS),
          default: "score",
          description: "Sort by PerqRadar quality score ('score') or newest verified ('newest').",
        },
        offset: {
          type: "integer",
          minimum: 0,
          maximum: 5000,
          default: 0,
          description: "Zero-based pagination offset.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 30,
          default: 10,
          description: "Max grouped deals to return (1-30).",
        },
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "perqradar_get_deal_detail",
    title: "Get Deal Verification & 6-Point Risk Matrix",
    description:
      "Fetch full official verification details, 6-point risk matrix, claim steps, trial cancel link, verbatim official source snapshot quote, and a related deal for a specific PerqRadar deal slug.",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Exact PerqRadar deal slug (obtain from perqradar_search_deals or perqradar_list_deals).",
        },
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "perqradar_search_tools",
    title: "Search 9,980+ Free Developer & AI Tools",
    description:
      "Search PerqRadar's evergreen directory of 9,980+ free developer, cloud, AI, Linux open-source desktop, and CC0 3D/creative tools.",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          default: "",
          description: "Optional keyword (e.g., 'database', 'vector', 'blender', 'video').",
        },
        category: {
          type: "string",
          enum: Array.from(VALID_TOOL_CATEGORIES),
          default: "all",
          description: "Tool directory category slug.",
        },
        sort: {
          type: "string",
          enum: Array.from(VALID_TOOL_SORTS),
          default: "featured",
          description: "Sort order ('featured', 'az', or 'newest').",
        },
        page: {
          type: "integer",
          minimum: 1,
          maximum: 500,
          default: 1,
          description: "1-based page number.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 30,
          default: 10,
          description: "Max tools per page (1-30).",
        },
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "perqradar_search_ai_models",
    title: "Search Open-Source & Frontier AI Models by VRAM",
    description:
      "Search PerqRadar's newest-first open-source & frontier AI models directory by GPU VRAM tier, modality, access type (open_weights vs api_hosted), license, commercial status, and runtime (Ollama/vLLM/ComfyUI).",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          default: "",
          description: "Model or organization keyword (e.g., 'qwen', 'deepseek', 'flux', 'hunyuan').",
        },
        modality: {
          type: "string",
          enum: Array.from(VALID_MODALITIES),
          default: "all",
        },
        accessType: {
          type: "string",
          enum: Array.from(VALID_ACCESS_TYPES),
          default: "all",
          description: "Filter by local downloadable weights ('open_weights') or hosted API ('api_hosted').",
        },
        vramTier: {
          type: "string",
          enum: Array.from(VALID_VRAM_TIERS),
          default: "all",
          description: "GPU VRAM requirement tier (e.g., 'gpu_8gb', 'gpu_24gb', 'cloud_api').",
        },
        license: {
          type: "string",
          enum: Array.from(VALID_LICENSES),
          default: "all",
        },
        commercialStatus: {
          type: "string",
          enum: Array.from(VALID_COMMERCIAL),
          default: "all",
        },
        runtime: {
          type: "string",
          enum: Array.from(VALID_RUNTIMES),
          default: "all",
        },
        sort: {
          type: "string",
          enum: Array.from(VALID_MODEL_SORTS),
          default: "newest",
        },
        page: {
          type: "integer",
          minimum: 1,
          maximum: 100,
          default: 1,
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 30,
          default: 10,
        },
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "perqradar_search_ai_skills",
    title: "Search GitHub AI Agent Skills & MCP Tools",
    description:
      "Search PerqRadar's curated GitHub AI Skills, coding agents, MCP servers, ComfyUI workflows, RAG frameworks, and local inference engines by category, modality, and commercial license.",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          default: "",
          description: "Optional search keyword (e.g., 'mcp', 'comfyui', 'rag', 'coding').",
        },
        category: {
          type: "string",
          enum: Array.from(VALID_SKILL_CATEGORIES),
          default: "all",
        },
        modality: {
          type: "string",
          enum: Array.from(VALID_MODALITIES),
          default: "all",
        },
        commercialStatus: {
          type: "string",
          enum: Array.from(VALID_COMMERCIAL),
          default: "all",
        },
        sort: {
          type: "string",
          enum: Array.from(VALID_SKILL_SORTS),
          default: "stars_desc",
        },
        page: {
          type: "integer",
          minimum: 1,
          maximum: 100,
          default: 1,
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 30,
          default: 10,
        },
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "perqradar_platform_status",
    title: "Get PerqRadar Platform Health & Live Counts",
    description:
      "Get PerqRadar live health metrics, total verified deals, free tools directory size, open-source AI models count, and machine-readable endpoints.",
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        responseFormat: {
          type: "string",
          enum: ["json", "markdown"],
          default: "json",
        },
      },
      additionalProperties: false,
    },
  },
];

export const RESOURCES = [
  {
    uri: "perqradar://llms.txt",
    name: "PerqRadar Live Platform Directory (llms.txt)",
    description:
      "Machine-readable summary of live verified deals, free tools directory, open AI models, and 6-lock compliance guarantees.",
    mimeType: "text/plain",
  },
  {
    uri: "perqradar://health",
    name: "PerqRadar Live Health JSON",
    description: "Real-time API health and live verified deals count.",
    mimeType: "application/json",
  },
  {
    uri: "perqradar://catalog-summary",
    name: "PerqRadar Catalog Summary JSON",
    description: "Combined live snapshot of verified deals, free developer tools, open AI models, and GitHub AI skills counts.",
    mimeType: "application/json",
  },
];

export const PROMPTS = [
  {
    name: "find_local_ai_models",
    description:
      "Recommend the newest commercially safe open-weights AI models that fit a user's GPU VRAM, complete with Ollama/vLLM commands and PerqRadar links.",
    arguments: [
      {
        name: "vramTier",
        description: "GPU VRAM tier (cpu_4gb, gpu_8gb, gpu_12_16gb, gpu_24gb, gpu_48gb, multi_gpu). Default: gpu_24gb.",
        required: false,
      },
      {
        name: "modality",
        description: "Task modality (llm, coding, multimodal, image, video, audio, embedding). Default: coding.",
        required: false,
      },
      {
        name: "commercialOnly",
        description: "Whether to restrict to free commercial licenses ('true' or 'false'). Default: true.",
        required: false,
      },
    ],
  },
  {
    name: "find_startup_and_student_credits",
    description:
      "Build a verified free cloud/AI credits checklist for a student, developer, or startup founder, highlighting credit-card and auto-renew risks.",
    arguments: [
      {
        name: "identity",
        description: "User identity (student, developer, startup_founder, creator). Default: developer.",
        required: false,
      },
      {
        name: "noCardOnly",
        description: "Restrict to offers requiring no credit card ('true' or 'false'). Default: false.",
        required: false,
      },
    ],
  },
  {
    name: "find_free_dev_alternatives",
    description:
      "Find free/open-source developer tools and top GitHub AI agent skills for a concrete engineering use case.",
    arguments: [
      {
        name: "useCase",
        description: "What the user wants to build or replace (e.g., 'vector database', 'local coding agent', '3D PBR textures').",
        required: true,
      },
    ],
  },
];

function validateEnum(value, allowedSet, fieldName, fallback) {
  const v = value === undefined || value === null || value === "" ? fallback : String(value);
  if (!allowedSet.has(v)) {
    throw new Error(
      `Invalid parameter '${fieldName}': '${v}'. Allowed values: ${Array.from(allowedSet).join(", ")}.`
    );
  }
  return v;
}

function clampInt(val, min, max, fallback) {
  if (val === undefined || val === null || val === "") return fallback;
  const n = Number.parseInt(String(val), 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeInline(text, maxLen = 220) {
  if (text === undefined || text === null) return "";
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

function escapeMdLinkLabel(text, maxLen = 140) {
  return sanitizeInline(text, maxLen).replace(/[[\]]/g, "\\$&");
}

function compactDeal(d, baseUrl) {
  if (!d) return null;
  const deal = d.lead || d;
  if (!deal || !deal.slug) return null;
  return {
    slug: deal.slug,
    merchant: deal.merchantName,
    title: deal.titleEn,
    value: deal.valueAnchorText,
    tier: deal.tier,
    channel: deal.channelGroup,
    codes: Array.isArray(deal.codes)
      ? deal.codes.map((c) => (typeof c === "string" ? c : c.codeText)).filter(Boolean)
      : [],
    verifiedAt: deal.verifiedAt,
    expiresAt: deal.expiresAt || null,
    perqradarUrl: `${baseUrl}/deals/${deal.slug}`,
    riskFlags: deal.riskMatrix
      ? Object.fromEntries(
          Object.entries(deal.riskMatrix).map(([k, v]) => [k, v?.status || v])
        )
      : undefined,
  };
}

function compactRadarItem(item, baseUrl) {
  if (!item || typeof item !== "object") return null;
  if (item.slug || item.lead?.slug) return compactDeal(item, baseUrl);
  const title = item.titleEn || item.title || item.sourceName;
  if (!title) return null;
  const merchant = item.sourceName || item.vendorDomain || "PerqRadar Radar";
  return {
    slug: null,
    merchant,
    title,
    value: item.priceTagEn || "Verified Offer",
    tier: item.tier || "B",
    channel: item.channelGroup || "cloud_dev",
    codes: item.extractedCode ? [item.extractedCode] : [],
    verifiedAt: item.verifiedAt || null,
    expiresAt: null,
    sourceUrl: item.sourceUrl || null,
    perqradarUrl: `${baseUrl}/?q=${encodeURIComponent(title.slice(0, 80))}`,
    riskFlags: item.riskMatrix
      ? Object.fromEntries(
          Object.entries(item.riskMatrix).map(([k, v]) => [k, v?.status || v])
        )
      : undefined,
  };
}

function formatDealsMarkdown(title, deals, extraLines = []) {
  const lines = [`# ${sanitizeInline(title, 160)}`, ...extraLines, ""];
  if (!deals.length) {
    lines.push("_No matching verified deals found._");
  } else {
    for (const d of deals) {
      const codeText = d.codes?.length ? ` | Code: \`${d.codes.join("`, `")}\`` : "";
      const slugText = d.slug ? ` — slug: \`${d.slug}\`` : "";
      const label = escapeMdLinkLabel(`${d.merchant} — ${d.title}`, 160);
      lines.push(
        `- **[${label}](${d.perqradarUrl})** (Tier ${d.tier} | ${sanitizeInline(d.value, 80)}${codeText})${slugText}`
      );
    }
  }
  lines.push("", `_${DISCLOSURE_NOTE}_`);
  return lines.join("\n");
}

function formatResultAsMarkdown(toolName, data) {
  switch (toolName) {
    case "perqradar_search_deals": {
      const all = [
        ...data.liveCodes,
        ...data.playtestsAndTrials,
        ...data.radarMatches,
      ];
      return formatDealsMarkdown(`PerqRadar Deal Search: "${data.query}"`, all, [
        `Live codes: ${data.liveCodes.length} | Trials/Playtests: ${data.playtestsAndTrials.length} | Radar matches: ${data.totalRadarMatches} (page ${data.page})`,
      ]);
    }
    case "perqradar_list_deals":
      return formatDealsMarkdown("PerqRadar Verified Deals", data.items, [
        `Showing ${data.items.length} of ${data.totalGroups} grouped deals (${data.totalDeals} total) | offset=${data.offset}, hasMore=${data.hasMore}`,
      ]);
    case "perqradar_get_deal_detail": {
      const d = data.deal;
      const lines = [
        `# ${d.merchant} — ${d.titleEn}`,
        `- **Value**: ${d.valueAnchorText} (Tier ${d.tier}, Status: ${d.status})`,
        `- **PerqRadar Page**: ${d.perqradarUrl}`,
        `- **Verified At**: ${d.verifiedAt}${d.expiresAt ? ` | **Expires**: ${d.expiresAt}` : ""}`,
      ];
      if (d.codes?.length) {
        const codes = d.codes.map((c) => (typeof c === "string" ? c : c.codeText)).filter(Boolean);
        if (codes.length) lines.push(`- **Official Promo Codes**: \`${codes.join("`, `")}\``);
      }
      if (d.stepsHint) lines.push(`- **How to Claim**: ${sanitizeInline(d.stepsHint, 320)}`);
      if (d.cancelUrl) lines.push(`- **Cancel URL**: ${d.cancelUrl}`);
      if (d.sourceQuote) lines.push(`- **Official Source Quote**: "${sanitizeInline(d.sourceQuote, 360)}"`);
      if (d.riskMatrix && Object.keys(d.riskMatrix).length) {
        lines.push("", "## 6-Point Risk Matrix");
        for (const [k, v] of Object.entries(d.riskMatrix)) {
          const status = typeof v === "object" && v ? v.status : v;
          const note = typeof v === "object" && v ? sanitizeInline(v.noteEn || v.labelEn || "", 200) : "";
          lines.push(`- **${k}**: ${status}${note ? ` — ${note}` : ""}`);
        }
      }
      if (data.relatedDeal) {
        const relLabel = escapeMdLinkLabel(
          `${data.relatedDeal.merchant} — ${data.relatedDeal.title}`,
          140
        );
        lines.push(
          "",
          `## Related Deal`,
          `- [${relLabel}](${data.relatedDeal.perqradarUrl}) (${sanitizeInline(data.relatedDeal.value, 80)})`
        );
      }
      lines.push("", `_${data.disclosure}_`);
      return lines.join("\n");
    }
    case "perqradar_search_tools": {
      const lines = [
        `# PerqRadar Free Tools Directory`,
        `Matching: ${data.totalMatching} / ${data.totalDirectoryCount} total tools (page ${data.page}/${data.totalPages}) | Browse: ${data.directoryUrl}`,
        "",
      ];
      if (!data.tools.length) {
        lines.push("_No matching tools found._");
      } else {
        for (const t of data.tools) {
          const label = escapeMdLinkLabel(t.name, 120);
          const perqLink = t.perqradarUrl ? ` | [PerqRadar](${t.perqradarUrl})` : "";
          lines.push(
            `- **[${label}](${t.sourceUrl})** (${t.category} / ${sanitizeInline(t.badge, 60)}) — ${sanitizeInline(t.summary, 200)}${perqLink}`
          );
        }
      }
      lines.push("", `_${data.disclosure}_`);
      return lines.join("\n");
    }
    case "perqradar_search_ai_models": {
      const lines = [
        `# PerqRadar Open-Source & Frontier AI Models`,
        `Matching: ${data.totalMatching} models (page ${data.page}/${data.totalPages}) | Hub: ${data.hubUrl}`,
        "",
      ];
      if (!data.models.length) {
        lines.push("_No matching AI models found._");
      } else {
        for (const m of data.models) {
          const run = m.quickRunCommand ? ` | Run: \`${sanitizeInline(m.quickRunCommand, 120)}\`` : "";
          const dlUrl =
            m.downloads?.huggingFace ||
            m.downloads?.ollama ||
            m.downloads?.github ||
            m.downloads?.official ||
            m.perqradarUrl ||
            data.hubUrl;
          const label = escapeMdLinkLabel(m.name, 120);
          lines.push(
            `- **[${label}](${dlUrl})** (${sanitizeInline(m.org, 60)}, ${m.releasedAt}) — ${m.modality} | ${m.vramTier} (${m.minVramGb}GB) | ${sanitizeInline(m.license, 40)} (${m.commercialStatus})${run}`
          );
        }
      }
      lines.push("", `_${data.disclosure}_`);
      return lines.join("\n");
    }
    case "perqradar_search_ai_skills": {
      const lines = [
        `# PerqRadar GitHub AI Skills & Agent Tools`,
        `Matching: ${data.totalMatching} / ${data.catalogTotal} curated repos (page ${data.page}/${data.totalPages}) | Hub: ${data.hubUrl}`,
        "",
      ];
      if (!data.skills.length) {
        lines.push("_No matching AI skills found._");
      } else {
        for (const s of data.skills) {
          const label = escapeMdLinkLabel(`${s.owner}/${s.name}`, 120);
          lines.push(
            `- **[${label}](${s.repoUrl})** (★ ${s.stars}, ${sanitizeInline(s.license, 40)}, ${s.category}) — ${sanitizeInline(s.description, 200)}`
          );
        }
      }
      lines.push("", `_${data.disclosure}_`);
      return lines.join("\n");
    }
    case "perqradar_platform_status": {
      const h = data.health || {};
      const c = data.catalog || {};
      return [
        `# PerqRadar Platform Status`,
        `- **Status**: ${h.status || "unknown"}`,
        `- **Live Verified Deals**: ${h.totalLiveDeals ?? "n/a"}`,
        `- **Free Developer Tools**: ${c.freeToolsCount ?? "n/a"}`,
        `- **AI Models Catalog**: ${c.aiModelsCount ?? "n/a"}`,
        `- **GitHub AI Skills**: ${c.aiSkillsCount ?? "n/a"}`,
        `- **Site**: ${data.endpoints.site}`,
        "",
        `_${data.disclosure}_`,
      ].join("\n");
    }
    default:
      return JSON.stringify(data, null, 2);
  }
}

export function createMcpHandler(options = {}) {
  const baseUrl = (options.baseUrl || process.env.PERQRADAR_BASE_URL || "https://perqradar.com").replace(/\/+$/, "");
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const timeoutMs = options.timeoutMs || FETCH_TIMEOUT_MS;

  async function fetchJson(endpointPath, params = {}) {
    const url = new URL(endpointPath, baseUrl);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== "") {
        url.searchParams.set(k, String(v));
      }
    }
    const res = await fetchImpl(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": `${SERVER_INFO.name}/${SERVER_INFO.version}`,
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Upstream HTTP ${res.status} from ${url.pathname}${body ? `: ${body.slice(0, 160)}` : ""}`);
    }
    return res.json();
  }

  async function fetchText(endpointPath) {
    const url = new URL(endpointPath, baseUrl);
    const res = await fetchImpl(url, {
      headers: {
        Accept: "text/plain, text/markdown",
        "User-Agent": `${SERVER_INFO.name}/${SERVER_INFO.version}`,
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      throw new Error(`Upstream HTTP ${res.status} from ${url.pathname}`);
    }
    return res.text();
  }

  async function callTool(name, rawArgs = {}) {
    if (rawArgs !== null && (typeof rawArgs !== "object" || Array.isArray(rawArgs))) {
      throw new Error("Tool arguments must be a JSON object.");
    }
    const args = rawArgs || {};
    const responseFormat = validateEnum(
      args.responseFormat,
      VALID_RESPONSE_FORMATS,
      "responseFormat",
      "json"
    );

    let data;
    switch (name) {
      case "perqradar_search_deals": {
        const q = String(args.q ?? "").trim().slice(0, 120);
        if (!q) {
          throw new Error(
            "Parameter 'q' is required and must be non-empty. Example: { \"q\": \"cloud gpu\" }."
          );
        }
        const page = clampInt(args.page, 1, 50, 1);
        const limit = clampInt(args.limit, 1, 25, 8);
        const raw = await fetchJson("/api/v1/search", { q, page, pageSize: limit });
        data = {
          query: raw.query || q,
          page: raw.page ?? page,
          pageSize: raw.pageSize ?? limit,
          hasMore: Boolean(raw.hasMore),
          liveCodes: (raw.liveCodes || []).slice(0, limit).map((d) => compactDeal(d, baseUrl)).filter(Boolean),
          playtestsAndTrials: (raw.playtestsAndTrials || [])
            .slice(0, limit)
            .map((d) => compactDeal(d, baseUrl))
            .filter(Boolean),
          radarMatches: (raw.radarMatches || [])
            .slice(0, limit)
            .map((d) => compactRadarItem(d, baseUrl))
            .filter(Boolean),
          totalRadarMatches: raw.totalRadarMatches ?? 0,
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      case "perqradar_list_deals": {
        const channel = validateEnum(args.channel, VALID_CHANNELS, "channel", "all");
        const tier = validateEnum(args.tier, VALID_TIERS, "tier", "all");
        const filter = validateEnum(args.filter, VALID_FILTERS, "filter", "all");
        const identity = validateEnum(args.identity, VALID_IDENTITIES, "identity", "all");
        const sortBy = validateEnum(args.sortBy, VALID_DEAL_SORTS, "sortBy", "score");
        const offset = clampInt(args.offset, 0, 5000, 0);
        const limit = clampInt(args.limit, 1, 30, 10);
        const rawCountry = String(args.country || "US").trim().toUpperCase();
        if (!/^[A-Z]{2,6}$/.test(rawCountry)) {
          throw new Error("Parameter 'country' must be a 2-letter ISO code like 'US', 'CA', or 'GB'.");
        }
        const raw = await fetchJson("/api/v1/deals", {
          paginated: "1",
          channel,
          tier,
          filter,
          identity,
          sortBy,
          country: rawCountry,
          offset,
          limit,
        });
        const items = (raw.groups || raw.deals || [])
          .slice(0, limit)
          .map((d) => compactDeal(d, baseUrl))
          .filter(Boolean);
        const hasMore = Boolean(raw.hasMore);
        data = {
          totalDeals: raw.totalDeals ?? items.length,
          totalGroups: raw.totalGroups ?? items.length,
          offset: raw.offset ?? offset,
          limit: raw.limit ?? limit,
          hasMore,
          nextOffset: hasMore && items.length > 0 ? (raw.offset ?? offset) + items.length : null,
          tierCounts: raw.tierCounts || {},
          items,
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      case "perqradar_get_deal_detail": {
        const slug = String(args.slug ?? "").trim();
        if (!/^[a-zA-Z0-9_-]{2,120}$/.test(slug)) {
          throw new Error(
            "Parameter 'slug' must be an alphanumeric/hyphen PerqRadar deal slug (e.g., from perqradar_list_deals)."
          );
        }
        const raw = await fetchJson(`/api/v1/deals/${encodeURIComponent(slug)}`, {
          includeRelated: "1",
        });
        const deal = raw.deal || raw;
        const relatedDeal = raw.related ? compactDeal(raw.related, baseUrl) : null;
        data = {
          deal: {
            slug: deal.slug,
            merchant: deal.merchantName,
            titleEn: deal.titleEn,
            summaryZh: deal.summaryZh,
            valueAnchorText: deal.valueAnchorText,
            tier: deal.tier,
            status: deal.status,
            channelGroup: deal.channelGroup,
            codes: deal.codes || [],
            riskMatrix: deal.riskMatrix || {},
            claimWarningText: deal.claimWarningText || null,
            stepsHint: deal.stepsHint || null,
            cancelUrl: deal.cancelUrl || null,
            trialDays: deal.trialDays ?? null,
            sourceQuote: deal.sourceQuote || null,
            verifiedAt: deal.verifiedAt,
            expiresAt: deal.expiresAt || null,
            perqradarUrl: `${baseUrl}/deals/${deal.slug}`,
          },
          relatedDeal,
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      case "perqradar_search_tools": {
        const q = String(args.q ?? "").trim().slice(0, 120);
        const category = validateEnum(args.category, VALID_TOOL_CATEGORIES, "category", "all");
        const sort = validateEnum(args.sort, VALID_TOOL_SORTS, "sort", "featured");
        const page = clampInt(args.page, 1, 500, 1);
        const limit = clampInt(args.limit, 1, 30, 10);
        const raw = await fetchJson("/api/v1/tools", { q, category, sort, page, limit });
        const dirUrl = new URL("/tools", baseUrl);
        if (q) dirUrl.searchParams.set("q", q);
        if (category !== "all") dirUrl.searchParams.set("category", category);
        data = {
          totalMatching: raw.total ?? 0,
          totalDirectoryCount: raw.totalDirectoryCount ?? 0,
          page: raw.page ?? page,
          totalPages: raw.totalPages ?? 1,
          hasMore: Boolean(raw.hasMore),
          tools: (raw.items || []).slice(0, limit).map((t) => ({
            name: t.name,
            category: t.category,
            subcategory: t.subcategory,
            badge: t.badgeEn,
            summary: t.summaryEn,
            vendorDomain: t.vendorDomain,
            sourceUrl: t.sourceUrl,
            perqradarUrl: `${baseUrl}/tools?q=${encodeURIComponent(String(t.name || "").slice(0, 80))}`,
            verifiedAt: t.verifiedAt,
          })),
          directoryUrl: dirUrl.toString(),
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      case "perqradar_search_ai_models": {
        const q = String(args.q ?? "").trim().slice(0, 120);
        const modality = validateEnum(args.modality, VALID_MODALITIES, "modality", "all");
        const accessType = validateEnum(args.accessType, VALID_ACCESS_TYPES, "accessType", "all");
        const vramTier = validateEnum(args.vramTier, VALID_VRAM_TIERS, "vramTier", "all");
        const license = validateEnum(args.license, VALID_LICENSES, "license", "all");
        const commercialStatus = validateEnum(
          args.commercialStatus,
          VALID_COMMERCIAL,
          "commercialStatus",
          "all"
        );
        const runtime = validateEnum(args.runtime, VALID_RUNTIMES, "runtime", "all");
        const sort = validateEnum(args.sort, VALID_MODEL_SORTS, "sort", "newest");
        const page = clampInt(args.page, 1, 100, 1);
        const limit = clampInt(args.limit, 1, 30, 10);
        const raw = await fetchJson("/api/v1/ai-models", {
          q,
          modality,
          accessType,
          vramTier,
          license,
          commercialStatus,
          runtime,
          sort,
          page,
          limit,
        });
        data = {
          totalMatching: raw.total ?? 0,
          page: raw.page ?? page,
          totalPages: raw.totalPages ?? 1,
          summary: raw.summary || {},
          models: (raw.models || []).slice(0, limit).map((m) => ({
            id: m.id,
            name: m.name,
            org: m.org,
            releasedAt: m.releasedAt,
            modality: m.modality,
            accessType: m.accessType || "open_weights",
            license: m.license,
            commercialStatus: m.commercialStatus,
            commercialNote: m.commercialNoteEn,
            paramSizes: m.paramSizes || [],
            minVramGb: m.minVramGb,
            vramTier: m.vramTier,
            vramSummary: m.vramSummaryEn,
            quickRunCommand: m.quickRunCommand,
            recommendedRuntimes: m.recommendedRuntimes || [],
            weightVariants: Array.isArray(m.weightVariants)
              ? m.weightVariants.slice(0, 5).map((v) => ({
                  label: v.label,
                  format: v.format,
                  sizeGb: v.sizeGb ?? null,
                  minVramGb: v.minVramGb ?? null,
                  url: v.url,
                }))
              : [],
            downloads: m.downloads || {},
            perqradarUrl: `${baseUrl}/ai-models`,
          })),
          hubUrl: `${baseUrl}/ai-models`,
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      case "perqradar_search_ai_skills": {
        const q = String(args.q ?? "").trim().slice(0, 120);
        const category = validateEnum(args.category, VALID_SKILL_CATEGORIES, "category", "all");
        const modality = validateEnum(args.modality, VALID_MODALITIES, "modality", "all");
        const commercialStatus = validateEnum(
          args.commercialStatus,
          VALID_COMMERCIAL,
          "commercialStatus",
          "all"
        );
        const sort = validateEnum(args.sort, VALID_SKILL_SORTS, "sort", "stars_desc");
        const page = clampInt(args.page, 1, 100, 1);
        const limit = clampInt(args.limit, 1, 30, 10);
        const raw = await fetchJson("/api/v1/ai-skills", {
          q,
          category,
          modality,
          commercialStatus,
          sort,
          page,
          limit,
        });
        data = {
          totalMatching: raw.total ?? 0,
          catalogTotal: raw.catalogTotal ?? 0,
          page: raw.page ?? page,
          totalPages: raw.totalPages ?? 1,
          skills: (raw.skills || []).slice(0, limit).map((s) => ({
            id: s.id,
            owner: s.owner,
            name: s.name,
            repoUrl: s.repoUrl,
            stars: s.stars,
            forks: s.forks,
            license: s.license,
            commercialStatus: s.commercialStatus,
            updatedAt: s.updatedAt,
            category: s.category,
            description: s.descriptionEn,
            recommendedModalities: s.recommendedModalities || [],
            perqradarUrl: `${baseUrl}/ai-models`,
          })),
          hubUrl: `${baseUrl}/ai-models`,
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      case "perqradar_platform_status": {
        const [healthRes, toolsRes, modelsRes] = await Promise.allSettled([
          fetchJson("/api/v1/health"),
          fetchJson("/api/v1/tools", { limit: 1 }),
          fetchJson("/api/v1/ai-models", { limit: 1 }),
        ]);
        if (healthRes.status !== "fulfilled") {
          throw healthRes.reason;
        }
        const toolsData = toolsRes.status === "fulfilled" ? toolsRes.value : null;
        const modelsData = modelsRes.status === "fulfilled" ? modelsRes.value : null;
        data = {
          health: healthRes.value,
          catalog: {
            freeToolsCount: toolsData?.totalDirectoryCount ?? null,
            aiModelsCount: modelsData?.summary?.catalogTotal ?? modelsData?.total ?? null,
            aiSkillsCount: modelsData?.skillsCount ?? null,
          },
          endpoints: {
            site: baseUrl,
            llmsTxt: `${baseUrl}/llms.txt`,
            mcpRemote: `${baseUrl}/api/mcp`,
            deals: `${baseUrl}/api/v1/deals`,
            tools: `${baseUrl}/api/v1/tools`,
            aiModels: `${baseUrl}/api/v1/ai-models`,
            aiSkills: `${baseUrl}/api/v1/ai-skills`,
          },
          disclosure: DISCLOSURE_NOTE,
        };
        break;
      }

      default:
        throw new Error(
          `Unknown tool '${name}'. Available tools: ${TOOLS.map((t) => t.name).join(", ")}.`
        );
    }

    const text =
      responseFormat === "markdown"
        ? formatResultAsMarkdown(name, data)
        : JSON.stringify(data, null, 2);

    return { text, data };
  }

  async function readResource(uri) {
    if (uri === "perqradar://llms.txt") {
      const text = await fetchText("/llms.txt");
      return [{ uri, mimeType: "text/plain", text }];
    }
    if (uri === "perqradar://health") {
      const health = await fetchJson("/api/v1/health");
      return [{ uri, mimeType: "application/json", text: JSON.stringify(health, null, 2) }];
    }
    if (uri === "perqradar://catalog-summary") {
      const { data } = await callTool("perqradar_platform_status", { responseFormat: "json" });
      return [{ uri, mimeType: "application/json", text: JSON.stringify(data, null, 2) }];
    }
    throw new Error(
      `Unknown resource URI '${uri}'. Available resources: ${RESOURCES.map((r) => r.uri).join(", ")}.`
    );
  }

  function getPrompt(name, rawArgs = {}) {
    if (rawArgs !== null && rawArgs !== undefined && (typeof rawArgs !== "object" || Array.isArray(rawArgs))) {
      throw new Error("Prompt arguments must be a JSON object.");
    }
    const args = rawArgs || {};
    switch (name) {
      case "find_local_ai_models": {
        const vramTier = validateEnum(args.vramTier, VALID_VRAM_TIERS, "vramTier", "gpu_24gb");
        const modality = validateEnum(args.modality, VALID_MODALITIES, "modality", "coding");
        const commercialOnly = String(args.commercialOnly ?? "true") !== "false";
        return {
          description: "Recommend local open-weights AI models matching GPU VRAM and commercial license needs.",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Use perqradar_search_ai_models with accessType="open_weights", vramTier="${vramTier}", modality="${modality}"${commercialOnly ? ', commercialStatus="commercial_ok"' : ""}, sort="newest", limit=8. Compare the top 3 models by parameter size, VRAM footprint, license, and quick-run command (Ollama/vLLM/ComfyUI), and include the https://perqradar.com/ai-models hub link.`,
              },
            },
          ],
        };
      }
      case "find_startup_and_student_credits": {
        const identity = validateEnum(args.identity, VALID_IDENTITIES, "identity", "developer");
        const noCardOnly = String(args.noCardOnly ?? "false") === "true";
        return {
          description: "Assemble verified free cloud & AI credits with risk-matrix checks.",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Call perqradar_list_deals with identity="${identity}"${noCardOnly ? ', filter="no_card"' : ""}, sortBy="score", limit=10. For the top 3 highest-value offers, call perqradar_get_deal_detail to verify the 6-point risk matrix (card requirement, auto-renew, region lock) and present a structured table linking to each PerqRadar deal URL.`,
              },
            },
          ],
        };
      }
      case "find_free_dev_alternatives": {
        const useCase = String(args.useCase ?? "").trim();
        if (!useCase) {
          throw new Error("Prompt argument 'useCase' is required.");
        }
        return {
          description: "Discover free developer tools and GitHub AI skills for a specific engineering task.",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Search PerqRadar for free/open-source options for "${useCase}" by calling both perqradar_search_tools(q="${useCase}", limit=8) and perqradar_search_ai_skills(q="${useCase}", limit=5). Summarize the best choices with licenses, links, and PerqRadar directory references.`,
              },
            },
          ],
        };
      }
      default:
        throw new Error(
          `Unknown prompt '${name}'. Available prompts: ${PROMPTS.map((p) => p.name).join(", ")}.`
        );
    }
  }

  /**
   * Handle a single parsed JSON-RPC 2.0 message.
   * Returns a JSON-RPC response object, or `null` for notifications and client-sent responses
   * (no response should be emitted; HTTP transport responds 202 Accepted).
   */
  async function handleMessage(msg) {
    if (!msg || typeof msg !== "object" || Array.isArray(msg) || msg.jsonrpc !== "2.0") {
      const id = msg && typeof msg === "object" && !Array.isArray(msg) && msg.id !== undefined ? msg.id : null;
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" },
      };
    }

    // Per MCP Streamable HTTP spec, client-sent JSON-RPC responses (result/error without method)
    // require no response body (HTTP 202 Accepted).
    if (!("method" in msg) && ("result" in msg || "error" in msg)) {
      return null;
    }

    if (typeof msg.method !== "string") {
      const id = msg.id !== undefined ? msg.id : null;
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" },
      };
    }

    const { id, method, params } = msg;
    const isNotification = !("id" in msg) || id === undefined;

    try {
      switch (method) {
        case "initialize": {
          if (isNotification) return null;
          const requestedVersion = params?.protocolVersion;
          const negotiatedVersion =
            typeof requestedVersion === "string" &&
            SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
              ? requestedVersion
              : DEFAULT_PROTOCOL_VERSION;
          return {
            jsonrpc: "2.0",
            id,
            result: {
              protocolVersion: negotiatedVersion,
              capabilities: {
                tools: { listChanged: false },
                resources: { subscribe: false, listChanged: false },
                prompts: { listChanged: false },
              },
              serverInfo: SERVER_INFO,
              instructions: SERVER_INSTRUCTIONS,
            },
          };
        }

        case "notifications/initialized":
        case "notifications/cancelled":
          return null;

        case "ping":
          return isNotification ? null : { jsonrpc: "2.0", id, result: {} };

        case "tools/list":
          return isNotification ? null : { jsonrpc: "2.0", id, result: { tools: TOOLS } };

        case "tools/call": {
          const toolName = params?.name;
          const toolArgs = params?.arguments ?? {};
          try {
            const { text } = await callTool(toolName, toolArgs);
            if (isNotification) return null;
            return {
              jsonrpc: "2.0",
              id,
              result: {
                content: [{ type: "text", text }],
                isError: false,
              },
            };
          } catch (err) {
            if (isNotification) return null;
            return {
              jsonrpc: "2.0",
              id,
              result: {
                content: [
                  {
                    type: "text",
                    text: `Error executing ${toolName || "tool"}: ${err?.message || "Unknown error"}`,
                  },
                ],
                isError: true,
              },
            };
          }
        }

        case "resources/list":
          return isNotification ? null : { jsonrpc: "2.0", id, result: { resources: RESOURCES } };

        case "resources/read": {
          const uri = params?.uri;
          if (!uri || typeof uri !== "string") {
            return isNotification
              ? null
              : {
                  jsonrpc: "2.0",
                  id,
                  error: { code: -32602, message: "Missing required parameter 'uri'" },
                };
          }
          try {
            const contents = await readResource(uri);
            return isNotification ? null : { jsonrpc: "2.0", id, result: { contents } };
          } catch (err) {
            return isNotification
              ? null
              : {
                  jsonrpc: "2.0",
                  id,
                  error: { code: -32602, message: err?.message || "Failed to read resource" },
                };
          }
        }

        case "prompts/list":
          return isNotification ? null : { jsonrpc: "2.0", id, result: { prompts: PROMPTS } };

        case "prompts/get": {
          const promptName = params?.name;
          if (!promptName || typeof promptName !== "string") {
            return isNotification
              ? null
              : {
                  jsonrpc: "2.0",
                  id,
                  error: { code: -32602, message: "Missing required parameter 'name'" },
                };
          }
          try {
            const promptResult = getPrompt(promptName, params?.arguments ?? {});
            return isNotification ? null : { jsonrpc: "2.0", id, result: promptResult };
          } catch (err) {
            return isNotification
              ? null
              : {
                  jsonrpc: "2.0",
                  id,
                  error: { code: -32602, message: err?.message || "Failed to get prompt" },
                };
          }
        }

        default:
          return isNotification
            ? null
            : {
                jsonrpc: "2.0",
                id,
                error: { code: -32601, message: `Method not found: ${method}` },
              };
      }
    } catch (err) {
      return isNotification
        ? null
        : {
            jsonrpc: "2.0",
            id,
            error: { code: -32603, message: err?.message || "Internal error" },
          };
    }
  }

  return { handleMessage, callTool, readResource, getPrompt };
}
