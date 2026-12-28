# Nexus AI

**Intelligent AI Gateway** — One endpoint. Multiple providers. Smart auto-fallback.

Inspired by OmniRoute ideas, rebuilt clean and modern as **Nexus AI**.

## Features (v0.2)

- OpenAI-compatible API (`/api/v1/chat/completions` + `/api/v1/models`)
- **12 providers**: OpenAI, Anthropic, Google, Groq, DeepSeek, xAI, Mistral, Together, Fireworks, Perplexity, Cohere, OpenRouter
- Smart **Auto** modes: `auto`, `auto/fast`, `auto/cheap`, `auto/coding`
- Routing strategies: priority, round-robin, cost, latency, random, fill-first
- Circuit breaker + cooldown (inspired by OmniRoute resilience)
- Clean dark Chat UI + Dashboard
- Provider status & free-tier indicators
- Latency tracking + metadata in responses

## Quick Start

```bash
cd nexus-ai
npm install
cp .env.example .env.local
# Add at least one API key
npm run dev
```

Open:
- Chat → http://localhost:3000
- Dashboard → http://localhost:3000/dashboard

## Environment Variables

```env
GROQ_API_KEY=
DEEPSEEK_API_KEY=
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GOOGLE_API_KEY=
XAI_API_KEY=
MISTRAL_API_KEY=
TOGETHER_API_KEY=
FIREWORKS_API_KEY=
PERPLEXITY_API_KEY=
COHERE_API_KEY=
OPENROUTER_API_KEY=
```

You only need **one** key to start. Auto mode uses whatever is available (priority order).

## API Examples

```bash
# Auto routing
curl http://localhost:3000/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "auto",
    "messages": [{"role": "user", "content": "Hello Nexus AI!"}]
  }'

# Specific model
curl http://localhost:3000/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama-3.3-70b-versatile",
    "messages": [{"role": "user", "content": "Write a haiku"}]
  }'

# List models + provider status
curl http://localhost:3000/api/v1/models
```

## Auto Modes

| Model ID       | Behavior                          |
|----------------|-----------------------------------|
| `auto`         | Priority-based smart fallback     |
| `auto/fast`    | Prefer low-latency providers      |
| `auto/cheap`   | Prefer free / cheap providers     |
| `auto/coding`  | Prefer strong coding models       |

## Roadmap (coming next)

- [ ] Full streaming UI with typing effect
- [ ] Persistent chat history
- [ ] Key management UI (instead of only .env)
- [ ] Token usage tracking
- [ ] More routing strategies
- [ ] Basic prompt compression
- [ ] MCP server
- [ ] Electron desktop app

---

**Nexus AI** — Built for developers who want power without complexity.
