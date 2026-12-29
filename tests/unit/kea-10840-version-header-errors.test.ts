import assert from "node:assert/strict";
import test from "node:test";

import { APP_CONFIG } from "../../src/shared/constants/appConfig.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// The chat harness imports NexusAI's global fetch wrapper.
const nativeFetch = globalThis.fetch;
const harness = await createChatPipelineHarness("kea-10840-version-header-errors");
const { handleChat, buildRequest, resetStorage } = harness;
const { withNexusAIVersionHeader } = await import("../../src/domain/nexusaiResponseMeta.ts");

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

// KEA-10840: error answers built by NexusAI itself had no X-NexusAI-Version.
test("KEA-10840: a 400 for a request without messages carries X-NexusAI-Version", async () => {
  const response = await handleChat(
    buildRequest({ body: { model: "openai/gpt-4o-mini", max_tokens: 5 } })
  );
  assert.equal(response.status, 400);
  assert.ok(response.headers.get("X-NexusAI-Version"), "version header on the 400");
});

test("KEA-10840: a 4xx for an unknown model carries X-NexusAI-Version", async () => {
  const response = await handleChat(
    buildRequest({
      body: { model: "nope/does-not-exist", messages: [{ role: "user", content: "hi" }] },
    })
  );
  assert.ok(response.status >= 400, String(response.status));
  assert.ok(
    response.headers.get("X-NexusAI-Version"),
    `version header on the ${response.status}`
  );
});

test("KEA-10840: GET /v1/models carries the build version", async () => {
  const { GET } = await import("../../src/app/api/v1/models/route.ts");
  const response = await GET(new Request("http://localhost/v1/models"));

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("X-NexusAI-Version"), APP_CONFIG.version);
});

test("KEA-10840: GET /v1/models/{id} carries the build version on a 404", async () => {
  const { GET } = await import("../../src/app/api/v1/models/[...model]/route.ts");
  const response = await GET(new Request("http://localhost/v1/models/nope/does-not-exist"), {
    params: Promise.resolve({ model: ["nope", "does-not-exist"] }),
  });

  assert.equal(response.status, 404);
  assert.equal(response.headers.get("X-NexusAI-Version"), APP_CONFIG.version);
});

test("KEA-10840: the version helper preserves an immutable response's body stream", async () => {
  const frame = "data: hello\n\n";
  const original = await nativeFetch(`data:text/event-stream,${encodeURIComponent(frame)}`);
  assert.throws(() => original.headers.set("X-NexusAI-Version", "test"), TypeError);

  const response = withNexusAIVersionHeader(original);

  assert.equal(response.headers.get("X-NexusAI-Version"), APP_CONFIG.version);
  assert.equal(original.headers.has("X-NexusAI-Version"), false);
  assert.equal(response.status, original.status);
  assert.equal(response.statusText, original.statusText);
  assert.equal(response.headers.get("Content-Type"), "text/event-stream");
  assert.strictEqual(response.body, original.body);
  assert.equal(response.bodyUsed, false);
  assert.equal(await response.text(), frame);
});

test("KEA-10840: the version helper preserves an existing header", () => {
  const response = new Response(null, { headers: { "x-nexusai-version": "existing-version" } });

  assert.strictEqual(withNexusAIVersionHeader(response), response);
  assert.equal(response.headers.get("X-NexusAI-Version"), "existing-version");
});
