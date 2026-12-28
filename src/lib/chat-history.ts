export interface HistoryMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  provider?: string;
  model?: string;
  latency?: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: HistoryMessage[];
  updatedAt: number;
}

const STORAGE_KEY = "nexus-chat-history";

export function loadSessions(): ChatSession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ChatSession[];
  } catch {
    return [];
  }
}

export function saveSessions(sessions: ChatSession[]) {
  if (typeof window === "undefined") return;
  const trimmed = sessions.slice(0, 30);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

export function createSession(firstUserMessage: string): ChatSession {
  return {
    id: Date.now().toString(),
    title: firstUserMessage.slice(0, 40) + (firstUserMessage.length > 40 ? "…" : ""),
    messages: [],
    updatedAt: Date.now(),
  };
}

export function upsertSession(session: ChatSession) {
  const sessions = loadSessions().filter((s) => s.id !== session.id);
  sessions.unshift({ ...session, updatedAt: Date.now() });
  saveSessions(sessions);
}

export function deleteSession(id: string) {
  const sessions = loadSessions().filter((s) => s.id !== id);
  saveSessions(sessions);
}
