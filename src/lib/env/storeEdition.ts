export function isStoreEdition(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NEXUSAI_STORE_EDITION === "1" || env.NEXUSAI_STORE_EDITION === "true";
}
