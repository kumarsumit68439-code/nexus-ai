export type ServerLifecyclePhase = "starting" | "ready" | "stopping";

declare global {
  var __nexusaiServerLifecycle: ServerLifecyclePhase | undefined;
}

export function getServerLifecyclePhase(): ServerLifecyclePhase {
  return globalThis.__nexusaiServerLifecycle ?? "starting";
}

export function markServerStarting(): void {
  globalThis.__nexusaiServerLifecycle = "starting";
}

export function markServerReady(): void {
  if (getServerLifecyclePhase() !== "stopping") {
    globalThis.__nexusaiServerLifecycle = "ready";
  }
}

export function markServerStopping(): void {
  globalThis.__nexusaiServerLifecycle = "stopping";
}
