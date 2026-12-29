import test from "node:test";
import assert from "node:assert/strict";
import {
  NexusAIPlugin,
  NEXUSAI_PROVIDER_KEY,
  DEFAULT_MODEL_CACHE_TTL_MS,
  resolveNexusAIPluginOptions,
} from "../src/index.js";

test("scaffold: exports public surface", () => {
  assert.equal(
    typeof NexusAIPlugin,
    "function",
    "NexusAIPlugin must be a function (Plugin factory)"
  );
  assert.equal(NEXUSAI_PROVIDER_KEY, "nexusai");
  assert.equal(DEFAULT_MODEL_CACHE_TTL_MS, 300_000);
});

test("scaffold: default export is v1 plugin shape { id, server: NexusAIPlugin }", async () => {
  const mod = await import("../src/index.js");
  assert.equal(typeof mod.default, "object");
  assert.equal(mod.default.id, "@nexusai/opencode-plugin");
  assert.equal(mod.default.server, mod.NexusAIPlugin);
});

test("resolveNexusAIPluginOptions: defaults", () => {
  const r = resolveNexusAIPluginOptions();
  assert.equal(r.providerId, "opencode-nexusai");
  assert.equal(r.displayName, "NexusAI");
  assert.equal(r.modelCacheTtl, 300_000);
  assert.equal(r.baseURL, undefined);
});

test("resolveNexusAIPluginOptions: custom providerId derives displayName", () => {
  const r = resolveNexusAIPluginOptions({ providerId: "nexusai-preprod" });
  assert.equal(r.providerId, "opencode-nexusai-preprod");
  assert.equal(r.displayName, "NexusAI (opencode-nexusai-preprod)");
});

test("resolveNexusAIPluginOptions: explicit displayName wins", () => {
  const r = resolveNexusAIPluginOptions({
    providerId: "nexusai-x",
    displayName: "Custom Label",
  });
  assert.equal(r.displayName, "Custom Label");
});

test("resolveNexusAIPluginOptions: invalid TTL falls back to default", () => {
  assert.equal(resolveNexusAIPluginOptions({ modelCacheTtl: 0 }).modelCacheTtl, 300_000);
  assert.equal(resolveNexusAIPluginOptions({ modelCacheTtl: -1 }).modelCacheTtl, 300_000);
});

test("resolveNexusAIPluginOptions: positive TTL respected", () => {
  assert.equal(resolveNexusAIPluginOptions({ modelCacheTtl: 60_000 }).modelCacheTtl, 60_000);
});

test("NexusAIPlugin: returns an empty hooks object (scaffold)", async () => {
  const fakeCtx = {} as Parameters<typeof NexusAIPlugin>[0];
  const hooks = await NexusAIPlugin(fakeCtx);
  assert.equal(typeof hooks, "object");
  assert.notEqual(hooks, null);
});

test("scaffold: built ESM default export resolves with the v1 plugin shape", async () => {
  // The plugin is ESM-only now — the CJS bundle was dropped to fix the OpenCode
  // loader (#3883), so there is no more ../dist/index.cjs. Validate that the built
  // distributable's default export still carries the OpenCode v1 { id, server } shape.
  const mod = await import("../dist/index.js");
  assert.strictEqual(typeof mod.default, "object");
  assert.strictEqual(mod.default.id, "@nexusai/opencode-plugin");
  assert.strictEqual(typeof mod.default.server, "function");
});
