// DRY: shared between /api/cli-tools/status and /api/cli-tools/all-statuses (plan 14 F2)

import fs from "fs/promises";
import path from "path";
import { parse as parseJsonc } from "jsonc-parser";
import { getCliConfigHome, getCliPrimaryConfigPath } from "@/shared/services/cliRuntime";
import { hasNexusAIQwenCodeConfig } from "@/shared/services/qwenCodeConfig";
import {
  parseGrokBuildConfig,
  resolveGrokBuildConfigPath,
} from "@/shared/services/grokBuildConfig";
import {
  parseMistralVibeConfig,
  resolveMistralVibeConfigPath,
} from "@/shared/services/mistralVibeConfig";
import {
  hasNexusAIPiProvider,
  hasUnownedNexusAIPiProvider,
  readPiModelsJson,
} from "@/shared/services/piConfig";
import { readAtomCodeNexusAIBaseUrl } from "@/shared/services/cliRuntimeAtomCode";
import { isNexusAICustomModel } from "@/shared/services/droidCustomModels";
import { isNexusAIClaudeBaseUrl } from "@/shared/services/claudeGatewayUrls";
import { getRuntimePorts } from "@/lib/runtime/ports";
import { tryParseCodexConfig } from "./codexContextWindow";

const { apiPort } = getRuntimePorts();

/** The key in NexusAI's provider entry of Codex's config.toml, where Codex reads it. */
function codexProviderKey(content: string): unknown {
  const providers = tryParseCodexConfig(content)?.model_providers as
    Record<string, Record<string, unknown> | undefined> | undefined;
  return providers?.nexusai?.experimental_bearer_token;
}

const isUsableCodexKey = (key: unknown) =>
  typeof key === "string" && key.length >= 20 && !key.includes("****");

/** True when `url` is this NexusAI: a loopback host on the API port. */
function pointsAtThisNexusAI(url: unknown): boolean {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    const port = parsed.port || (parsed.protocol === "https:" ? "443" : "80");
    return (
      ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname) && port === String(apiPort)
    );
  } catch {
    return false;
  }
}

/** The kilo settings route keeps the NexusAI provider in kilo.jsonc, not in auth.json. */
const kiloConfigPath = () => path.join(getCliConfigHome(), ".config", "kilo", "kilo.jsonc");

/** The base URL of the nexusai provider in a kilo.jsonc (JSONC). */
async function readKiloProviderBaseUrl(file: string): Promise<unknown> {
  const text = await fs.readFile(file, "utf-8").catch(() => null);
  const config = text
    ? (parseJsonc(text, [], { allowTrailingComma: true }) as {
        provider?: { nexusai?: { options?: { baseURL?: unknown } } };
      } | null)
    : null;
  return config?.provider?.nexusai?.options?.baseURL;
}

/** The base URL of the router entry an older kilo settings route wrote to auth.json. */
async function readLegacyKiloBaseUrl(file: string | null): Promise<unknown> {
  try {
    const auth = JSON.parse(await fs.readFile(file as string, "utf-8")) as Record<
      string,
      { baseUrl?: unknown; baseURL?: unknown } | undefined
    >;
    const entry = auth["openai-compatible"] || auth["nexusai"];
    return entry?.baseUrl || entry?.baseURL;
  } catch {
    return undefined;
  }
}

/**
 * Same rule as the kilo settings route: the nexusai provider in kilo.jsonc. An older
 * version wrote the router entry, with its base URL, to auth.json, and that still counts.
 */
async function kiloConfigStatus(
  configPathOverride?: string
): Promise<"configured" | "not_configured"> {
  const providerBaseUrl = await readKiloProviderBaseUrl(configPathOverride ?? kiloConfigPath());
  if (pointsAtThisNexusAI(providerBaseUrl)) return "configured";
  const legacyBaseUrl = await readLegacyKiloBaseUrl(
    configPathOverride ?? getCliPrimaryConfigPath("kilo")
  );
  return pointsAtThisNexusAI(legacyBaseUrl) ? "configured" : "not_configured";
}

/** An NexusAI-owned entry: "configured" when it points here, "other" when it points elsewhere. */
const entryStatus = (baseUrl: unknown) => (pointsAtThisNexusAI(baseUrl) ? "configured" : "other");

/**
 * Check if a tool has NexusAI configured by reading its config file directly.
 * This replaces the expensive self-referential HTTP calls to /api/cli-tools/*-settings.
 *
 * @param toolId - CLI tool identifier (e.g. "claude", "codex", "cline")
 * @param _configPathOverride - optional path override (used in tests for DI)
 *
 * Returns: "configured" | "not_configured" | "not_installed" | "unknown" | "other"
 */
export async function checkToolConfigStatus(
  toolId: string,
  _configPathOverride?: string
): Promise<"configured" | "not_configured" | "not_installed" | "unknown" | "other"> {
  try {
    if (toolId === "kilo") return await kiloConfigStatus(_configPathOverride);

    const configPath =
      _configPathOverride ??
      (toolId === "grok-build"
        ? resolveGrokBuildConfigPath(process.env, getCliConfigHome())
        : toolId === "mistral-vibe"
          ? resolveMistralVibeConfigPath(process.env)
          : getCliPrimaryConfigPath(toolId));
    if (!configPath) return "unknown";

    const content = await fs.readFile(configPath, "utf-8");

    if (toolId === "grok-build") {
      const settings = parseGrokBuildConfig(content);
      return settings.default === "nexusai" &&
        settings.model?.base_url &&
        settings.model.api_backend === "chat_completions"
        ? "configured"
        : "not_configured";
    }

    if (toolId === "mistral-vibe") {
      const settings = parseMistralVibeConfig(content);
      if (!settings.hasNexusAI || !settings.provider?.api_base) {
        return "not_configured";
      }
      return entryStatus(settings.provider.api_base);
    }

    if (toolId === "atomcode") {
      const baseUrl = readAtomCodeNexusAIBaseUrl(content);
      return baseUrl ? entryStatus(baseUrl) : "not_configured";
    }

    // Codex uses TOML config — parse as raw text, not JSON
    if (toolId === "codex") {
      const lower = content.toLowerCase();
      const hasNexusAI =
        lower.includes("nexusai") ||
        lower.includes(`localhost:${apiPort}`) ||
        lower.includes(`127.0.0.1:${apiPort}`);
      if (!hasNexusAI) return "not_configured";
      if (isUsableCodexKey(codexProviderKey(content))) return "configured";

      // Older configs keep the key in auth.json only (not masked/empty)
      try {
        const authPath = configPath.replace(/config\.toml$/, "auth.json");
        const authContent = await fs.readFile(authPath, "utf-8");
        const auth = JSON.parse(authContent) as Record<string, unknown>;
        if (!isUsableCodexKey(auth?.OPENAI_API_KEY)) return "not_configured";
      } catch {
        return "not_configured";
      }

      return "configured";
    }

    if (toolId === "hermes" || toolId === "omp") {
      const lower = content.toLowerCase();
      const hasNexusAI =
        lower.includes("nexusai") ||
        lower.includes(`localhost:${apiPort}`) ||
        lower.includes(`127.0.0.1:${apiPort}`);
      return hasNexusAI ? "configured" : "not_configured";
    }

    // Pi keeps providers in models.json; both an NexusAI-written entry and a
    // hand-edited one that points at this instance count as configured.
    if (toolId === "pi") {
      const { config } = await readPiModelsJson();
      return hasNexusAIPiProvider(config) || hasUnownedNexusAIPiProvider(config, apiPort)
        ? "configured"
        : "not_configured";
    }

    if (toolId === "whycodes") {
      const hasProvider =
        /\[providers\.nexusai\]/i.test(content) || /\[providers\."nexusai"\]/i.test(content);
      if (!hasProvider) return "not_configured";
      const lower = content.toLowerCase();
      const hasBase = /(?:base_url|api_base)\s*=\s*["']https?:\/\//i.test(content);
      const pointsAtNexusAI =
        lower.includes("nexusai") ||
        lower.includes(`localhost:${apiPort}`) ||
        lower.includes(`127.0.0.1:${apiPort}`);
      return hasBase && pointsAtNexusAI ? "configured" : "not_configured";
    }

    const config = JSON.parse(content) as Record<string, unknown>;

    // Each tool stores NexusAI config differently
    switch (toolId) {
      case "claude": {
        // Same test as the claude-settings route and `nexusai config disconnect claude`:
        // a remote, tunnel or cloud URL NexusAI wrote counts too (#22815).
        const baseUrl = (config?.env as Record<string, unknown> | undefined)?.ANTHROPIC_BASE_URL;
        if (!baseUrl) return "not_configured";
        return isNexusAIClaudeBaseUrl(baseUrl) ? "configured" : "other";
      }
      case "qwen":
        return hasNexusAIQwenCodeConfig(config) ? "configured" : "not_configured";
      case "droid": {
        // Same rule as the droid settings route: a `custom:NexusAI-N` customModels entry.
        const models = Array.isArray(config.customModels) ? config.customModels : [];
        const entry = models.find(isNexusAICustomModel) as { baseUrl?: unknown } | undefined;
        return entry ? entryStatus(entry.baseUrl) : "not_configured";
      }
      case "openclaw": {
        // Same rule as the openclaw settings route: `models.providers.nexusai`.
        const models = config.models as { providers?: Record<string, { baseUrl?: unknown }> };
        const provider = models?.providers?.nexusai;
        return provider ? entryStatus(provider.baseUrl) : "not_configured";
      }
      case "cline":
        // Same rule as the cline settings route: the openai provider on this NexusAI.
        return (config.actModeApiProvider === "openai" ||
          config.planModeApiProvider === "openai") &&
          pointsAtThisNexusAI(config.openAiBaseUrl)
          ? "configured"
          : "not_configured";
      default:
        return "unknown";
    }
  } catch {
    return "not_configured";
  }
}
