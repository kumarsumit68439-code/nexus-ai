import test from "node:test";
import assert from "node:assert/strict";
import { NEXUSAI_RESPONSE_HEADERS } from "../../src/shared/constants/headers.ts";
import { buildNexusAIResponseMetaHeaders } from "../../src/domain/nexusaiResponseMeta.ts";

test("headers constant exposes the fallback-attempts key", () => {
  assert.equal(
    NEXUSAI_RESPONSE_HEADERS.fallbackAttempts,
    "X-NexusAI-Fallback-Attempts"
  );
});

test("buildNexusAIResponseMetaHeaders emits the fallback-attempts count when > 0", () => {
  const h = buildNexusAIResponseMetaHeaders({ model: "gpt", provider: "openai", fallbackAttempts: 2 });
  assert.equal(h["X-NexusAI-Fallback-Attempts"], "2");
});

test("buildNexusAIResponseMetaHeaders omits the header when 0 / absent", () => {
  const none = buildNexusAIResponseMetaHeaders({ model: "gpt" });
  assert.equal(none["X-NexusAI-Fallback-Attempts"], undefined);
  const zero = buildNexusAIResponseMetaHeaders({ model: "gpt", fallbackAttempts: 0 });
  assert.equal(zero["X-NexusAI-Fallback-Attempts"], undefined);
});
