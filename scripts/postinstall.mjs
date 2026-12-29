#!/usr/bin/env node
/**
 * Post-install warm-up for NexusAI native runtimes.
 *
 * Runs after the main `scripts/build/postinstall.mjs` binary-copy step.
 * Tries to pre-resolve better-sqlite3 into ~/.nexusai/runtime/ so that
 * the first execution is fast and EBUSY-resilient on Windows.
 *
 * #21001: warm-up only PRE-RESOLVES already-installed drivers. warmUpRuntimes()
 * passes { allowInstall: false }, so an `npm install` of NexusAI can never
 * reach the lazy `npm install better-sqlite3@…` fallback in sqliteRuntime.mjs.
 *
 * Non-fatal: any error is printed as a warning and install continues.
 */

if (
  process.env.NEXUSAI_SKIP_POSTINSTALL === "1" ||
  process.env.CI === "true" ||
  process.env.CI === "1"
) {
  process.exit(0);
}

(async () => {
  try {
    const { warmUpRuntimes } = await import("../bin/cli/runtime/index.mjs");
    await warmUpRuntimes();
  } catch (err) {
    console.warn(`[nexusai] postinstall warm-up skipped: ${err?.message ?? err}`);
  }
})();
