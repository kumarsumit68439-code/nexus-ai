# Nexus AI

**Intelligent AI Gateway** — One endpoint. Multiple providers. Smart auto-fallback.

Inspired by OmniRoute ideas, rebuilt clean and modern as **Nexus AI**.

## Features (v0.4)

- OpenAI-compatible API (`/api/v1/chat/completions` + `/api/v1/models`)
- **12 providers**: OpenAI, Anthropic, Google, Groq, DeepSeek, xAI, Mistral, Together, Fireworks, Perplexity, Cohere, OpenRouter
- Smart **Auto** modes: `auto`, `auto/fast`, `auto/cheap`, `auto/coding`
- Routing strategies + Circuit breaker
- **Real-time streaming** chat UI + Stop button
- **Key Management UI** (Dashboard se keys add/edit/remove)
- **Token Usage Tracking** (prompt + completion tokens)
- **Chat History** auto-save (localStorage)
- Provider status, free-tier badges, latency

## Quick Start

```bash
git clone https://github.com/kumarsumit68439-code/nexus-ai.git
cd nexus-ai
npm install
cp .env.example .env.local   # optional if you use Dashboard keys
npm run dev
```

- Chat → http://localhost:3000
- Dashboard → http://localhost:3000/dashboard  (keys + usage)

## Adding API Keys

**Option 1 – Dashboard (recommended)**  
Go to `/dashboard` → API Keys section → Add / Update

**Option 2 – Environment**  
```env
GROQ_API_KEY=
DEEPSEEK_API_KEY=
OPENAI_API_KEY=
...
```

Dashboard keys take priority over env.

## API

```bash
curl http://localhost:3000/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello"}],"stream":true}'
```

## License

MIT
