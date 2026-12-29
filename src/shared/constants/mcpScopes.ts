/**
 * MCP Authorization Scopes — Defines permission scopes for each MCP tool.
 *
 * Each tool requires specific scopes to execute. API keys can be configured
 * with a subset of scopes to limit tool access (least-privilege).
 */

// ============ Scope Definitions ============

/** Canonical read permission shared by MCP tool policy and the API-key editor. */
export const COMPRESSION_READ_SCOPE = "read:compression";

/** All available MCP scopes */
export const MCP_SCOPE_LIST = [
  "read:health",
  "read:combos",
  "write:combos",
  "read:quota",
  "read:usage",
  "read:models",
  "read:radar",
  "execute:completions",
  "execute:search",
  "write:budget",
  "write:resilience",
  "pricing:write",
  "read:cache",
  "write:cache",
  COMPRESSION_READ_SCOPE,
  "write:compression",
  "read:proxies",
] as const;

export type McpScope = (typeof MCP_SCOPE_LIST)[number];

// ============ Tool → Scope Mapping ============

/** Maps each MCP tool to its required scopes */
export const MCP_TOOL_SCOPES: Record<string, readonly McpScope[]> = {
  // Phase 1: Essential Tools
  nexusai_get_health: ["read:health"],
  nexusai_list_combos: ["read:combos"],
  nexusai_get_combo_metrics: ["read:combos"],
  nexusai_switch_combo: ["write:combos"],
  nexusai_check_quota: ["read:quota"],
  nexusai_route_request: ["execute:completions"],
  nexusai_web_search: ["execute:search"],
  nexusai_x_search: ["execute:search"],
  nexusai_web_fetch: ["execute:search"],
  nexusai_cost_report: ["read:usage"],
  nexusai_list_models_catalog: ["read:models"],
  nexusai_radar_catalog: ["read:radar"],

  // Phase 2: Advanced Tools
  nexusai_simulate_route: ["read:health", "read:combos"],
  nexusai_set_budget_guard: ["write:budget"],
  nexusai_set_resilience_profile: ["write:resilience"],
  nexusai_test_combo: ["execute:completions", "read:combos"],
  nexusai_get_provider_metrics: ["read:health"],
  nexusai_best_combo_for_task: ["read:combos", "read:health"],
  nexusai_explain_route: ["read:health", "read:usage"],
  nexusai_get_session_snapshot: ["read:usage"],
  nexusai_db_health_check: ["read:health", "write:resilience"],
  nexusai_sync_pricing: ["pricing:write"],
  nexusai_cache_stats: ["read:cache"],
  nexusai_cache_flush: ["write:cache"],
  nexusai_compression_status: ["read:compression"],
  nexusai_compression_configure: ["write:compression"],
  nexusai_set_compression_engine: ["write:compression"],
  nexusai_list_compression_combos: ["read:compression"],
  nexusai_compression_combo_stats: ["read:compression"],
  nexusai_ccr_store: ["write:compression"],
  nexusai_ccr_retrieve: ["read:compression"],
  nexusai_ccr_inspect: ["read:compression"],
  nexusai_ccr_list: ["read:compression"],
  nexusai_ccr_delete: ["write:compression"],
  nexusai_ccr_stats: ["read:compression"],
  nexusai_oneproxy_fetch: ["read:proxies"],
  nexusai_oneproxy_rotate: ["read:proxies"],
  nexusai_oneproxy_stats: ["read:proxies"],

  // Web-session pool observability (read) + lifecycle (write)
  nexusai_pool_status: ["read:health"],
  nexusai_pool_sessions: ["read:health"],
  nexusai_pool_health: ["read:health"],
  nexusai_pool_reset: ["write:resilience"],
  nexusai_pool_warm: ["write:resilience"],
  // Stealth browser pool observability (#3368 PR7)
  nexusai_browser_pool_status: ["read:health"],
} as const;
