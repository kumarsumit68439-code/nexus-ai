import fs from "fs";
import path from "path";

const KEYS_FILE = path.join(process.cwd(), "data", "keys.json");

export type KeysMap = Record<string, string>;

function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function loadKeys(): KeysMap {
  try {
    ensureDataDir();
    if (!fs.existsSync(KEYS_FILE)) return {};
    const raw = fs.readFileSync(KEYS_FILE, "utf-8");
    return JSON.parse(raw) as KeysMap;
  } catch {
    return {};
  }
}

export function saveKeys(keys: KeysMap) {
  ensureDataDir();
  const cleaned: KeysMap = {};
  for (const [k, v] of Object.entries(keys)) {
    if (v && v.trim().length > 5) cleaned[k] = v.trim();
  }
  fs.writeFileSync(KEYS_FILE, JSON.stringify(cleaned, null, 2), "utf-8");
}

export function getKey(envKey: string): string | null {
  const stored = loadKeys();
  if (stored[envKey] && stored[envKey].length > 5) return stored[envKey];

  if (typeof process !== "undefined" && process.env?.[envKey]) {
    const envVal = process.env[envKey];
    if (envVal && envVal.trim().length > 5) return envVal.trim();
  }
  return null;
}

export function setKey(envKey: string, value: string) {
  const keys = loadKeys();
  if (!value || value.trim().length < 6) {
    delete keys[envKey];
  } else {
    keys[envKey] = value.trim();
  }
  saveKeys(keys);
}

export function deleteKey(envKey: string) {
  const keys = loadKeys();
  delete keys[envKey];
  saveKeys(keys);
}
