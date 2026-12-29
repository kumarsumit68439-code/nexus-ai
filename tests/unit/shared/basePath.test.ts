import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getDeployBasePath,
  normalizeBasePath,
  withBasePath,
} from "../../../src/shared/utils/basePath";

describe("normalizeBasePath", () => {
  it("normalizes leading/trailing slashes", () => {
    assert.equal(normalizeBasePath("nexusai"), "/nexusai");
    assert.equal(normalizeBasePath("/nexusai/"), "/nexusai");
    assert.equal(normalizeBasePath("/nexusai"), "/nexusai");
    assert.equal(normalizeBasePath(""), "");
    assert.equal(normalizeBasePath("/"), "");
    assert.equal(normalizeBasePath(null), "");
  });
});

describe("getDeployBasePath", () => {
  it("reads NEXT_PUBLIC_NEXUSAI_BASE_PATH first", () => {
    assert.equal(
      getDeployBasePath({
        NEXT_PUBLIC_NEXUSAI_BASE_PATH: "/nexusai",
        NEXUSAI_BASE_PATH: "/other",
      } as NodeJS.ProcessEnv),
      "/nexusai"
    );
  });

  it("falls back to NEXUSAI_BASE_PATH", () => {
    assert.equal(
      getDeployBasePath({
        NEXUSAI_BASE_PATH: "/nexusai",
      } as NodeJS.ProcessEnv),
      "/nexusai"
    );
  });
});

describe("withBasePath", () => {
  const base = "/nexusai";

  it("is a no-op when basePath is empty", () => {
    assert.equal(withBasePath("/api/health/ping", ""), "/api/health/ping");
  });

  it("prefixes absolute app paths", () => {
    assert.equal(withBasePath("/api/health/ping", base), "/nexusai/api/health/ping");
    assert.equal(withBasePath("/v1/models", base), "/nexusai/v1/models");
  });

  it("does not double-prefix", () => {
    assert.equal(withBasePath("/nexusai/api/health/ping", base), "/nexusai/api/health/ping");
    assert.equal(withBasePath("/nexusai", base), "/nexusai");
  });

  it("rewrites same-origin absolute URLs", () => {
    assert.equal(
      withBasePath("https://host.example/api/x", base, "https://host.example"),
      "https://host.example/nexusai/api/x"
    );
  });

  it("leaves external absolute URLs alone", () => {
    assert.equal(
      withBasePath("https://other.example/api/x", base, "https://host.example"),
      "https://other.example/api/x"
    );
  });

  it("leaves protocol-relative URLs alone", () => {
    assert.equal(withBasePath("//cdn.example/app.js", base), "//cdn.example/app.js");
  });
});
