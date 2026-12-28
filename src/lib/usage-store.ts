import fs from "fs";
import path from "path";

const USAGE_FILE = path.join(process.cwd(), "data", "usage.json");

export interface UsageRecord {
  totalRequests: number;
  totalPromptTokens: number;
  totalCompletionTokens: number;
  totalTokens: number;
  byProvider: Record<string, { requests: number; tokens: number }>;
  lastUpdated: string;
}

const DEFAULT: UsageRecord = {
  totalRequests: 0,
  totalPromptTokens: 0,
  totalCompletionTokens: 0,
  totalTokens: 0,
  byProvider: {},
  lastUpdated: new Date().toISOString(),
};

function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function loadUsage(): UsageRecord {
  try {
    ensureDataDir();
    if (!fs.existsSync(USAGE_FILE)) return { ...DEFAULT };
    return JSON.parse(fs.readFileSync(USAGE_FILE, "utf-8"));
  } catch {
    return { ...DEFAULT };
  }
}

export function recordUsage(
  providerId: string,
  promptTokens = 0,
  completionTokens = 0
) {
  const usage = loadUsage();
  usage.totalRequests += 1;
  usage.totalPromptTokens += promptTokens;
  usage.totalCompletionTokens += completionTokens;
  usage.totalTokens += promptTokens + completionTokens;
  usage.lastUpdated = new Date().toISOString();

  if (!usage.byProvider[providerId]) {
    usage.byProvider[providerId] = { requests: 0, tokens: 0 };
  }
  usage.byProvider[providerId].requests += 1;
  usage.byProvider[providerId].tokens += promptTokens + completionTokens;

  ensureDataDir();
  fs.writeFileSync(USAGE_FILE, JSON.stringify(usage, null, 2), "utf-8");
  return usage;
}
