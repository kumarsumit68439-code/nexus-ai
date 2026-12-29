import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { load } from "js-yaml";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const COMPOSE_PATH = path.join(REPO_ROOT, "contrib/vps/compose.yaml");
const ENV_EXAMPLE_PATH = path.join(REPO_ROOT, "contrib/vps/.env.example");

type ComposeService = {
  image?: string;
  ports?: string[];
  environment?: Record<string, string>;
  volumes?: string[];
};

type ComposeDocument = {
  services?: Record<string, ComposeService>;
};

function readCompose(): { raw: string; parsed: ComposeDocument } {
  const raw = fs.readFileSync(COMPOSE_PATH, "utf8");
  return { raw, parsed: load(raw) as ComposeDocument };
}

test("VPS compose publishes only the NexusAI dashboard on loopback by default", () => {
  const { parsed } = readCompose();
  const services = parsed.services ?? {};

  assert.deepEqual(services.redis?.ports, undefined, "Redis must not publish a host port");
  assert.deepEqual(services.nexusai?.ports, [
    "${NEXUSAI_BIND_HOST:-127.0.0.1}:${NEXUSAI_PORT:-20128}:20128",
  ]);
});

test("VPS compose requires an explicitly pinned image and production secrets", () => {
  const { raw, parsed } = readCompose();
  const nexusai = parsed.services?.nexusai;

  assert.equal(
    nexusai?.image,
    "${NEXUSAI_IMAGE:?Set NEXUSAI_IMAGE to a versioned tag or digest}"
  );
  assert.equal(nexusai?.environment?.REQUIRE_API_KEY, "${REQUIRE_API_KEY:-true}");
  assert.match(raw, /JWT_SECRET: \$\{JWT_SECRET:\?Set JWT_SECRET in \.env\}/);
  assert.match(raw, /API_KEY_SECRET: \$\{API_KEY_SECRET:\?Set API_KEY_SECRET in \.env\}/);
  assert.match(raw, /INITIAL_PASSWORD: \$\{INITIAL_PASSWORD:\?Set INITIAL_PASSWORD in \.env\}/);
  assert.match(
    raw,
    /NEXUSAI_WS_BRIDGE_SECRET: \$\{NEXUSAI_WS_BRIDGE_SECRET:\?Set NEXUSAI_WS_BRIDGE_SECRET in \.env\}/
  );
});

test("VPS environment example uses a versioned image rather than a floating channel", () => {
  const env = fs.readFileSync(ENV_EXAMPLE_PATH, "utf8");

  assert.match(env, /^NEXUSAI_IMAGE=[^\s:]+:\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$/m);
  assert.doesNotMatch(env, /^NEXUSAI_IMAGE=.*:(?:latest|next)$/m);
  assert.match(env, /^REQUIRE_API_KEY=true$/m);
});
