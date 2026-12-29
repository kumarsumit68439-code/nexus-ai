function isStoreEdition(proc = process, env = process.env) {
  return (
    proc.windowsStore === true ||
    env.NEXUSAI_STORE_EDITION === "1" ||
    env.NEXUSAI_STORE_EDITION === "true"
  );
}

module.exports = { isStoreEdition };
