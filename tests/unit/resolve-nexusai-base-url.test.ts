import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_NEXUSAI_BASE_URL,
  resolveNexusAIBaseUrl,
} from "../../src/shared/utils/resolveNexusAIBaseUrl.ts";

test("resolveNexusAIBaseUrl prefers NEXUSAI_BASE_URL", () => {
  assert.equal(
    resolveNexusAIBaseUrl({
      NEXUSAI_BASE_URL: "https://internal.example.com/",
      BASE_URL: "https://base.example.com",
      NEXT_PUBLIC_BASE_URL: "https://public.example.com",
    }),
    "https://internal.example.com"
  );
});

test("resolveNexusAIBaseUrl falls back to BASE_URL", () => {
  assert.equal(
    resolveNexusAIBaseUrl({
      BASE_URL: "https://base.example.com/",
      NEXT_PUBLIC_BASE_URL: "https://public.example.com",
    }),
    "https://base.example.com"
  );
});

test("resolveNexusAIBaseUrl falls back to NEXT_PUBLIC_BASE_URL", () => {
  assert.equal(
    resolveNexusAIBaseUrl({
      NEXT_PUBLIC_BASE_URL: "https://public.example.com/",
    }),
    "https://public.example.com"
  );
});

test("resolveNexusAIBaseUrl ignores blank values", () => {
  assert.equal(
    resolveNexusAIBaseUrl({
      NEXUSAI_BASE_URL: "   ",
      BASE_URL: "",
      NEXT_PUBLIC_BASE_URL: " https://public.example.com/ ",
    }),
    "https://public.example.com"
  );
});

test("resolveNexusAIBaseUrl uses the default localhost fallback", () => {
  assert.equal(resolveNexusAIBaseUrl({}), DEFAULT_NEXUSAI_BASE_URL);
});

test("resolveNexusAIBaseUrl uses custom port when PORT env is set", () => {
  assert.equal(resolveNexusAIBaseUrl({ PORT: 37128 }), "http://localhost:37128");
});
