import { getProviderAlias } from "@/shared/constants/providers";
import { NEXUSAI_RESPONSE_HEADERS } from "@/shared/constants/headers";
import { APP_CONFIG } from "@/shared/constants/appConfig";
import {
  generationDurationMs,
  tokensPerSecond,
} from "@nexusai/open-sse/utils/generationThroughput";

type UsageLike = Record<string, unknown> | null | undefined;

function toFiniteNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function toNonNegativeInteger(value: unknown): number {
  return Math.max(0, Math.round(toFiniteNumber(value)));
}

const INVALID_HEADER_VALUE_CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;
const ASCII_HEADER_VALUE_PATTERN = /^[\u0020-\u007e]*$/;

function toWellFormedUnicode(value: string): string {
  let result = "";

  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        result += value[i] + value[i + 1];
        i += 1;
      } else {
        result += "\uFFFD";
      }
      continue;
    }
    if (code >= 0xdc00 && code <= 0xdfff) {
      result += "\uFFFD";
      continue;
    }
    result += value[i];
  }

  return result;
}

function toHeaderValue(value: string): string {
  const withoutControls = value.replace(INVALID_HEADER_VALUE_CONTROL_CHARS, "");
  if (ASCII_HEADER_VALUE_PATTERN.test(withoutControls)) return withoutControls;
  return encodeURIComponent(toWellFormedUnicode(withoutControls));
}

const NEXUSAI_VERSION_HEADER_VALUE = toHeaderValue(APP_CONFIG.version);

export function withNexusAIVersionHeader(response: Response): Response {
  const name = NEXUSAI_RESPONSE_HEADERS.version;
  if (response.headers.has(name)) return response;

  try {
    response.headers.set(name, NEXUSAI_VERSION_HEADER_VALUE);
    return response;
  } catch {
    // Fetch responses can have immutable headers. Reuse the body stream as-is.
    const headers = new Headers(response.headers);
    headers.set(name, NEXUSAI_VERSION_HEADER_VALUE);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}

export function getNexusAITokenCounts(usage: UsageLike): { input: number; output: number } {
  if (!usage || typeof usage !== "object") {
    return { input: 0, output: 0 };
  }

  return {
    input: toNonNegativeInteger(
      usage.input ??
        usage.prompt_tokens ??
        usage.input_tokens ??
        usage.promptTokens ??
        usage.inputTokens
    ),
    output: toNonNegativeInteger(
      usage.output ??
        usage.completion_tokens ??
        usage.output_tokens ??
        usage.completionTokens ??
        usage.outputTokens
    ),
  };
}

export function formatNexusAICost(costUsd: unknown): string {
  const normalized = toFiniteNumber(costUsd);
  return normalized > 0 ? normalized.toFixed(10) : "0.0000000000";
}

/**
 * Build the `X-NexusAI-Decision` composite header value: `strategy=<name>;
 * provider=<alias>; latency_ms=<n>`. Returns `null` when both `strategy` and
 * `provider` are absent/blank (mirrors the per-field guard pattern used for the
 * other optional headers). Reuses `getProviderAlias()` for the provider segment
 * (same alias normalization the `X-NexusAI-Provider` header already applies)
 * and `toNonNegativeInteger()` for latency. The whole formatted string is passed
 * through `toHeaderValue()` before returning, so a strategy/provider id
 * containing control chars cannot corrupt the header line (Hard Rule #12 — this
 * header only ever carries a routing strategy name, the already-public provider
 * alias, and a latency integer; never an error message, stack trace, or secret).
 */
export function buildNexusAIDecisionHeaderValue({
  strategy = null,
  provider = null,
  latencyMs = 0,
}: {
  strategy?: string | null;
  provider?: string | null;
  latencyMs?: unknown;
}): string | null {
  const hasStrategy = typeof strategy === "string" && strategy.trim().length > 0;
  const hasProvider = typeof provider === "string" && provider.trim().length > 0;
  if (!hasStrategy && !hasProvider) return null;

  const parts: string[] = [];
  if (hasStrategy) parts.push(`strategy=${strategy}`);
  if (hasProvider) parts.push(`provider=${getProviderAlias(provider as string)}`);
  parts.push(`latency_ms=${toNonNegativeInteger(latencyMs)}`);

  return toHeaderValue(parts.join("; "));
}

function addContextWindowHeader(headers: Record<string, string>, contextWindow?: number): void {
  if (contextWindow !== undefined && Number.isSafeInteger(contextWindow) && contextWindow > 0) {
    headers[NEXUSAI_RESPONSE_HEADERS.contextWindow] = String(contextWindow);
  }
}

export function buildNexusAIResponseMetaHeaders({
  cacheHit = false,
  contextWindow,
  costUsd = 0,
  costSavedUsd = undefined,
  fallbackAttempts = 0,
  latencyMs = 0,
  model = null,
  provider = null,
  requestId = null,
  strategy = null,
  usage = null,
  ttftMs = null,
}: {
  cacheHit?: boolean;
  /** Context window in tokens for the model that served the response, when known. */
  contextWindow?: number;
  costUsd?: unknown;
  /**
   * Cost the cache AVOIDED. A semantic-cache HIT serves at ≈0 incremental cost
   * (`costUsd: 0`) but saved the original call's cost — surface it here so billing
   * consumers don't charge for hits while analytics can still see what was saved.
   * Emitted as `X-NexusAI-Cost-Saved` only when provided (omitted on normal
   * responses); pass `0` to explicitly mark a free-model HIT that saved nothing.
   */
  costSavedUsd?: unknown;
  fallbackAttempts?: number;
  latencyMs?: unknown;
  model?: string | null;
  provider?: string | null;
  requestId?: string | null;
  /**
   * Routing decision (combo strategy name, or `"single"` for a non-combo
   * request) surfaced via `X-NexusAI-Decision`. See #6022.
   */
  strategy?: string | null;
  usage?: UsageLike;
  /**
   * First-token latency in ms. Required to emit tok/s: generation speed is
   * `output_tokens / (latencyMs - ttftMs)` and MUST omit the field when TTFT
   * is unknown so plugins do not treat `tokens / total_latency` as speed.
   */
  ttftMs?: number | null;
}): Record<string, string> {
  const tokens = getNexusAITokenCounts(usage);
  const headers: Record<string, string> = {
    [NEXUSAI_RESPONSE_HEADERS.cacheHit]: toHeaderValue(String(cacheHit)),
    [NEXUSAI_RESPONSE_HEADERS.latencyMs]: toHeaderValue(String(toNonNegativeInteger(latencyMs))),
    [NEXUSAI_RESPONSE_HEADERS.responseCost]: toHeaderValue(formatNexusAICost(costUsd)),
    [NEXUSAI_RESPONSE_HEADERS.tokensIn]: toHeaderValue(String(tokens.input)),
    [NEXUSAI_RESPONSE_HEADERS.tokensOut]: toHeaderValue(String(tokens.output)),
    [NEXUSAI_RESPONSE_HEADERS.version]: NEXUSAI_VERSION_HEADER_VALUE,
  };

  if (typeof model === "string" && model.trim().length > 0) {
    headers[NEXUSAI_RESPONSE_HEADERS.model] = toHeaderValue(model);
  }

  addContextWindowHeader(headers, contextWindow);

  if (typeof requestId === "string" && requestId.trim().length > 0) {
    headers[NEXUSAI_RESPONSE_HEADERS.requestId] = toHeaderValue(requestId);
  }

  if (typeof provider === "string" && provider.trim().length > 0) {
    headers[NEXUSAI_RESPONSE_HEADERS.provider] = toHeaderValue(getProviderAlias(provider));
  }

  // Cache-saved cost: emitted only when the caller passes a value (cache HITs), so
  // non-cache responses keep their existing header shape. `0` is a valid saved cost.
  if (costSavedUsd != null) {
    headers[NEXUSAI_RESPONSE_HEADERS.costSaved] = toHeaderValue(
      formatNexusAICost(costSavedUsd)
    );
  }

  const attempts = toNonNegativeInteger(fallbackAttempts);
  if (attempts > 0) {
    headers[NEXUSAI_RESPONSE_HEADERS.fallbackAttempts] = toHeaderValue(String(attempts));
  }

  const decisionValue = buildNexusAIDecisionHeaderValue({ strategy, provider, latencyMs });
  if (decisionValue !== null) {
    headers[NEXUSAI_RESPONSE_HEADERS.decision] = decisionValue;
  }

  let tps = tokensPerSecond(tokens.output, generationDurationMs(toFiniteNumber(latencyMs), ttftMs));
  if (tps == null && usage && typeof usage === "object") {
    const fromUsage = toFiniteNumber((usage as Record<string, unknown>).tokens_per_second);
    if (fromUsage > 0) tps = fromUsage;
  }
  if (tps != null) {
    headers[NEXUSAI_RESPONSE_HEADERS.tokensPerSecond] = toHeaderValue(tps.toFixed(3));
  }

  return headers;
}

export function buildNexusAISseMetadataComment(
  options: Parameters<typeof buildNexusAIResponseMetaHeaders>[0]
): string {
  const headers = buildNexusAIResponseMetaHeaders(options);
  const lines = Object.entries(headers)
    .filter(([, value]) => typeof value === "string" && value.trim().length > 0)
    .map(([name, value]) => `: ${name.toLowerCase()}=${value}`);

  return lines.length > 0 ? `${lines.join("\n")}\n` : "";
}

/**
 * Single choke-point for attaching the X-NexusAI-* response meta headers.
 * Mutates `headers` in place (accepts a Headers instance OR a plain Record).
 * Use at EVERY non-streaming success return so no route forgets the telemetry.
 */
export function attachNexusAIMetaHeaders(
  headers: Headers | Record<string, string>,
  meta: Parameters<typeof buildNexusAIResponseMetaHeaders>[0]
): void {
  const built = buildNexusAIResponseMetaHeaders(meta);
  if (headers instanceof Headers) {
    for (const [name, value] of Object.entries(built)) headers.set(name, value);
  } else {
    Object.assign(headers, built);
  }
}

/**
 * Attach the X-NexusAI-* meta headers onto an already-built Response, ADDING
 * (never replacing) headers so the original Content-Type / body stay intact.
 * Tries to mutate in place; if the Response headers are immutable, clones the
 * Response carrying over body + status + headers (mirrors
 * `chatHelpers.ts::withSessionHeader`). Use for opaque handler-built Responses
 * (audio streams, passthrough proxies) where the body cannot be re-serialized.
 */
export function attachNexusAIMetaToResponse(
  response: Response,
  meta: Parameters<typeof buildNexusAIResponseMetaHeaders>[0]
): Response {
  if (!response) return response;

  try {
    attachNexusAIMetaHeaders(response.headers, meta);
    return response;
  } catch {
    const cloned = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
    attachNexusAIMetaHeaders(cloned.headers, meta);
    return cloned;
  }
}
