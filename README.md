<div align="center">

![NexusAI v1.0.0 Banner](docs/diagrams/readme-hero.svg)

# NexusAI v1.0.0 — Unified AI Gateway

**Created by [Sumit Jilowa](https://github.com)**

One OpenAI-, Anthropic-, and Gemini-compatible `/v1` endpoint with multi-provider auto-fallback, real-time quota tracking, and token compression.

</div>

---

## Core Features
- **Single `/v1` Endpoint:** Route requests across 541+ AI providers using `model: "auto"`.
- **Smart Auto-Fallback:** Automatically switches to healthy backup providers on rate limits or quota exhaustion.
- **Token Compression:** Built-in RTK + Caveman compression cuts token usage while preserving code and JSON.
- **Premium Animated UI:** Dark glassmorphism dashboard, live usage analytics, and interactive chat playground.

## Quick Start (Localhost / Termux)

```bash
git clone -b nexus-v1 https://github.com
cd nexus-ai
cp .env.example .env
npm install --force --ignore-scripts
NODE_OPTIONS="--max-old-space-size=2048" npx next dev -p 20128 -H 0.0.0.0
```

Open **`http://localhost:20128`** in your browser to open the **NexusAI v1.0.0** dashboard.

## License
MIT License — Copyright (c) 2026 **Sumit Jilowa** (`sumitjilowa34@gmail.com`).
