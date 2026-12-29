---
title: "CLI Tools — NexusAI"
version: 3.8.50
lastUpdated: 2026-08-23
---

# CLI Tools — NexusAI

NexusAI integrates with three categories of CLI tools spread across three dedicated dashboard pages:

| Page           | Route                   | Concept                                                                   | Count        |
| -------------- | ----------------------- | ------------------------------------------------------------------------- | ------------ |
| **CLI Code's** | `/dashboard/cli-code`   | Coding tools you point at NexusAI (Client → CLI → NexusAI → Provider) | 25           |
| **CLI Agents** | `/dashboard/cli-agents` | Autonomous agents you point at NexusAI (same flow, broader scope)       | 11           |
| **ACP Agents** | `/dashboard/acp-agents` | CLIs that NexusAI spawns as backend via stdio/ACP (reverse flow)        | see registry |

Legacy routes redirect via 308: `/dashboard/cli-tools` → `/dashboard/cli-code`, `/dashboard/agents` → `/dashboard/acp-agents`.

---

## How It Works

```
CLI Code's / CLI Agents (consumption flow):
Claude / Codex / OpenCode / Cline / KiloCode / Continue / Hermes Agent / Goose / ...
           │
           ▼  (all point to NexusAI)
    http://YOUR_SERVER:20128/v1
           │
           ▼  (NexusAI routes to the right provider)
    Anthropic / OpenAI / Gemini / DeepSeek / Groq / Mistral / ...

ACP Agents (reverse spawn flow):
    Client request → NexusAI → spawns CLI via stdio/ACP → response
```

**Benefits:**

- One API key to manage all tools
- Cost tracking across all CLIs in the dashboard
- Model switching without reconfiguring every tool
- Works locally and on remote servers (VPS, Docker, Akamai, Cloudflare Tunnel)

---

## Auto-configure with `setup-*`

You do not have to write each tool's config by hand. NexusAI ships a `setup-*`
command per supported CLI that reads the **live** model catalog from a running
NexusAI (local or remote) and writes the tool's own config on your machine:

```bash
nexusai setup-codex        nexusai setup-claude       nexusai setup-opencode
nexusai setup-cline        nexusai setup-kilo         nexusai setup-continue
nexusai setup-cursor       nexusai setup-roo          nexusai setup-crush
nexusai setup-goose        nexusai setup-qwen         nexusai setup-aider
nexusai setup-5dive        nexusai setup-zed          nexusai setup-whycodes
nexusai setup-omp
```

Each accepts `--remote <url> --api-key <key>` (configure a local tool against a
remote NexusAI), `--dry-run` (preview without writing), and `--port`. Tools
without model auto-discovery (Cline, Kilo, Roo, Goose, Aider, Qwen, 5dive, WhyCodes) take
`--model <id>` (and `--yes` for non-interactive runs). `setup-5dive` is the one
recipe that does not write under `$HOME`: it configures a 5dive agent fleet by
writing a root-owned auth profile on the fleet host, so it re-execs through `sudo`
and has no remote mode of its own. To launch a CLI with the
right env injected and no config written at all, use the generic
`nexusai run <target>` launcher (claude, codex, aider, goose, opencode, qwen,
gemini, whycodes, omp — targets and aliases come from `bin/cli/cli-manifest.mjs`); the legacy
per-tool launchers `nexusai launch` (Claude Code) and `nexusai launch-codex`
(Codex) remain available. Gemini CLI is launch-only: it is an `nexusai run`
target but has no `setup-*`/`configure` recipe.

> **Full reference:** the master table — what each command writes, every flag,
> local vs remote, and which tools want a `/v1` suffix — lives in
> **[CLI Integrations](../guides/CLI-INTEGRATIONS.md)**.

### Running these inside a container

A `setup-*` command executed inside the NexusAI container writes into the
container's own home, which no host CLI reads and which disappears with the
container. NexusAI detects that and exits `2` with instructions rather than
writing. Two supported ways forward — install the CLI on the host and
`nexusai connect` to the container, or bind-mount the config dirs and set
`CLI_CONFIG_HOME` (the compose `host` profile). Every `setup-*` command, plus
`nexusai configure` and `nexusai config set`, accepts
`--allow-container-write` when configuring the container's own CLIs is what you
actually meant; `NEXUSAI_ALLOW_CONTAINER_CONFIG_WRITE=true` does the same for
the server. See
[Docker Guide → Configuring host CLI tools](../guides/DOCKER_GUIDE.md#configuring-host-cli-tools-when-nexusai-runs-in-docker).

The dashboard's **apply endpoint** (`POST /api/cli-tools/apply`) enforces the
same guard: in a container, a write whose target is not bind-mounted from the
host answers **`422`** with `containerEphemeralTarget: true`, the safe error
text and — for the tools with a host recipe (claude, codex, opencode, cline,
kilo, continue) — a `hostSetupCommand` (e.g. `nexusai setup-opencode`) to run
on the host instead; nothing is written. `dryRun: true` keeps working in container
mode and returns a redacted preview + target path without touching disk. Preview
content is not a credential-bearing configuration to copy or import. Apply with
the original tool/base URL/API key/model inputs on the host, or use the indicated
host-side setup command. See [CLI configuration security](../security/CLI-CONFIGURATION.md)
for the preview header and request contract. This behavior is
intentional and regression-guarded by
`tests/unit/api/cli-tools/apply-container-guard.test.ts` — never "fix" a 422
by removing the guard.

---

## Source of Truth

The unified catalog lives in `src/shared/constants/cliTools.ts` as `CLI_TOOLS: Record<string, CliCatalogEntry>`.

Each entry has these fields (defined in `src/shared/schemas/cliCatalog.ts`):

| Field                                           | Type                                                         | Description                                            |
| ----------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------ |
| `category`                                      | `"code" \| "agent"`                                          | Which page the tool appears on                         |
| `vendor`                                        | `string`                                                     | Tool origin ("Anthropic", "OSS (P. Gauthier)")         |
| `acpSpawnable`                                  | `boolean`                                                    | Also usable as an ACP Agent (badge shown)              |
| `baseUrlSupport`                                | `"full" \| "partial" \| "none"`                              | Custom endpoint support level. `"none"` = MITM backlog |
| `configType`                                    | `"env" \| "custom" \| "guide" \| "custom-builder" \| "mitm"` | Configuration mechanism                                |
| `id`, `name`, `color`, `description`, `docsUrl` | standard                                                     | Core display fields                                    |

Entries with `baseUrlSupport: "none"` are **not shown** in the dashboard pages — they are registered in the MITM backlog for plan 11 (see `_tasks/features-v3.8.6/refactorpages/_orchestration/_plan11-mitm-backlog.md`).

### Capability tiers (cataloged × detectable × configurable × launchable)

Not every cataloged tool is detectable, configurable or launchable. Each tier has one
declaring source, and a drift test keeps them aligned:

| Tier             | Meaning                                                            | Declared in                                                       |
| ---------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| **Cataloged**    | Appears in the dashboard catalog (name, vendor, docs, config type) | `src/shared/constants/cliTools.ts` (`CLI_TOOLS`)                  |
| **Detectable**   | Binary/config detection, health checks, config paths               | `src/shared/services/cliRuntime.ts` (`CLI_TOOLS` runtime catalog) |
| **Configurable** | Supported by `nexusai configure <cli>` (setup recipe exists)     | `bin/cli/cli-manifest.mjs` (`configure: true`)                    |
| **Launchable**   | Supported by `nexusai run <target>` (env/args injection defined) | `bin/cli/cli-manifest.mjs` (`run: true`)                          |

`bin/cli/cli-manifest.mjs` is the canonical executable manifest for the CLI command
surfaces: `run`, `configure` and the shell-completion generators all derive their
target lists, alias resolution (for example `kilocode`/`kilo-code`/`kilo_cli` → `kilo`)
and `--model` flag wiring from it. The drift guard
`tests/unit/cli/cli-manifest-drift.test.ts` asserts that the manifest, the runtime
catalog, the UI catalog and every consumer surface stay in sync — a target added to
one surface without the others fails the suite instead of drifting silently.

---

## 1. CLI Code's Catalog (30 tools)

All tools that appear in `/dashboard/cli-code`. Those with `baseUrlSupport: none` are wired through MITM or a manual guide instead of a custom base URL:

| id           | name                    | vendor              | baseUrlSupport | configType     | acpSpawnable |
| ------------ | ----------------------- | ------------------- | -------------- | -------------- | ------------ |
| claude       | Claude Code             | Anthropic           | full           | env            | true         |
| codex        | OpenAI Codex CLI        | OpenAI              | full           | custom         | true         |
| zcode        | ZCode (GLM Coding Plan) | Z.ai                | none           | custom         | false        |
| cline        | Cline                   | OSS (ex-Claude Dev) | full           | custom         | true         |
| kilo         | Kilo Code               | Kilo-Org            | full           | custom         | false        |
| roo          | Roo Code                | Roo (OSS)           | full           | guide          | false        |
| continue     | Continue                | continue.dev        | full           | guide          | false        |
| aider        | Aider                   | OSS (P. Gauthier)   | full           | guide          | true         |
| forge        | ForgeCode               | Antinomy HQ         | full           | custom         | true         |
| jcode        | jcode                   | 1jehuang (OSS)      | full           | custom         | false        |
| deepseek-tui | DeepSeek TUI            | Hunter Bown (OSS)   | full           | custom         | false        |
| codewhale    | CodeWhale               | Hmbown (OSS)        | full           | custom         | false        |
| opencode     | OpenCode                | Anomaly (ex-SST)    | full           | guide          | true         |
| droid        | Factory Droid           | Factory AI          | partial        | guide          | false        |
| copilot      | GitHub Copilot CLI      | GitHub/MS           | full           | custom         | false        |
| cursor-cli   | Cursor CLI              | Anysphere           | partial        | guide          | true         |
| smelt        | Smelt                   | leonardcser (OSS)   | full           | custom         | false        |
| pi           | Pi (pi-coding-agent)    | M. Zechner (OSS)    | full           | custom         | false        |
| grok-build   | Grok Build              | xAI                 | full           | custom         | false        |
| crush        | Crush                   | OSS (Charm)         | full           | custom         | false        |
| qwen         | Qwen Code               | Alibaba             | full           | guide          | true         |
| openclaude   | OpenClaude              | Gitlawb (OSS)       | full           | guide          | false        |
| atomcode     | AtomCode                | AtomGit (OSS)       | full           | guide          | false        |
| mistral-vibe | Mistral Vibe CLI        | Mistral AI          | full           | custom         | true         |
| zed          | Zed                     | Zed Industries      | full           | guide          | false        |
| cursor       | Cursor                  | Anysphere           | none           | guide          | false        |
| antigravity  | Antigravity             | Google              | none           | mitm           | false        |
| hermes       | Hermes                  | Nous Research       | none           | guide          | false        |
| kiro         | Kiro AI                 | Amazon              | none           | mitm           | false        |
| custom       | Custom CLI              | —                   | full           | custom-builder | false        |

Tools with `baseUrlSupport: "partial"` show a badge "⚠ Base URL parcial" in the dashboard card.

---

## 2. CLI Agents Catalog (11 tools)

Autonomous agents that appear in `/dashboard/cli-agents`:

| id           | name             | vendor                   | baseUrlSupport | acpSpawnable |
| ------------ | ---------------- | ------------------------ | -------------- | ------------ |
| hermes-agent | Hermes Agent     | Nous Research            | full           | false        |
| openclaw     | OpenClaw         | OSS (P. Steinberger)     | full           | true         |
| goose        | Goose            | Block / Linux Foundation | full           | true         |
| interpreter  | Open Interpreter | OSS                      | full           | true         |
| warp         | Warp AI          | Warp Inc.                | partial        | true         |
| agent-deck   | Agent Deck       | asheshgoplani (OSS)      | full           | false        |
| omp          | Oh My Pi         | OSS                      | full           | true         |
| letta        | Letta CLI        | Letta                    | full           | false        |
| prime-agent  | Prime Agent      | Prime Intellect (OSS)    | full           | false        |
| 5dive        | 5dive            | OSS (5dive-ai)           | full           | false        |
| whycodes     | WhyCodes         | Why Corporation          | full           | false        |

---

## 3. ACP Agents (/dashboard/acp-agents)

This page (renamed from `/dashboard/agents`) shows CLIs that NexusAI can **spawn** as backend execution engines via stdio/ACP protocol. The catalog is maintained separately in `src/lib/acp/registry.ts` and is **not** the same as `CLI_TOOLS`.

---

## 4. MITM Backlog (not shown in dashboard)

The following CLIs do not support custom base URL natively and are **not listed** in CLI Code's or CLI Agents pages. They are candidates for MITM interception in plan 11:

| CLI                 | Reason                                                     |
| ------------------- | ---------------------------------------------------------- |
| windsurf            | BYOK limited to select Claude models + corporate URL/token |
| amp                 | Closed ecosystem (Sourcegraph)                             |
| amazon-q / kiro-cli | AWS SSO auth, no custom URL                                |
| cowork              | Anthropic Desktop, no configurable endpoint                |

See `_tasks/features-v3.8.6/refactorpages/_orchestration/_plan11-mitm-backlog.md` for the full cross-reference.

---

## 5. Batch Detection API

All tool detection is aggregated via a single endpoint:

**`GET /api/cli-tools/all-statuses`**

- Auth: `requireCliToolsAuth(request)` (same as other `/api/cli-tools/` routes)
- Returns: `Record<toolId, ToolBatchStatus>` (type: `src/shared/types/cliBatchStatus.ts`)
- Strategy: `Promise.all` over all tools, 5s timeout per tool
- Cache: in-memory LRU indexed by config file `mtime`. Cache invalidated when mtime changes. Reset on server restart.

Response shape per tool:

```ts
interface ToolBatchStatus {
  detection: {
    installed: boolean;
    runnable: boolean;
    version?: string;
    command?: string;
    commandPath?: string;
    reason?: string;
  };
  config: {
    status: "configured" | "not_configured" | "not_installed" | "unknown" | "other";
    endpoint?: string | null;
    lastConfiguredAt?: string | null;
  };
  error?: string; // sanitized, no stack traces
}
```

---

## 6. Settings Handlers for New Tools

New tools with `configType: "custom"` have dedicated settings API routes:

| Route                                       | Tool                                                               |
| ------------------------------------------- | ------------------------------------------------------------------ |
| `POST /api/cli-tools/forge-settings`        | ForgeCode (.forge.toml)                                            |
| `POST /api/cli-tools/jcode-settings`        | jcode (--base-url flag)                                            |
| `POST /api/cli-tools/deepseek-tui-settings` | DeepSeek TUI (OPENAI_BASE_URL, legacy)                             |
| `POST /api/cli-tools/codewhale-settings`    | CodeWhale (OPENAI_BASE_URL, primary + legacy `~/.deepseek` sync)   |
| `POST /api/cli-tools/smelt-settings`        | Smelt                                                              |
| `POST /api/cli-tools/pi-settings`           | Pi coding agent (`~/.pi/agent/models.json`, `providers.nexusai`) |
| `POST /api/cli-tools/grok-build-settings`   | Grok Build (~/.grok/config.toml, `[model.nexusai]`)              |
| `POST /api/cli-tools/qwen-settings`         | Qwen Code (`~/.qwen/settings.json` + dedicated `.env` key)         |

All routes use `sanitizeErrorMessage()` for error responses (Hard Rule #12).

---

## 7. Dashboard Pages Architecture

### CLI Code's (`/dashboard/cli-code`)

- `src/app/(dashboard)/dashboard/cli-code/page.tsx` — server component
- `src/app/(dashboard)/dashboard/cli-code/CliCodePageClient.tsx` — client grid
- `src/app/(dashboard)/dashboard/cli-code/[id]/page.tsx` — tool detail page
- `src/app/(dashboard)/dashboard/cli-code/components/` — 12 specialized tool cards + `ToolDetailClient.tsx`

### CLI Agents (`/dashboard/cli-agents`)

- `src/app/(dashboard)/dashboard/cli-agents/page.tsx` — server component
- `src/app/(dashboard)/dashboard/cli-agents/CliAgentsPageClient.tsx` — client grid
- `src/app/(dashboard)/dashboard/cli-agents/[id]/page.tsx` — reuses `ToolDetailClient`

### ACP Agents (`/dashboard/acp-agents`)

- `src/app/(dashboard)/dashboard/acp-agents/page.tsx` — server component (moved from `agents/`)

### Shared UI Components (`src/shared/components/cli/`)

| File                    | Purpose                                           |
| ----------------------- | ------------------------------------------------- |
| `CliToolCard.tsx`       | Smart status card (detection + config + endpoint) |
| `CliConceptCard.tsx`    | Per-page concept explanation card                 |
| `CliComparisonCard.tsx` | Three-column comparison across CLI types          |
| `BaseUrlSelect.tsx`     | Endpoint dropdown (Local/Cloud/Custom)            |
| `ApiKeySelect.tsx`      | API key selector                                  |
| `ManualConfigModal.tsx` | Copiable config snippet modal                     |

### Shared Hook (`src/shared/hooks/cli/`)

| File                      | Purpose                                                              |
| ------------------------- | -------------------------------------------------------------------- |
| `useToolBatchStatuses.ts` | Fetches `/api/cli-tools/all-statuses`, manages loading/refresh state |

---

## 8. i18n

New namespaces added in plan 14 F9:

| Namespace   | Purpose                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| `cliCommon` | Shared strings (card labels, concept/comparison texts, detail page labels) |
| `cliCode`   | CLI Code's page strings                                                    |
| `cliAgents` | CLI Agents page strings                                                    |
| `acpAgents` | ACP Agents page strings                                                    |

Full PT-BR and EN translations are provided. 39 other locales fall back to EN automatically via namespace-level merge in `src/i18n/request.ts`.

---

## 9. Quick Start

### Step 1 — Get an NexusAI API Key

1. Open `/dashboard/api-manager` → **Create API Key**
2. Give it a name (e.g. `cli-tools`) and select all permissions
3. Copy the key — you'll need it for every CLI below

> Your key looks like: `sk-xxxxxxxxxxxxxxxx-xxxxxxxxx`

---

### Step 2 — Install CLI Tools

All npm-based tools require Node.js 22.22.2+ or 24.x:

```bash
# Claude Code (Anthropic)
npm install -g @anthropic-ai/claude-code

# OpenAI Codex
npm install -g @openai/codex

# OpenCode
npm install -g opencode-ai

# Cline
npm install -g cline

# KiloCode
npm install -g kilocode

# Qwen Code
npm install -g @qwen-code/qwen-code

# Google Gemini CLI (launchable via `nexusai run gemini` → /v1beta surface)
npm install -g @google/gemini-cli

# Aider
pip install aider-chat

# Smelt
cargo install smelt  # Rust-based

# Pi coding agent
npm install -g --ignore-scripts @earendil-works/pi-coding-agent

# Oh My Pi (omp)
npm install -g @oh-my-pi/pi-coding-agent

# jcode
# see https://github.com/1jehuang/jcode for install
```

---

### Step 3 — Configure via Dashboard

1. Go to `http://localhost:20128/dashboard/cli-code`
2. Find your tool in the grid
3. Click the card to open the tool detail page
4. Select your API key and base URL
5. Click **Apply Config** or copy the manual config snippet

---

### Step 4 — Set Global Environment Variables

```bash
# NexusAI Universal Endpoint
export OPENAI_BASE_URL="http://localhost:20128/v1"
export OPENAI_API_KEY="sk-your-nexusai-key"
export ANTHROPIC_BASE_URL="http://localhost:20128"
export ANTHROPIC_AUTH_TOKEN="sk-your-nexusai-key"
# Gemini CLI reads GOOGLE_GEMINI_BASE_URL at the ROOT (its SDK appends /v1beta/... itself)
export GOOGLE_GEMINI_BASE_URL="http://localhost:20128"
export GEMINI_API_KEY="sk-your-nexusai-key"
```

> For a **remote server** replace `localhost:20128` with the server IP or domain,
> e.g. `http://<your-server-ip>:20128`.

---

### Step 4 — Configure Each Tool

#### Claude Code

```bash
# Create ~/.claude/settings.json:
mkdir -p ~/.claude && cat > ~/.claude/settings.json << EOF
{
  "env": {
    "ANTHROPIC_BASE_URL": "http://localhost:20128",
    "ANTHROPIC_AUTH_TOKEN": "sk-your-nexusai-key"
  }
}
EOF
```

Use the unified Anthropic gateway root for Claude Code. Do not append `/v1` here.

**Test:** `claude "say hello"`

---

#### OpenAI Codex

Modern Codex (v0.137+) reads `~/.codex/config.toml` only — the old
`config.yaml` belongs to the legacy npm CLI and is silently ignored. The API
key stays in the `NEXUSAI_API_KEY` environment variable (`env_key`), never
inside the file:

```bash
mkdir -p ~/.codex && cat > ~/.codex/config.toml << EOF
model_provider = "nexusai"

[model_providers.nexusai]
name                 = "NexusAI"
base_url             = "http://localhost:20128/v1"
env_key              = "NEXUSAI_API_KEY"
requires_openai_auth = false
EOF
export NEXUSAI_API_KEY="sk-your-nexusai-key"
```

Full reference (profiles, `wire_api`, context windows): [CODEX-CLI-CONFIGURATION.md](../guides/CODEX-CLI-CONFIGURATION.md).

**Test:** `codex "what is 2+2?"`

---

#### OpenCode

```bash
mkdir -p ~/.config/opencode && cat > ~/.config/opencode/opencode.json << EOF
{
  "\$schema": "https://opencode.ai/config.json",
  "provider": {
    "nexusai": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "NexusAI",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "sk-your-nexusai-key"
      },
      "models": {
        "claude-sonnet-4-5": { "name": "claude-sonnet-4-5" },
        "claude-sonnet-4-5-thinking": { "name": "claude-sonnet-4-5-thinking" },
        "gemini-3-flash": { "name": "gemini-3-flash" }
      }
    }
  }
}
EOF
```

**Test:** `opencode`

> Use `opencode run "your prompt" --model nexusai/claude-sonnet-4-5-thinking --variant high`
> to send thinking variants.

---

#### Oh My Pi (omp)

[Oh My Pi](https://github.com/can1357/oh-my-pi) is a terminal coding agent that
reads custom OpenAI-compatible providers from `~/.omp/agent/models.yml`. The
automated recipe is `nexusai setup-omp` (also reachable as
`nexusai configure omp`, which adds a per-role model picker first). It writes
two files under `~/.omp/agent/`:

- `models.yml` — a `providers.nexusai` block with `api: openai-completions`,
  `baseUrl` including `/v1`, `authHeader: true`, `apiKey: NEXUSAI_API_KEY`
  (the environment-variable NAME — the key value never lands on disk) and a
  structured discovery configuration, so catalog models appear automatically.
  Existing providers are preserved, a legacy `models.json` is migrated to
  `models.yml` (never clobbered), and an unparseable `models.yml` is refused
  rather than overwritten.
- `config.yml` — optional `modelRoles` merge. Only the roles you select are
  written; unselected roles and unrelated settings keys stay untouched.

**Install** (pick one; official methods from [oh-my-pi](https://github.com/can1357/oh-my-pi)):

```bash
# macOS / Linux
curl -fsSL https://omp.sh/install | sh

# Homebrew
brew install can1357/tap/omp

# bun (recommended) or npm
bun install -g @oh-my-pi/pi-coding-agent
npm install -g @oh-my-pi/pi-coding-agent

# Windows (PowerShell)
irm https://omp.sh/install.ps1 | iex
```

The ten roles and how to pin each (values are `nexusai/<id>` with an optional
`:thinking` suffix; `@alias` references are accepted and quoted in the YAML):

| Role      | Pin it with                            |
| --------- | -------------------------------------- |
| `default` | `--model <id>` (or `--role default=…`) |
| `smol`    | `--role smol=<id>`                     |
| `slow`    | `--role slow=<id>`                     |
| `vision`  | `--role vision=<id>`                   |
| `plan`    | `--role plan=<id>`                     |
| `memory`  | `--role memory=<id>`                   |
| `commit`  | `--role commit=<id>`                   |
| `tiny`    | `--role tiny=<id>`                     |
| `task`    | `--role task=<id>`                     |
| `advisor` | `--role advisor=<id>`                  |

`--roles-all` assigns the `--model` selection to every role in a single pass.
`--dry-run` previews both files without writing; a timestamped backup of
`models.yml` (and of `config.yml` when roles are merged into it) is written before every
overwrite (`--no-backup` opts out).

**Verify:**

```bash
nexusai setup-omp --dry-run --model <id>          # preview, writes nothing
omp models nexusai                                # list discovered NexusAI models
```

**Test:** `omp -p "reply with the single word OK"` (or
`nexusai run omp --model glm/glm-5.2 -- -p "reply OK"` for a no-write launch
against a throwaway isolated OMP home).

**Troubleshooting:**

- **Silent fallback:** if `models.yml` is invalid, omp keeps its built-in
  providers without an error — run `omp models nexusai`; an empty list means
  the NexusAI provider was not loaded. Re-run `nexusai setup-omp` to repair.
- `nexusai run omp` writes nothing durable: it materializes a temporary
  isolated OMP home (removed on exit) and scrubs conflicting `OPENAI_*` /
  `ANTHROPIC_*` variables from the child environment.
- **What omp sees:** discovery mirrors NexusAI's `/v1/models` one-to-one, so
  the `/model` picker lists every model the server enumerates — including
  image/no-auth catalogs and combo aliases. Combos and providers whose catalog
  omits `max_output_tokens` (for example `grok-cli`) show omp's defaults for
  max-out and thinking tiers. Narrow the list with `omp models find <pattern>`
  and pin roles explicitly; a curated `models:` override per provider is still
  honoured if you add one by hand.

---

#### Pi Coding Agent

Install the official Pi Coding Agent package with `npm install -g --ignore-scripts
@earendil-works/pi-coding-agent`. Pi reads custom providers from
`~/.pi/agent/models.json`; set `PI_CODING_AGENT_DIR` to move the whole agent directory.
The dashboard follows that override. Pi does not discover models from custom endpoints,
so NexusAI writes the selected model in `models[]` using Pi's `openai-completions` API
and the NexusAI OpenAI-compatible `/v1` endpoint.

In **CLI Tools → Pi**, choose an endpoint, API key, and model, review the provider preview,
then apply. The preview is a provider fragment: merge `providers.nexusai` into your
existing `models.json` when configuring Pi manually so other providers and settings remain
intact.

```json
{
  "$schema": "https://pi.dev/schemas/models.schema.json",
  "providers": {
    "nexusai": {
      "baseUrl": "http://localhost:20128/v1",
      "api": "openai-completions",
      "apiKey": "sk-your-nexusai-key",
      "nexusaiManaged": true,
      "models": [{ "id": "auto/best-coding", "name": "auto/best-coding" }]
    }
  }
}
```

Pi reloads `models.json` when you open `/model`. Test the configured route with the
provider id and model id you selected:

```bash
pi --provider nexusai --model auto/best-coding --print "Reply with a short greeting."
```

References: [Pi models and custom providers](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md),
[Pi environment variables](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/environment-variables.md),
[Pi install instructions](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/README.md).

---

#### Cline (CLI or VS Code)

**CLI mode:**

```bash
mkdir -p ~/.cline/data && cat > ~/.cline/data/globalState.json << EOF
{
  "apiProvider": "openai",
  "openAiBaseUrl": "http://localhost:20128/v1",
  "openAiApiKey": "sk-your-nexusai-key"
}
EOF
```

**VS Code mode:**
Cline extension settings → API Provider: `OpenAI Compatible` → Base URL: `http://localhost:20128/v1`

Or use the NexusAI dashboard → **CLI Tools → Cline → Apply Config**.

---

#### KiloCode (CLI or VS Code)

**CLI mode:**

```bash
kilocode --api-base http://localhost:20128/v1 --api-key sk-your-nexusai-key
```

**VS Code settings:**

```json
{
  "kilo-code.openAiBaseUrl": "http://localhost:20128/v1",
  "kilo-code.apiKey": "sk-your-nexusai-key"
}
```

Or use the NexusAI dashboard → **CLI Tools → KiloCode → Apply Config**.

---

#### Continue (VS Code Extension)

Edit `~/.continue/config.yaml`:

```yaml
models:
  - name: NexusAI
    provider: openai
    model: auto
    apiBase: http://localhost:20128/v1
    apiKey: sk-your-nexusai-key
    default: true
```

Restart VS Code after editing.

---

#### VS Code Insiders (`chatLanguageModels.json`)

Use this when VS Code Insiders is configured for custom endpoint models and you want NexusAI to work without a custom header field.

**Recommended location:**

- Linux: `~/.config/Code - Insiders/User/chatLanguageModels.json`
- Windows: `%APPDATA%/Code - Insiders/User/chatLanguageModels.json`

**Example using the tokenized NexusAI alias:**

```json
[
  {
    "vendor": "customendpoint",
    "id": "auto",
    "name": "NexusAI Auto",
    "family": "gpt-4",
    "version": "1.0.0",
    "url": "http://localhost:20128/api/v1/vscode/sk-your-nexusai-key/chat/completions",
    "modelsUrl": "http://localhost:20128/api/v1/vscode/sk-your-nexusai-key/models",
    "requestFormat": "openai-chat-completions",
    "contextWindow": 256000,
    "maxOutputTokens": 32768,
    "auth": {
      "type": "none"
    }
  }
]
```

**Notes:**

- Replace `sk-your-nexusai-key` with an API key created in NexusAI.
- The `url` field should point to `/api/v1/vscode/{token}/chat/completions`.
- The `modelsUrl` field should point to `/api/v1/vscode/{token}/models`.
- Prefer the normal `/v1` + Bearer header flow when the client supports custom headers.
- URL-embedded tokens are a compatibility fallback and may appear in editor logs or proxy history.

---

#### Kiro CLI (Amazon)

```bash
# Login to your AWS/Kiro account:
kiro-cli login

# The CLI uses its own auth — NexusAI is not needed as backend for Kiro CLI itself.
# Use kiro-cli alongside NexusAI for other tools.
kiro-cli status
```

For the **Kiro IDE** desktop app, use the MITM endpoint exposed by NexusAI
under `/dashboard/cli-tools → Kiro`.

---

## 10. Internal NexusAI CLI

The `nexusai` binary provides commands for server lifecycle, setup, diagnostics, and provider management. Entry point: `bin/nexusai.mjs`.

```bash
nexusai                              # Start server (default port 20128)
nexusai setup                        # Interactive setup wizard
nexusai doctor                       # Check config, DB, ports, runtime
nexusai providers list               # Configured provider connections
nexusai providers test-all           # Test every active connection
nexusai reset-password               # Reset the admin password
nexusai logs                         # Stream request logs
nexusai health                       # Detailed health (breakers, cache, memory)
nexusai --version                    # Print version
nexusai --help                       # Show all commands
```

### Setup & Initialization

```bash
nexusai setup                        # Interactive setup wizard
nexusai setup --non-interactive      # CI/automation mode (reads env vars + flags)
nexusai setup --password '<value>'   # Set admin password directly
nexusai setup --add-provider \
  --provider openai \
  --api-key '<value>' \
  --test-provider                      # Add and test a provider in one shot
```

Recognized environment variables for non-interactive setup:

| Var                 | Purpose                                                        |
| ------------------- | -------------------------------------------------------------- |
| `NEXUSAI_API_KEY` | Provider API key (bound to `--api-key` via Commander `.env()`) |
| `DATA_DIR`          | Override the NexusAI data directory                          |

All other non-interactive inputs are passed as flags, not environment variables:
`--password`, `--provider`, `--provider-name`, `--provider-base-url`, `--default-model`
(see the `nexusai setup` options above).

### Diagnostics

```bash
nexusai doctor                       # Check config, DB, ports, runtime, memory, liveness
nexusai doctor --json                # Machine-readable JSON
nexusai doctor --no-liveness         # Skip the HTTP health probe
nexusai doctor --host 0.0.0.0        # Override liveness host
nexusai doctor --liveness-url <url>  # Full health endpoint URL override
```

The doctor runs these checks: `Config`, `Database`, `Storage/encryption`,
`Port availability`, `Node runtime`, `Native binary` (better-sqlite3),
`Memory`, and `Server liveness`. It exits non-zero if any check is `fail`.

### Provider Management

```bash
nexusai providers available                       # NexusAI provider catalog
nexusai providers available --search openai       # Filter catalog by id/name/alias/category
nexusai providers available --category api-key    # Filter by category (api-key, oauth, free, ...)
nexusai providers available --json                # Machine-readable JSON

nexusai providers list                            # Configured provider connections
nexusai providers list --json

nexusai providers test <id|name>                  # Test one configured connection
nexusai providers test-all                        # Test every active connection
nexusai providers validate                        # Local-only structural validation
nexusai providers add <provider> --credential-env PROVIDER_KEY
nexusai providers import ./providers.json --dry-run --json
nexusai providers auth <provider>                 # Existing OAuth flow
nexusai providers edit <id|name> --default-model <model>
nexusai providers remove <id|name> --yes
```

`providers add/import/auth/edit/remove` are API-first and therefore work against
the active local or remote context. Credential input should use
`--credential-stdin` or `--credential-env`; `--dry-run --json` reports only
redacted presence/shape. `providers available` reads the NexusAI catalog;
`providers list/test/test-all/validate` read this machine's database and do not
require the server to be running. For a remote server, see
[Commands that stay on your machine](../guides/REMOTE-MODE.md#commands-that-stay-on-your-machine).

For a custom OpenAI-compatible or Anthropic-compatible node, attach credentials to
the node ID returned by `nexusai nodes add`, using `nexusai keys add "$NODE_ID" --stdin`.
This requires a running server and management authentication for the active context.
The CLI uses `POST /api/providers`, which validates the node and copies its endpoint
settings into the connection. A missing node, authorization failure, or unavailable
server returns an error without creating a local fallback credential.

`nodes add --base-url` sets the node endpoint; it is distinct from the server address
in `NEXUSAI_BASE_URL`. For OpenAPI files, use
`nexusai openapi dump --format json --out ./openapi.json`; the global `--output`
selects CLI display formatting, not a destination filename.

### Recovery & Reset

```bash
nexusai reset-password                # Reset the admin password (also: nexusai-reset-password)
nexusai reset-encrypted-columns       # Show warning + dry-run for encrypted credential reset
nexusai reset-encrypted-columns --force  # Actually null out encrypted credentials in SQLite
```

### Credential Export (⚠ handle with care)

```bash
nexusai auth export                                 # Show warning + confirmation gate — no DB access
nexusai auth export --force                          # Export ALL connections' DECRYPTED credentials to stdout as JSON
nexusai auth export --force --id <id>                 # Export only the matching connection
nexusai auth export --force --format env               # Emit NEXUSAI_<PROVIDER>_<FIELD>=<value> lines
nexusai auth export --force --out creds.json           # Write to a file (created with 0600 permissions)
```

`auth export` is **local-only** (direct SQLite read, no HTTP route) and intentionally prints/writes
**plaintext** `apiKey`/`accessToken`/`refreshToken`/`idToken` values — that is the feature, not a
bug. Nothing is read from the database, and nothing is decrypted, without `--force`. A stderr
warning banner always prints before any plaintext is emitted. Requires `STORAGE_ENCRYPTION_KEY` to
be set. A field that fails to decrypt (stale key, corrupt ciphertext) is reported as
`<field>DecryptFailed: true` instead of aborting the whole export or leaking the underlying error.

### Other subcommands

These assume a running NexusAI server, unless noted otherwise:

```bash
nexusai status                       # Comprehensive runtime status
nexusai logs                         # Stream request logs (--json, --search, --follow)
nexusai config list                  # Display configured CLI tools
nexusai config disconnect claude     # Point Claude Code back to its own provider; works with NexusAI stopped
nexusai config disconnect codex      # Same for Codex
nexusai config reconnect claude      # Point Claude Code back to NexusAI from the saved settings; works with NexusAI stopped
nexusai config reconnect codex       # Same for Codex

nexusai provider list                # List available providers (alias of providers list)
nexusai provider add                 # Register NexusAI as a provider on a tool
nexusai keys add | list | remove     # Manage API keys
nexusai models [provider]            # List models (--json, --search)
nexusai combo list | switch | create | delete

nexusai backup                       # Snapshot config + DB
nexusai restore                      # Restore from a previous snapshot

nexusai health                       # Detailed health (breakers, cache, memory)
nexusai quota                        # Provider quota usage
nexusai cache                        # Cache status
nexusai cache clear                  # Clear semantic + signature caches

nexusai mcp status | restart         # MCP server status / restart
nexusai a2a status | card            # A2A server status / agent card

nexusai tunnel list | create | stop  # Manage tunnels (cloudflare/tailscale/ngrok)
nexusai env show | get <k> | set <k> <v>  # Inspect / set env vars (temporary)

nexusai test                         # Provider connectivity smoke test
nexusai update                       # Check for updates
nexusai completion                   # Generate shell completion
```

### Common flags

| Flag                | Description                                            |
| ------------------- | ------------------------------------------------------ |
| `--no-open`         | Don't auto-open the browser on start                   |
| `--port <n>`        | Override the API port (default 20128)                  |
| `--mcp`             | Run as MCP server over stdio (for IDEs)                |
| `--non-interactive` | CI mode (no prompts; reads from env/flags)             |
| `--json`            | Machine-readable JSON output (doctor, providers, etc.) |
| `--help`, `-h`      | Show command-specific help                             |
| `--version`, `-v`   | Print the installed version                            |

---

## Available API Endpoints

| Endpoint                   | Description                   | Use For                     |
| -------------------------- | ----------------------------- | --------------------------- |
| `/v1/chat/completions`     | Standard chat (all providers) | All modern tools            |
| `/v1/responses`            | Responses API (OpenAI format) | Codex, agentic workflows    |
| `/v1/completions`          | Legacy text completions       | Older tools using `prompt:` |
| `/v1/embeddings`           | Text embeddings               | RAG, search                 |
| `/v1/images/generations`   | Image generation              | GPT-Image, Flux, etc.       |
| `/v1/audio/speech`         | Text-to-speech                | ElevenLabs, OpenAI TTS      |
| `/v1/audio/transcriptions` | Speech-to-text                | Deepgram, AssemblyAI        |

Ready-to-paste examples with a tokenized NexusAI URL:

```txt
Token example: sk-your-nexusai-api-key

Standard OpenAI base: http://localhost:20128/v1
VS Code models: http://localhost:20128/api/v1/vscode/sk-your-nexusai-api-key/models
VS Code chat: http://localhost:20128/api/v1/vscode/sk-your-nexusai-api-key/chat/completions
VS Code responses: http://localhost:20128/api/v1/vscode/sk-your-nexusai-api-key/responses
Ollama tags: http://localhost:20128/api/v1/vscode/sk-your-nexusai-api-key/api/tags
Ollama chat: http://localhost:20128/api/v1/vscode/sk-your-nexusai-api-key/api/chat
```

---

## Troubleshooting

| Error                                        | Cause                   | Fix                                              |
| -------------------------------------------- | ----------------------- | ------------------------------------------------ |
| `Connection refused`                         | NexusAI not running   | `nexusai serve`                                |
| `401 Unauthorized`                           | Wrong API key           | Check in `/dashboard/api-manager`                |
| `No combo configured`                        | No active routing combo | Set up in `/dashboard/combos`                    |
| CLI shows "not installed"                    | Binary not in PATH      | Check `which <command>`                          |
| Dashboard shows "not detected" after install | Cache stale             | Click "⟳ Refresh detection" in dashboard         |
| Old link `/dashboard/cli-tools`              | Pre-v3.8.6 bookmark     | Auto-redirected to `/dashboard/cli-code` (308)   |
| Old link `/dashboard/agents`                 | Pre-v3.8.6 bookmark     | Auto-redirected to `/dashboard/acp-agents` (308) |

## Manage inference-key policy with the NexusAI CLI

Use an authenticated management context (see [Remote Mode](../guides/REMOTE-MODE.md))
to inspect or update an existing inference key by its ID:

```bash
nexusai --output json keys policy show KEY_ID
nexusai keys policy set KEY_ID --unrestricted
nexusai --output json keys policy show KEY_ID
```

`--unrestricted` is an alias for `--model-access-mode all`. The update clears the
model allowlist. It preserves scopes, connection rules, blocked models, rate limits
and cost limits, so those other controls can still deny a request. An explicit
`--allowed-models ""` also selects `all`; combine it with
`--model-access-mode restricted` to keep a restricted key with no allowed models.
A nonempty comma-separated list selects `restricted` unless explicitly specified.
Contradictory `all` plus a nonempty allowlist is rejected before sending a request.

`--rate-limit 30` sets requests per minute and preserves rules for other time
windows. `--max-cost 5` enables the daily USD cap without changing the weekly cap;
`--max-cost 0` removes the daily cap and preserves the existing usage-limit toggle
and weekly cap. Omitted policy fields remain unchanged. Rate changes read the
current policy first; avoid concurrent edits to the same key's rate-limit array.

Policy commands use authenticated `GET`/`PATCH /api/keys/{id}` and honor the active
context and global `--api-key` option. JSON output contains policy fields only,
without the stored key or its masked representation. An inference-only credential
cannot authorize management changes. A 401/403 requires checking the management
credential and context; it does not establish a local CLI-token or salt failure.
See [CLI Token](../security/CLI_TOKEN.md) for the separate local authentication contract.
