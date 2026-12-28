# Nexus AI

**Intelligent AI Gateway** — One endpoint. Multiple providers. Smart auto-fallback.

Inspired by OmniRoute ideas, rebuilt clean and modern as **Nexus AI**.

## Features (v0.3)

- OpenAI-compatible API (`/api/v1/chat/completions` + `/api/v1/models`)
- **12 providers**: OpenAI, Anthropic, Google, Groq, DeepSeek, xAI, Mistral, Together, Fireworks, Perplexity, Cohere, OpenRouter
- Smart **Auto** modes: `auto`, `auto/fast`, `auto/cheap`, `auto/coding`
- Routing strategies: priority, round-robin, cost, latency, random, fill-first
- Circuit breaker + cooldown
- **Real-time streaming** chat UI
- Clean dark Chat UI + Dashboard
- Provider status & free-tier indicators
- Latency tracking + request counter
- Stop generation support

## Quick Start

```bash
git clone https://github.com/kumarsumit68439-code/nexus-ai.git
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

You only need **one** key to start. Auto mode uses whatever is available.

## API Examples

```bash
# Auto routing (streaming)
curl http://localhost:3000/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "auto",
    "messages": [{"role": "user", "content": "Hello Nexus AI!"}],
    "stream": true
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

## Roadmap

- [x] Streaming chat UI
- [x] Request counter
- [ ] Key management UI
- [ ] Persistent chat history
- [ ] Token usage tracking
- [ ] Basic prompt compression
- [ ] MCP server
- [ ] Electron desktop app

---

**Nexus AI** — Built for developers who want power without complexity.
