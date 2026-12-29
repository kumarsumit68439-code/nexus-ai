import test from "node:test";
import assert from "node:assert/strict";

import {
  attachNexusAIMetaHeaders,
  buildNexusAIResponseMetaHeaders,
  buildNexusAISseMetadataComment,
  formatNexusAICost,
  getNexusAITokenCounts,
} from "../../src/domain/nexusaiResponseMeta.ts";
import { APP_CONFIG } from "../../src/shared/constants/appConfig.ts";
import { NEXUSAI_RESPONSE_HEADERS } from "../../src/shared/constants/headers.ts";

test("getNexusAITokenCounts normalizes common usage shapes", () => {
  assert.deepEqual(
    getNexusAITokenCounts({
      prompt_tokens: 12,
      completion_tokens: 5,
    }),
    { input: 12, output: 5 }
  );
  assert.deepEqual(
    getNexusAITokenCounts({
      input_tokens: "9",
      output_tokens: "4",
    }),
    { input: 9, output: 4 }
  );
});

test("buildNexusAIResponseMetaHeaders formats provider alias, tokens, latency, and cost", () => {
  const headers = buildNexusAIResponseMetaHeaders({
    provider: "claude",
    model: "claude-sonnet-4-6",
    cacheHit: true,
    latencyMs: 1234.6,
    usage: {
      prompt_tokens: 11,
      completion_tokens: 7,
    },
    costUsd: 0.00123456789,
  });

  assert.equal(headers["X-NexusAI-Provider"], "cc");
  assert.equal(headers["X-NexusAI-Model"], "claude-sonnet-4-6");
  assert.equal(headers["X-NexusAI-Cache-Hit"], "true");
  assert.equal(headers["X-NexusAI-Latency-Ms"], "1235");
  assert.equal(headers["X-NexusAI-Tokens-In"], "11");
  assert.equal(headers["X-NexusAI-Tokens-Out"], "7");
  assert.equal(headers["X-NexusAI-Response-Cost"], "0.0012345679");
});

test("buildNexusAIResponseMetaHeaders keeps ASCII model header values unchanged", () => {
  const headers = buildNexusAIResponseMetaHeaders({
    provider: "openai",
    model: "gpt-4o-mini",
  });

  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.model], "gpt-4o-mini");
});

test("buildNexusAIResponseMetaHeaders percent-encodes non-ASCII model header values", () => {
  const model = "free-mix/[假流式]gemini-3.7-flash";
  const headers = buildNexusAIResponseMetaHeaders({
    provider: "openai",
    model,
  });

  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.model], encodeURIComponent(model));
  assert.doesNotThrow(() => new Headers(headers));
});

test("buildNexusAIResponseMetaHeaders strips control characters from string header values", () => {
  const headers = buildNexusAIResponseMetaHeaders({
    provider: "openai",
    model: "free\r\nX-Injected: yes\u0000-model",
    requestId: "req-1\nreq-2\rreq-3\u0007",
  });

  assert.doesNotMatch(headers[NEXUSAI_RESPONSE_HEADERS.model], /[\r\n\u0000-\u001f\u007f]/);
  assert.doesNotMatch(headers[NEXUSAI_RESPONSE_HEADERS.requestId], /[\r\n\u0000-\u001f\u007f]/);
  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.model], "freeX-Injected: yes-model");
  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.requestId], "req-1req-2req-3");
  assert.doesNotThrow(() => new Headers(headers));
});

test("buildNexusAIResponseMetaHeaders always emits X-NexusAI-Version", () => {
  const headers = buildNexusAIResponseMetaHeaders({ provider: "openai", model: "gpt" });
  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.version], APP_CONFIG.version);

  // Even with no provider/model at all, the version is still attached.
  const bare = buildNexusAIResponseMetaHeaders({});
  assert.equal(bare[NEXUSAI_RESPONSE_HEADERS.version], APP_CONFIG.version);
});

test("buildNexusAIResponseMetaHeaders emits X-NexusAI-Request-Id only when provided", () => {
  const withId = buildNexusAIResponseMetaHeaders({ model: "gpt", requestId: "req-123" });
  assert.equal(withId[NEXUSAI_RESPONSE_HEADERS.requestId], "req-123");

  const noId = buildNexusAIResponseMetaHeaders({ model: "gpt" });
  assert.equal(noId[NEXUSAI_RESPONSE_HEADERS.requestId], undefined);

  const nullId = buildNexusAIResponseMetaHeaders({ model: "gpt", requestId: null });
  assert.equal(nullId[NEXUSAI_RESPONSE_HEADERS.requestId], undefined);

  const blankId = buildNexusAIResponseMetaHeaders({ model: "gpt", requestId: "   " });
  assert.equal(blankId[NEXUSAI_RESPONSE_HEADERS.requestId], undefined);
});

test("attachNexusAIMetaHeaders mutates a Headers instance in place, preserving existing entries", () => {
  const headers = new Headers({ "Content-Type": "application/json" });
  attachNexusAIMetaHeaders(headers, {
    provider: "openai",
    model: "gpt",
    requestId: "req-abc",
  });

  assert.equal(headers.get("Content-Type"), "application/json");
  assert.equal(headers.get(NEXUSAI_RESPONSE_HEADERS.version), APP_CONFIG.version);
  assert.equal(headers.get(NEXUSAI_RESPONSE_HEADERS.requestId), "req-abc");
  assert.equal(headers.get(NEXUSAI_RESPONSE_HEADERS.model), "gpt");
});

test("attachNexusAIMetaHeaders mutates a plain record in place, preserving existing entries", () => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  attachNexusAIMetaHeaders(headers, {
    provider: "openai",
    model: "gpt",
  });

  assert.equal(headers["Content-Type"], "application/json");
  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.version], APP_CONFIG.version);
  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.model], "gpt");
  // No requestId provided → header omitted.
  assert.equal(headers[NEXUSAI_RESPONSE_HEADERS.requestId], undefined);
});

test("buildNexusAISseMetadataComment emits comment lines compatible with SSE", () => {
  const comment = buildNexusAISseMetadataComment({
    provider: "openai",
    model: "gpt-4o-mini",
    usage: {
      prompt_tokens: 4,
      completion_tokens: 2,
    },
    latencyMs: 50,
    costUsd: formatNexusAICost(0),
  });

  assert.match(comment, /^: x-nexusai-cache-hit=false/m);
  assert.match(comment, /^: x-nexusai-provider=openai/m);
  assert.match(comment, /^: x-nexusai-model=gpt-4o-mini/m);
  assert.match(comment, /^: x-nexusai-tokens-in=4/m);
  assert.match(comment, /^: x-nexusai-tokens-out=2/m);
  assert.match(comment, /^: x-nexusai-response-cost=0\.0000000000/m);
});

test("buildNexusAIResponseMetaHeaders emits X-NexusAI-Cost-Saved only when costSavedUsd is provided", () => {
  // Cache HIT: the incremental cost of serving the hit is 0, but the cache saved the
  // original (would-have-been) cost — surfaced via the Cost-Saved header for analytics.
  const hit = buildNexusAIResponseMetaHeaders({
    provider: "openai",
    model: "gpt-4o",
    cacheHit: true,
    costUsd: 0,
    costSavedUsd: 0.0125,
  });
  assert.equal(hit[NEXUSAI_RESPONSE_HEADERS.responseCost], "0.0000000000");
  assert.equal(hit[NEXUSAI_RESPONSE_HEADERS.costSaved], "0.0125000000");

  // A normal response (no costSavedUsd) omits the Cost-Saved header entirely.
  const miss = buildNexusAIResponseMetaHeaders({
    provider: "openai",
    model: "gpt-4o",
    costUsd: 0.0125,
  });
  assert.equal(miss[NEXUSAI_RESPONSE_HEADERS.costSaved], undefined);

  // A free-model HIT still emits Cost-Saved (= 0) — it explicitly passed costSavedUsd.
  const freeHit = buildNexusAIResponseMetaHeaders({
    cacheHit: true,
    costUsd: 0,
    costSavedUsd: 0,
  });
  assert.equal(freeHit[NEXUSAI_RESPONSE_HEADERS.costSaved], "0.0000000000");
});

test("attachNexusAIMetaHeaders forwards costSavedUsd onto a Headers bag", () => {
  const headers = new Headers({ "Content-Type": "application/json" });
  attachNexusAIMetaHeaders(headers, {
    provider: "openai",
    model: "gpt-4o",
    cacheHit: true,
    costUsd: 0,
    costSavedUsd: 0.0125,
  });
  assert.equal(headers.get(NEXUSAI_RESPONSE_HEADERS.responseCost), "0.0000000000");
  assert.equal(headers.get(NEXUSAI_RESPONSE_HEADERS.costSaved), "0.0125000000");
});
