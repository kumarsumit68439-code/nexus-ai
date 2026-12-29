/**
 * T-08 options-schema tests.
 *
 * Covers `parseNexusAIPluginOptions(opts)` — the strict Zod gate that
 * validates the second-arg `PluginOptions` bag from opencode.json before
 * any hook is wired. Anti-pattern checklist mirrored here:
 *
 *  - `null` / `undefined` must collapse to `{}` (defaults apply downstream).
 *  - Unknown keys must THROW (`.strict()` catches opencode.json typos).
 *  - Validation runs at parse time, not import time (module loads cleanly).
 */

import test from "node:test";
import assert from "node:assert/strict";
import { parseNexusAIPluginOptions } from "../src/index.js";

test("parseNexusAIPluginOptions: undefined → {}", () => {
  assert.deepEqual(parseNexusAIPluginOptions(undefined), {});
});

test("parseNexusAIPluginOptions: null → {}", () => {
  assert.deepEqual(parseNexusAIPluginOptions(null), {});
});

test("parseNexusAIPluginOptions: empty object → {}", () => {
  assert.deepEqual(parseNexusAIPluginOptions({}), {});
});

test("parseNexusAIPluginOptions: valid providerId → returns it", () => {
  const r = parseNexusAIPluginOptions({ providerId: "nexusai-preprod" });
  assert.equal(r.providerId, "nexusai-preprod");
});

test("parseNexusAIPluginOptions: invalid providerId (special chars) → throws", () => {
  assert.throws(
    () => parseNexusAIPluginOptions({ providerId: "nexusai prod!" }),
    /providerId.*slug/i
  );
});

test("parseNexusAIPluginOptions: empty providerId → throws", () => {
  assert.throws(() => parseNexusAIPluginOptions({ providerId: "" }), /providerId/i);
});

test("parseNexusAIPluginOptions: valid modelCacheTtl → returns it", () => {
  const r = parseNexusAIPluginOptions({ modelCacheTtl: 60_000 });
  assert.equal(r.modelCacheTtl, 60_000);
});

test("parseNexusAIPluginOptions: negative modelCacheTtl → throws", () => {
  assert.throws(() => parseNexusAIPluginOptions({ modelCacheTtl: -1 }), /modelCacheTtl/i);
});

test("parseNexusAIPluginOptions: zero modelCacheTtl → throws (positive required)", () => {
  assert.throws(() => parseNexusAIPluginOptions({ modelCacheTtl: 0 }), /modelCacheTtl/i);
});

test("parseNexusAIPluginOptions: invalid baseURL (not a URL) → throws", () => {
  assert.throws(() => parseNexusAIPluginOptions({ baseURL: "not-a-url" }), /baseURL/i);
});

test("parseNexusAIPluginOptions: baseURL without an http(s) scheme → throws", () => {
  // `new URL()` reads "localhost:20128" as the scheme "localhost:" followed by
  // a path, so the address parses and the models are published with an api url
  // no client can call.
  for (const baseURL of ["localhost:20128", "localhost:20128/v1", "ftp://or.example.com", "or.example.com"]) {
    assert.throws(
      () => parseNexusAIPluginOptions({ baseURL }),
      /baseURL must be an http\(s\) URL/,
      `expected ${baseURL} to be rejected`
    );
  }
});

test("parseNexusAIPluginOptions: http and https baseURLs are accepted, padding trimmed", () => {
  for (const baseURL of ["http://localhost:20128", "https://or.example.com/v1"]) {
    assert.equal(parseNexusAIPluginOptions({ baseURL }).baseURL, baseURL);
    assert.equal(parseNexusAIPluginOptions({ baseURL: `  ${baseURL}  ` }).baseURL, baseURL);
  }
});

test("parseNexusAIPluginOptions: unknown key → throws (strict mode catches typos)", () => {
  assert.throws(
    () =>
      parseNexusAIPluginOptions({
        providerId: "nexusai",
        provider_id: "typo-here",
      }),
    /provider_id|unrecognized/i
  );
});

test("parseNexusAIPluginOptions: all four fields populated correctly → returns them", () => {
  const opts = {
    providerId: "nexusai-prod",
    displayName: "NexusAI Production",
    modelCacheTtl: 120_000,
    baseURL: "https://or.example.com/v1",
  };
  const r = parseNexusAIPluginOptions(opts);
  assert.deepEqual(r, opts);
});

test("parseNexusAIPluginOptions: error message lists every issue path", () => {
  // Two bad fields at once → error string should mention BOTH.
  try {
    parseNexusAIPluginOptions({
      providerId: "",
      baseURL: "garbage",
    });
    assert.fail("expected throw");
  } catch (err) {
    const msg = (err as Error).message;
    assert.match(msg, /providerId/);
    assert.match(msg, /baseURL/);
  }
});

test("parseNexusAIPluginOptions: module import alone does NOT throw", async () => {
  // Re-importing the entry must not trigger validation; validation only fires
  // on explicit parseNexusAIPluginOptions / NexusAIPlugin invocation.
  const mod = await import("../src/index.js");
  assert.equal(typeof mod.parseNexusAIPluginOptions, "function");
});
