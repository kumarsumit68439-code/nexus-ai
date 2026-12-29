import test from "node:test";
import assert from "node:assert/strict";
import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";

test("kumarsumit68439-code resolves as openai-compat for model discovery", () => {
  const provider = getRegistryEntry("kumarsumit68439-code");
  assert.ok(provider, "kumarsumit68439-code provider should exist in registry");

  // Verify modelsUrl is configured for live discovery
  assert.equal(provider.modelsUrl, "https://api.kumarsumit68439-code.com/v1/models");
});
