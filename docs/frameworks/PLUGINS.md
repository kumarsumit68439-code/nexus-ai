---
title: "NexusAI CLI Plugin System"
version: 3.8.40
lastUpdated: 2026-06-28
---

# NexusAI CLI Plugin System

Extend the `nexusai` CLI without modifying its core. Plugins follow the `nexusai-cmd-*` naming convention, similar to `gh extension` or `kubectl plugin`.

## Quick start

```bash
# Install a plugin from npm
nexusai plugin install stripe

# Install a local plugin in development
nexusai plugin install ./my-plugin

# List installed plugins
nexusai plugin list

# Scaffold a new plugin
nexusai plugin scaffold myplugin
cd nexusai-cmd-myplugin
nexusai plugin install .
```

## Plugin anatomy

A plugin is an npm package named `nexusai-cmd-<name>` (or `@scope/nexusai-cmd-<name>`).

```
nexusai-cmd-myplugin/
├── package.json     # must have "type": "module" and "main": "index.mjs"
├── index.mjs        # exports register(program, ctx) + optional meta
└── README.md
```

### `package.json`

```json
{
  "name": "nexusai-cmd-myplugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.mjs",
  "engines": { "nexusai": ">=3.8.0" },
  "keywords": ["nexusai-plugin", "nexusai-cmd"]
}
```

### `index.mjs`

```js
export const meta = {
  name: "myplugin",
  version: "0.1.0",
  description: "My plugin for NexusAI",
  nexusaiApi: ">=3.8.0",
};

export function register(program, ctx) {
  program
    .command("myplugin")
    .description(meta.description)
    .option("-n, --name <name>")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      const res = await ctx.apiFetch("/api/combos", {
        baseUrl: gOpts.baseUrl,
        apiKey: gOpts.apiKey,
      });
      const data = await res.json();
      ctx.emit(data, gOpts);
    });
}
```

`--base-url`, `--context` and `--api-key` are options of `nexusai`. Do not declare them again in
your command: read them from `cmd.optsWithGlobals()`, as above.

## Plugin context API

The `ctx` object passed to `register(program, ctx)`:

| Property                     | Type             | Description                                        |
| ---------------------------- | ---------------- | -------------------------------------------------- |
| `ctx.apiFetch(path, opts)`   | `async function` | Authenticated fetch to the NexusAI server        |
| `ctx.emit(data, opts)`       | `function`       | Output in table/json/jsonl/csv per `--output` flag |
| `ctx.t(key)`                 | `async function` | i18n translation lookup                            |
| `ctx.withSpinner(label, fn)` | `async function` | Wraps async fn with ora spinner                    |
| `ctx.baseUrl`                | `string`         | Resolved base URL                                  |
| `ctx.apiKey`                 | `string \| null` | API key if provided                                |

## Discovery

Plugins are discovered from:

1. `~/.nexusai/plugins/node_modules/<name>/` — where `nexusai plugin install` puts packages (an npm `--prefix`, not `npm -g`)
2. `~/.nexusai/plugins/<name>/` — hand-copied plugin directories
3. `NEXUSAI_PLUGIN_PATH` env var — custom directory

Symlinked directories (what npm creates for `plugin install ./dir`) are followed.

Both are **CLI-only**. The server-side plugin runtime (the marketplace/`plugin.json`
plugins that run inside the proxy) has its own scanner with its own override,
`NEXUSAI_PLUGINS_DIR` — see
[PLUGIN_MARKETPLACE.md → Plugin directory](./PLUGIN_MARKETPLACE.md#plugin-directory).
Setting one does not affect the other.

Loading errors are caught and printed as warnings — a broken plugin never crashes the CLI.

## Security

Plugins run with the same Node.js process privileges as `nexusai`. Only install plugins from sources you trust. `nexusai plugin install` shows an explicit warning and requires `--yes` or interactive confirmation.

## Publishing

1. Ensure `package.json` has `"keywords": ["nexusai-plugin"]`
2. `npm publish` as normal
3. Users discover via `nexusai plugin search <query>` (searches npm registry)

## Example plugin

See [`examples/nexusai-cmd-hello/`](../../examples/nexusai-cmd-hello/index.mjs) for a minimal working example with `meta` + `register()`.
