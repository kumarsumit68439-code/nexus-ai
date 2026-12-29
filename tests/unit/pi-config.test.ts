/**
 * Unit tests for src/shared/services/piConfig.ts
 *
 * Exercises the NexusAI ↔ Pi Coding Agent models.json contract against real
 * temp files under a temp PI_CODING_AGENT_DIR:
 *
 *   - path resolution (default + PI_CODING_AGENT_DIR + tilde expansion)
 *   - apply / read / remove round-trips
 *   - preservation of unrelated providers and root keys
 *   - corrupt/foreign file handling
 *   - v1 base-URL normalisation
 *   - owned vs hand-edited (unowned) provider detection
 *
 * Pi's own schema (ProviderConfigSchema in
 * @earendil-works/pi-coding-agent/dist/core/model-config.js) is TypeBox-compiled
 * without `additionalProperties: false`, which is what lets us carry the
 * `nexusaiManaged` ownership marker.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const TMP_ROOT = path.join(os.tmpdir(), "nexusai-pi-config-test");
const API_PORT = 20128;

const {
  applyNexusAIPiProvider,
  ensurePiV1BaseUrl,
  getPiAgentDir,
  getPiModelsPath,
  hasNexusAIPiProvider,
  hasUnownedNexusAIPiProvider,
  normalizePiBaseUrl,
  readNexusAIPiProvider,
  readPiModelsJson,
  removeNexusAIPiProvider,
} = await import("../../src/shared/services/piConfig.ts");

/** TMP_ROOT is created lazily so a stale /tmp cleanup does not break the suite. */
async function ensureTmpRoot(): Promise<string> {
  await fs.mkdir(TMP_ROOT, { recursive: true });
  return TMP_ROOT;
}

/** Fresh temp agent dir env, optionally pre-seeded with a models.json. */
async function makeEnv(seed?: Record<string, unknown>): Promise<{
  env: NodeJS.ProcessEnv;
  dir: string;
}> {
  await ensureTmpRoot();
  const dir = await fs.mkdtemp(path.join(TMP_ROOT, "pi-"));
  const env: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: dir };
  if (seed) {
    await fs.writeFile(path.join(dir, "models.json"), JSON.stringify(seed, null, 2), "utf-8");
  }
  return { env, dir };
}

const SAMPLE_PROVIDERS = {
  providers: {
    "personal-openai": {
      baseUrl: "https://api.openai.com/v1",
      apiKey: "sk-personal",
      models: [{ id: "gpt-test", name: "GPT test" }],
    },
  },
  // Unrelated root keys models.json legitimately carries in pi-gui's writer.
  $schema: "https://example.com/models.schema.json",
};

// ── Path resolution ───────────────────────────────────────────────────────────

test("getPiAgentDir defaults to ~/.pi/agent", () => {
  const env: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: "" };
  const expected = path.join(
    typeof env.HOME === "string" && env.HOME ? env.HOME : os.homedir(),
    ".pi",
    "agent"
  );
  assert.equal(getPiAgentDir(env), expected);
  assert.equal(getPiModelsPath(env), path.join(expected, "models.json"));
});

test("getPiAgentDir honours an absolute PI_CODING_AGENT_DIR", () => {
  const env: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: "/tmp/pi/agent" };
  assert.equal(getPiAgentDir(env), "/tmp/pi/agent");
});

test("getPiAgentDir expands a leading ~", () => {
  const env: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: "~/custom-pi" };
  const home = typeof env.HOME === "string" && env.HOME ? env.HOME : os.homedir();
  assert.equal(getPiAgentDir(env), path.join(home, "custom-pi"));
});

test("getPiAgentDir ignores a relative override but accepts a normalised traversal", () => {
  // Relative values are unsafe (they resolve against the server's cwd).
  const relativeEnv: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: "relative/dir" };
  const home = os.homedir();
  assert.equal(getPiAgentDir(relativeEnv), path.join(home, ".pi", "agent"));

  // An absolute path containing `..` is a legitimate absolute path once
  // normalised — this mirrors Pi's own behaviour (it just joins+normalises),
  // so an operator pointing at a sibling directory keeps working.
  const traversalEnv: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: "/tmp/../etc" };
  assert.equal(getPiAgentDir(traversalEnv), "/etc");
});

// ── Reading ───────────────────────────────────────────────────────────────────

test("readPiModelsJson returns null config (no error) when the file is absent", async () => {
  const { env } = await makeEnv();
  const { config, error } = await readPiModelsJson(env);
  assert.equal(config, null);
  assert.equal(error, null);
});

test("readPiModelsJson reports invalid JSON instead of treating it as empty", async () => {
  const dir = await fs.mkdtemp(path.join(TMP_ROOT, "pi-"));
  await fs.writeFile(path.join(dir, "models.json"), "{ not valid json ", "utf-8");
  const { config, error } = await readPiModelsJson({ PI_CODING_AGENT_DIR: dir });
  assert.equal(config, null);
  assert.ok(error && error.includes("not valid JSON"), error);
});

test('readPiModelsJson reports a file with no "providers" object', async () => {
  const dir = await fs.mkdtemp(path.join(TMP_ROOT, "pi-"));
  await fs.writeFile(path.join(dir, "models.json"), JSON.stringify({ foo: "bar" }), "utf-8");
  const { config, error } = await readPiModelsJson({ PI_CODING_AGENT_DIR: dir });
  assert.equal(config, null);
  assert.equal(error, 'models.json has no "providers" object');
});

test("readPiModelsJson rejects provider entries Pi cannot load", async () => {
  const dir = await fs.mkdtemp(path.join(TMP_ROOT, "pi-"));
  await fs.writeFile(
    path.join(dir, "models.json"),
    JSON.stringify({ providers: { nexusai: { api: "openai-completions", models: "auto" } } }),
    "utf-8"
  );
  const { config, error } = await readPiModelsJson({ PI_CODING_AGENT_DIR: dir });
  assert.equal(config, null);
  assert.match(error ?? "", /field "models" must be an array/);
});

// ── Apply + read round-trip ───────────────────────────────────────────────────

test("apply creates models.json with the NexusAI provider when none exists", async () => {
  const { env, dir } = await makeEnv();
  const modelsPath = await applyNexusAIPiProvider(
    {
      baseUrl: "http://127.0.0.1:20128",
      apiKey: "sk-test",
      model: "auto/best-coding",
      modelName: "NexusAI best-coding",
    },
    env
  );

  assert.equal(modelsPath, path.join(dir, "models.json"));
  const written = JSON.parse(await fs.readFile(modelsPath, "utf-8"));
  const provider = written.providers.nexusai;

  assert.equal(provider.baseUrl, "http://127.0.0.1:20128/v1");
  assert.equal(provider.api, "openai-completions");
  assert.equal(provider.apiKey, "sk-test");
  assert.equal(provider.nexusaiManaged, true);
  assert.deepEqual(provider.models, [{ id: "auto/best-coding", name: "NexusAI best-coding" }]);

  const { config } = await readPiModelsJson(env);
  assert.equal(hasNexusAIPiProvider(config), true);
  assert.equal(hasUnownedNexusAIPiProvider(config, API_PORT), false);
  if (process.platform !== "win32") {
    assert.equal((await fs.stat(modelsPath)).mode & 0o777, 0o600);
  }
});

test("apply preserves unrelated providers and root keys", async () => {
  const { env } = await makeEnv(SAMPLE_PROVIDERS);
  await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk-test", model: "auto/best-fast" },
    env
  );

  const { config } = await readPiModelsJson(env);
  assert.ok(config?.providers["personal-openai"], "unrelated provider preserved");
  assert.equal(config?.providers["personal-openai"].apiKey, "sk-personal");
  assert.equal(config?.$schema, SAMPLE_PROVIDERS.$schema, "unrelated root key preserved");
  assert.equal(config?.providers.nexusai.models[0].id, "auto/best-fast");
});

test("apply updates the existing NexusAI provider in place", async () => {
  const { env } = await makeEnv();
  await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk-old", model: "auto/best-fast" },
    env
  );
  await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk-new", model: "auto/best-reasoning" },
    env
  );

  const provider = readNexusAIPiProvider((await readPiModelsJson(env)).config);
  assert.equal(provider?.apiKey, "sk-new");
  assert.equal(provider?.models[0].id, "auto/best-reasoning");
  assert.equal(provider?.baseUrl, "http://127.0.0.1:20128/v1");
});

test("apply adopts a pre-existing unowned nexusai provider", async () => {
  // The shape pi-gui's "Custom endpoints" writer produces.
  const { env } = await makeEnv({
    providers: {
      nexusai: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        apiKey: "not-needed",
        piGuiCustomEndpoint: true,
        models: [{ id: "direct-model-combo", name: "direct-model-combo" }],
      },
    },
  });

  const { config: before } = await readPiModelsJson(env);
  assert.equal(hasNexusAIPiProvider(before), false);
  assert.equal(hasUnownedNexusAIPiProvider(before, API_PORT), true);

  await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk-adopted", model: "auto/best-coding" },
    env
  );

  const provider = readNexusAIPiProvider((await readPiModelsJson(env)).config);
  assert.equal(provider?.apiKey, "sk-adopted");
  assert.equal(provider?.nexusaiManaged, true);
  assert.equal(provider?.models[0].id, "auto/best-coding");
});

// ── Remove ───────────────────────────────────────────────────────────────────

test("remove deletes only the NexusAI provider and keeps the rest", async () => {
  const { env, dir } = await makeEnv(SAMPLE_PROVIDERS);
  await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk-test", model: "auto/best-coding" },
    env
  );

  const { removed, modelsPath } = await removeNexusAIPiProvider(env);
  assert.equal(removed, true);
  assert.equal(modelsPath, path.join(dir, "models.json"));

  const { config } = await readPiModelsJson(env);
  assert.equal(config?.providers.nexusai, undefined);
  assert.ok(config?.providers["personal-openai"], "unrelated provider kept");
  assert.equal(config?.$schema, SAMPLE_PROVIDERS.$schema);
});

test("remove deletes the file when it would be left empty", async () => {
  const { env, dir } = await makeEnv();
  await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk-test", model: "auto/best-coding" },
    env
  );

  const { removed } = await removeNexusAIPiProvider(env);
  assert.equal(removed, true);

  await assert.rejects(
    () => fs.access(path.join(dir, "models.json")),
    (err: NodeJS.ErrnoException) => err.code === "ENOENT"
  );
});

test("remove is a no-op when there is nothing NexusAI owns", async () => {
  const { env } = await makeEnv(SAMPLE_PROVIDERS);
  const { removed } = await removeNexusAIPiProvider(env);
  assert.equal(removed, false);

  const { config } = await readPiModelsJson(env);
  assert.ok(config?.providers["personal-openai"], "unrelated provider untouched");
});

test("remove refuses to touch a hand-edited nexusai entry it does not own", async () => {
  const { env } = await makeEnv({
    providers: {
      nexusai: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        apiKey: "not-needed",
        piGuiCustomEndpoint: true,
        models: [{ id: "direct-model-combo" }],
      },
    },
  });

  const { removed } = await removeNexusAIPiProvider(env);
  assert.equal(removed, false);

  const { config } = await readPiModelsJson(env);
  assert.ok(config?.providers.nexusai, "unowned entry left in place");
});

// ── Detection of foreign providers ────────────────────────────────────────────

test("hasUnownedNexusAIPiProvider matches a same-port local entry", async () => {
  const { env } = await makeEnv({
    providers: {
      nexusai: { baseUrl: "http://localhost:20128/v1", api: "openai-completions" },
    },
  });
  const { config } = await readPiModelsJson(env);
  assert.equal(hasUnownedNexusAIPiProvider(config, API_PORT), true);
});

test("hasUnownedNexusAIPiProvider ignores a remote endpoint on another port", async () => {
  const { env } = await makeEnv({
    providers: {
      nexusai: { baseUrl: "https://api.example.com/v1", api: "openai-completions" },
    },
  });
  const { config } = await readPiModelsJson(env);
  assert.equal(hasUnownedNexusAIPiProvider(config, API_PORT), false);
});

test("unowned Pi providers on a default HTTP port are not mistaken for NexusAI", () => {
  const config = {
    providers: {
      nexusai: {
        baseUrl: "http://localhost/v1",
        api: "openai-completions",
        models: [{ id: "auto" }],
      },
    },
  };
  assert.equal(hasUnownedNexusAIPiProvider(config as never, API_PORT), false);
});

test("hasNexusAIPiProvider is false when the provider key is absent", async () => {
  const { env } = await makeEnv(SAMPLE_PROVIDERS);
  const { config } = await readPiModelsJson(env);
  assert.equal(hasNexusAIPiProvider(config), false);
  assert.equal(readNexusAIPiProvider(config), null);
});

// ── Base-URL normalisation ────────────────────────────────────────────────────

test("ensurePiV1BaseUrl is idempotent and trims trailing slashes", () => {
  assert.equal(ensurePiV1BaseUrl("http://127.0.0.1:20128"), "http://127.0.0.1:20128/v1");
  assert.equal(ensurePiV1BaseUrl("http://127.0.0.1:20128/v1"), "http://127.0.0.1:20128/v1");
  assert.equal(ensurePiV1BaseUrl("http://127.0.0.1:20128/v1/"), "http://127.0.0.1:20128/v1");
  assert.equal(
    ensurePiV1BaseUrl("  https://nexusai.example.com/v1  "),
    "https://nexusai.example.com/v1"
  );
  assert.equal(
    ensurePiV1BaseUrl("https://nexusai.example.com/api"),
    "https://nexusai.example.com/api/v1"
  );
});

test("normalizePiBaseUrl accepts local and remote HTTP endpoints and rejects malformed values", () => {
  assert.equal(normalizePiBaseUrl(" http://localhost:20128/v1/ "), "http://localhost:20128/v1");
  assert.equal(normalizePiBaseUrl("https://omni.example/api"), "https://omni.example/api/v1");
  assert.throws(() => normalizePiBaseUrl("not-a-url"), /absolute HTTP or HTTPS URL/);
  assert.throws(() => normalizePiBaseUrl("ftp://omni.example"), /HTTP or HTTPS URL/);
  assert.throws(
    () => normalizePiBaseUrl("http://user:pass@localhost:20128"),
    /without credentials/
  );
  assert.throws(() => normalizePiBaseUrl("http://localhost:20128?token=x"), /without credentials/);
});

test("apply never double-appends /v1 across repeated calls", async () => {
  const { env } = await makeEnv();
  const opts = {
    baseUrl: "http://127.0.0.1:20128/v1",
    apiKey: "sk-test",
    model: "auto/best-coding",
  };
  await applyNexusAIPiProvider(opts, env);
  await applyNexusAIPiProvider(opts, env);
  await applyNexusAIPiProvider(opts, env);

  const provider = readNexusAIPiProvider((await readPiModelsJson(env)).config);
  assert.equal(provider?.baseUrl, "http://127.0.0.1:20128/v1");
});

// ── Robustness: invalid env overrides are ignored, not trusted ─────────────

test("apply writes into the default agent dir when PI_CODING_AGENT_DIR is invalid", async () => {
  // A relative override would otherwise resolve against the server's cwd; we
  // fall back to ~/.pi/agent instead and report exactly that path.
  const env: NodeJS.ProcessEnv = { ...process.env, PI_CODING_AGENT_DIR: "relative/dir" };
  const expectedPath = path.join(
    typeof env.HOME === "string" && env.HOME ? env.HOME : os.homedir(),
    ".pi",
    "agent",
    "models.json"
  );

  const modelsPath = getPiModelsPath(env);
  assert.equal(modelsPath, expectedPath);

  // Resolve to a temp HOME copy so the test never touches the real ~/.pi tree.
  const tmpHome = await fs.mkdtemp(path.join(TMP_ROOT, "home-"));
  const safeEnv: NodeJS.ProcessEnv = {
    ...process.env,
    HOME: tmpHome,
    PI_CODING_AGENT_DIR: "relative/dir",
  };
  const writtenPath = await applyNexusAIPiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "sk", model: "auto/best-coding" },
    safeEnv
  );
  assert.equal(writtenPath, path.join(tmpHome, ".pi", "agent", "models.json"));
  assert.ok(JSON.parse(await fs.readFile(writtenPath, "utf-8")).providers.nexusai);
});
