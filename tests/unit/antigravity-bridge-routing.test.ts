import assert from "node:assert/strict";
import test from "node:test";

import {
  resolveTargetModel,
  MODEL_ROUTING_MAP,
  shouldInterceptToNexusAI,
  extractModel,
  NEXUSAI_BUILTIN_GROUPS,
} from "../../bin/antigravity-bridge.mjs";

test("MODEL_ROUTING_MAP contains mappings for core auto groups", () => {
  assert.ok(MODEL_ROUTING_MAP["auto/best-fast"]);
  assert.ok(MODEL_ROUTING_MAP["auto/best-coding"]);
});

test("shouldInterceptToNexusAI preserves native Gemini models for zero Google quota leakage", () => {
  const streamingUrl =
    "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse";

  // Native Google Gemini models must NEVER be intercepted
  assert.equal(shouldInterceptToNexusAI("gemini-3.8-pro", streamingUrl), false);
  assert.equal(shouldInterceptToNexusAI("gemini-3.8-flash", streamingUrl), false);
  assert.equal(shouldInterceptToNexusAI("gemini-3.5-flash-lite", streamingUrl), false);
  assert.equal(shouldInterceptToNexusAI("models/gemini-2.5-pro", streamingUrl), false);

  // Native hosted models must never be intercepted
  assert.equal(shouldInterceptToNexusAI("claude-sonnet-4-6", streamingUrl), false);
  assert.equal(shouldInterceptToNexusAI("claude-opus-4-6", streamingUrl), false);
  assert.equal(shouldInterceptToNexusAI("gpt-oss-120b-medium", streamingUrl), false);
});

test("shouldInterceptToNexusAI ignores non-streaming RPCs", () => {
  assert.equal(
    shouldInterceptToNexusAI(
      "auto/best-fast",
      "https://cloudcode-pa.googleapis.com/v1internal:fetchUserInfo"
    ),
    false
  );
  assert.equal(
    shouldInterceptToNexusAI(
      "auto/best-fast",
      "https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist"
    ),
    false
  );
});

test("shouldInterceptToNexusAI intercepts all NexusAI auto groups and display names", () => {
  const streamingUrl =
    "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse";

  assert.equal(shouldInterceptToNexusAI("auto/best-fast", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("auto/best-coding", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("auto/best-reasoning", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("auto/best-free", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("Auto: Best Fast (NexusAI)", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("Auto: Best Coding (NexusAI)", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("groq/openai/gpt-oss-120b", streamingUrl), true);
  assert.equal(shouldInterceptToNexusAI("mistral/codestral-latest", streamingUrl), true);
});

test("resolveTargetModel correctly maps NexusAI auto groups to active providers", () => {
  assert.equal(resolveTargetModel("auto/best-fast"), "groq/openai/gpt-oss-120b");
  assert.equal(resolveTargetModel("Auto: Best Fast (NexusAI)"), "groq/openai/gpt-oss-120b");
  assert.equal(resolveTargetModel("auto/best-coding"), "mistral/mistral-large-4");
  assert.equal(resolveTargetModel("Auto: Best Coding (NexusAI)"), "mistral/mistral-large-4");
  assert.equal(
    resolveTargetModel("auto/best-reasoning"),
    "nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b"
  );
  assert.equal(resolveTargetModel("auto/best-free"), "groq/qwen/qwen3.8-27b");
});

test("resolveTargetModel self-heals retired models and prevents upstream 410 crashes", () => {
  // Deprecated/retired on NVIDIA NIM
  assert.equal(
    resolveTargetModel("nvidia/nvidia/nemotron-3-super-120b-a12b"),
    "nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b"
  );
  assert.equal(
    resolveTargetModel("nvidia/nemotron-3-super-120b-a12b"),
    "nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b"
  );
  assert.equal(
    resolveTargetModel("nvidia/deepseek-ai/deepseek-v4-pro-0813"),
    "groq/openai/gpt-oss-120b"
  );
  assert.equal(resolveTargetModel("deepseek-ai/deepseek-v4-pro-0813"), "groq/openai/gpt-oss-120b");
  assert.equal(resolveTargetModel("NVIDIA: DeepSeek V4 Pro"), "groq/openai/gpt-oss-120b");
  assert.equal(resolveTargetModel("nvidia/openai/gpt-oss-120b"), "groq/openai/gpt-oss-120b");
});

test("extractModel resolves models from envelope body and query parameters", () => {
  assert.equal(extractModel({ model: "auto/best-fast" }, ""), "auto/best-fast");
  assert.equal(
    extractModel({ request: { model: "Auto: Best Coding (NexusAI)" } }, ""),
    "Auto: Best Coding (NexusAI)"
  );
  assert.equal(
    extractModel(
      null,
      "https://cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?model=auto/best-reasoning"
    ),
    "auto/best-reasoning"
  );
});

test("NEXUSAI_BUILTIN_GROUPS provides unique IDs and valid display names", () => {
  const ids = new Set(NEXUSAI_BUILTIN_GROUPS.map((g) => g.id));
  assert.equal(ids.size, NEXUSAI_BUILTIN_GROUPS.length);
  assert.ok(ids.has("auto/best-fast"));
  assert.ok(ids.has("auto/best-coding"));
  assert.ok(ids.has("auto/best-reasoning"));
  assert.ok(ids.has("auto/best-free"));

  for (const group of NEXUSAI_BUILTIN_GROUPS) {
    assert.ok(group.displayName.length > 0);
    assert.ok(group.descriptionText.length > 0);
  }
});
