# 📖 Setup Guide — NexusAI (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Az NexusAI teljes körű beállítási referenciája. A rövid változatért tekintse meg a [README gyorsútmutatóját](../README.md#-quick-start).

## Tartalomjegyzék

- [Telepítési módszerek](#install-methods)
- [CLI-eszköz konfigurálása](#cli-tool-configuration)
- [Protokoll beállítása (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Időtúllépés konfigurálása](#timeout-configuration)
- [Osztott portos mód](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [Eltávolítás](#uninstalling)

---

<a id="install-methods"></a>

## Telepítési módszerek

### npm (ajánlott)

```bash
npm install -g nexusai
nexusai
```

A műszerfal `http://localhost:20128` nál nyílik meg, API alap URL pedig `http://localhost:20128/v1`.

> **npm felhasználók:** Ha az npm arra figyelmeztet, hogy a telepítési szkriptek blokkolva lettek (pl. `nexusai`, `better-sqlite3`), lásd: [Hibaelhárítás — npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g nexusai@latest --allow-build=better-sqlite3 --allow-build=@swc/core
nexusai
```

> **pnpm felhasználók:** a `--allow-build` jelző szükséges a natív build szkriptek engedélyezéséhez `better-sqlite3` és `@swc/core` számára. A `pnpm approve-builds -g` parancs nem támogatott a pnpm v11 globális telepítéseinél.

### Arch Linux (AUR)

```bash
yay -S nexusai-bin
systemctl --user enable --now nexusai.service
```

A [AUR csomag](https://aur.archlinux.org/packages/nexusai-bin) telepíti NexusAI, és rendszeres felhasználói szolgáltatást biztosít.

### Forrásból

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows megjegyzés:** Alapértelmezés szerint NexusAI `%APPDATA%\nexusai` használja, ha a régi `%USERPROFILE%\.nexusai` könyvtár nincs jelen. Állítsa be `DATA_DIR` egy másik adatkönyvtár-hely kiválasztásához.

> **Jegyzet:** `npm install` az első futtatáskor automatikusan generálja `.env` `.env.example` ből. A későbbi telepítések nem írják felül a meglévő `.env`, így a testreszabások megmaradnak. Az újbóli vetéshez törölje `.env`, mielőtt újra futtatná.

### Docker

Tekintse meg a [Docker útmutatót](./DOCKER_GUIDE.md) Docker teljes beállításához, beleértve a Compose profilokat és a Caddy HTTPS.

### Asztali alkalmazás (Electron)

NexusAI egy Electron 41 + elektronépítőre épülő asztali borítót szállít 26.10. Elérhető szkriptek (munkaterület gyökér):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Az asztali telepítők kiadásai GitHub kiadásokhoz csatolva vannak. A teljes Electron mélyrepüléshez (aláírás, IPC bridge, disztribúciók) lásd: [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Fej nélküli szerver (CI/automation)

Felügyelet nélküli beállításokhoz (Docker, Kubernetes, CI) használja:

```bash
nexusai setup --non-interactive
nexusai providers test-batch
```

Az env vars-okkal (`INITIAL_PASSWORD`, `NEXUSAI_WS_BRIDGE_SECRET` stb.) kombinálva ez lehetővé teszi egy teljesen szkriptelhető NexusAI példány felpörgetését.

### CLI Opciók

| Parancs                 | Leírás                                                                   |
| ----------------------- | ------------------------------------------------------------------------ |
| `nexusai`             | Szerver indítása (`PORT=20128`, API és irányítópult ugyanazon a porton)  |
| `nexusai setup`       | Irányított CLI bevezetés a jelszóhoz és az első szolgáltatóhoz           |
| `nexusai doctor`      | Futtassa le a helyi állapotellenőrzéseket a kiszolgáló elindítása nélkül |
| `nexusai providers`   | Fedezze fel, listázza, érvényesítse és tesztelje CLI szolgáltatóit       |
| `nexusai config`      | CLI tool configuration — list, get, set, validate configs                |
| `nexusai status`      | Offline állapot irányítópult — verzió, DB, eszközök, konfiguráció        |
| `nexusai logs`        | Használati naplók streamelése a API (támogatja `--follow`)               |
| `nexusai update`      | Ellenőrizze vagy alkalmazza NexusAI frissítéseket                      |
| `nexusai provider`    | Szolgáltatói kapcsolatok kezelése — add, list, remove, test, default     |
| `nexusai --port 3000` | Állítsa canonical/API portot 3000-re                                     |
| `nexusai --mcp`       | Indítsa el MCP szervert (stdio szállítás)                                |
| `nexusai --no-open`   | Ne nyissa meg automatikusan a böngészőt                                  |
| `nexusai --help`      | Segítség megjelenítése                                                   |

A fej nélküli beállítás jelzőkkel vagy környezeti változókkal írható le:

```bash
nexusai setup --non-interactive --password "$NEXUSAI_PASSWORD"
nexusai setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
nexusai setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Futtassa le a helyi diagnosztikát az irányítópult megnyitása nélkül:

```bash
nexusai doctor
nexusai doctor --json
nexusai doctor --no-liveness
```

Szolgáltatók kezelése SSH vagy szkriptekből az irányítópult megnyitása nélkül:

```bash
nexusai providers available
nexusai providers available --search openai
nexusai providers available --category api-key
nexusai providers list
nexusai providers test <id-or-name>
nexusai providers test-all
nexusai providers validate
```

---

## CLI-eszköz konfigurálása

### 1) Szolgáltatók csatlakoztatása és API-kulcs létrehozása

1. Nyissa meg az Irányítópult → `Providers` oldalt, és csatlakoztasson legalább egy szolgáltatót (OAuth vagy API-kulcs használatával).
2. Nyissa meg az Irányítópult → `Endpoints` oldalt, és hozzon létre egy API-kulcsot.
3. (Nem kötelező) Nyissa meg az Irányítópult → `Combos` oldalt, és állítsa be a tartalék láncot.

### 2) A kódolási eszköz beállítása

```txt
Alap URL:  http://localhost:20128/v1
API-kulcs: [másolja ki az Endpoint oldalról]
Modell:    if/qwen3.8-max-preview (vagy bármilyen szolgáltató-/modell-előtag)
```

Ha a szerkesztője nem tudja elküldeni az `Authorization: Bearer ...` fejlécet, használja helyette a tokent tartalmazó kompatibilitási alap-URL-t:

```txt
Alap URL:          http://localhost:20128/api/v1/vscode/YOUR_KEY/
Modellek URL-je:   http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Csevegés URL-je:   http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama-címkék URL-je: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Működik a Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode és az OpenAI-kompatibilis SDK-k használatával.

#### Automatikus konfigurálás a `setup-*` parancsokkal

Az alap-URL és a kulcs kézi beillesztése helyett hagyja, hogy az NexusAI az élő modellkatalógus alapján létrehozza az egyes eszközök
saját konfigurációját. Eszközönként egy parancs szükséges:

```bash
nexusai setup-codex        # ~/.codex/<name>.config.toml profilok
nexusai setup-claude       # ~/.claude/profiles/<name>/settings.json
nexusai setup-opencode     # ~/.config/opencode/opencode.json (OpenAI-kompatibilis)
nexusai setup-cline        # Cline CLI + VS Code-bővítmény beállításai
nexusai setup-kilo         # Kilo Code
nexusai setup-continue     # ~/.continue/config.yaml (Continue / cn)
nexusai setup-cursor       # kiírja a Cursor alkalmazáson belüli lépéseit
nexusai setup-roo          # Roo Code-importálás + autoImport-mutató
nexusai setup-crush        # ~/.config/crush/crush.json
nexusai setup-zed          # ~/.config/zed/settings.json (openai_compatible)
nexusai setup-goose        # ~/.config/goose/config.yaml
nexusai setup-aider        # ~/.aider.conf.yml
nexusai setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Mindegyik támogatja a `--remote <url> --api-key <key>` kapcsolókat, amelyekkel egy helyi eszköz egy
**távoli** NexusAI használatára konfigurálható, valamint az előnézethez a `--dry-run` kapcsolót. Ha egy CLI-t a megfelelő
beillesztett környezeti változókkal, konfigurációs fájl írása nélkül szeretne elindítani, használja az általános
`nexusai run <target>` indítót (claude, codex, aider, goose, opencode, qwen, gemini);
a korábbi, eszközspecifikus `nexusai launch` (Claude Code) és
`nexusai launch-codex` (Codex) indítók továbbra is elérhetők.

A teljes táblázatért (az egyes parancsok által írt fájlok, minden kapcsoló, helyi és távoli használat, valamint az alap-URL
`/v1` konvenciói) tekintse meg a **[CLI-integrációk](./CLI-INTEGRATIONS.md)** című dokumentumot.

Az egyes eszközök részletes konfigurációjáért (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot és továbbiak) tekintse meg a különálló **[CLI-eszközök útmutatóját](../reference/CLI-TOOLS.md)**.

---

## Protokollbeállítás (MCP + A2A)

### MCP Setup (Model Context Protocol)

Indítsa MCP átvitelt stdio módban:

```bash
nexusai --mcp
```

Javasolt érvényesítési folyamat:

```bash
# 1. Start MCP server
nexusai --mcp

# 2. From your MCP client, call:
nexusai_get_health        # Should return system health
nexusai_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP kliens konfigurációja

**Claude kód:**

Claude kód HTTP keresztül csatlakozik, ami `nexusai --mcp` (stdio) nem indul el. A HTTP szállítás alapértelmezés szerint ki van kapcsolva: először engedélyezze a futó szerveren. Ha a műszerfali bejelentkezés engedélyezett, a hitelesítő adatok nélküli kérés `401` kap, ezért adjon át egy API kulcsot, amely tartalmazza `mcp:connect` (vagy `manage`); a `manage`/`admin` nélküli kulcsnak is szüksége van az egyes eszközök hatókörére (lásd: [MCP Server → MCP tool Scores](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
nexusai mcp enable --transport streamable-http
claude mcp add --transport http nexusai http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Adja hozzá MCP beállításokhoz (stdio, a kulccsal, hogy a hívó félnek legyen fő tagja):

```json
{
  "mcpServers": {
    "nexusai": {
      "command": "nexusai",
      "args": ["--mcp"],
      "env": {
        "NEXUSAI_API_KEY": "your-key",
        "NEXUSAI_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Vagy ha `mcpTransport` `streamable-http` (állítsa `/dashboard/mcp` re vagy `nexusai mcp enable --transport streamable-http`-vel), mutasson a kliens távoli MCP szerver bejegyzésére a `http://localhost:20128/api/mcp/stream`-re.

A kulcs `Authorization: Bearer <api-key>` -ként utazik (lásd: [MCP Server → Távoli hozzáférés](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) távoli gazdagépekhez; a távoli kulcshoz `mcp:connect` és read/write hatókörei szükségesek).

**Teljes MCP dokumentáció:** [MCP szerver README](../../open-sse/mcp-server/README.md) — 110 eszközök, IDE konfigurációk, Python/TS/Go kliensek. Kezelői hivatkozás a tömörítési CCR/dedup eszközökhöz (jelölők, előfeltételek, szerszámonkénti hatókör, visszakeresés oldalszámozása, diagnosztika): [Compression Engines → Előfeltételek / kezelői útmutató](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A beállítás (ügynök-ügynök protokoll)

Az ügynökkártya ellenőrzése:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Feladat küldése:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Teljes A2A dokumentáció:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, készségek, adatfolyam, feladat életciklusa.

---

## Időtúllépési konfiguráció

### Alapvető időtúllépések

A legtöbb telepítésnél csak erre a két változóra van szükség:

| Változó                  | Alapértelmezett érték                 | Rendeltetés                                                                                                                                                                              |
| ------------------------ | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                              | Közös alapérték a külső szolgáltató válaszkezdési időtúllépéséhez, a rejtett Undici-időtúllépésekhez, a TLS-ujjlenyomat-kérésekhez, valamint az API-híd kérés- és proxy-időtúllépéseihez |
| `STREAM_IDLE_TIMEOUT_MS` | örökli a `REQUEST_TIMEOUT_MS` értékét | A streamelési adatblokkok közötti maximális időköz, amelynek letelte után az NexusAI megszakítja az SSE-adatfolyamot                                                                   |

A visszamenőleges kompatibilitás megmarad: a meglévő `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` és más, rétegenkénti időtúllépési változók továbbra is működnek, és felülírják a közös alapértéket.

### Szolgáltatóspecifikus megjegyzések

A Claude Code-kompatibilis külső szolgáltatók (`anthropic-compatible-cc-*`) esetében az NexusAI a feloldott lekérési időtúllépésből származtatja a kimenő `X-Stainless-Timeout` fejlécet, így a szolgáltatói oldali olvasási időtúllépések összhangban maradnak a környezeti konfigurációval.

Harmadik féltől származó, Claude Code-kompatibilis fordított proxyk esetén az NexusAI konzervatív értéken tartja az alapértelmezett `anthropic-beta` beállítást, és ha a `Client Cache Control` értéke `Auto` marad, csak a kliens által megadott `cache_control` jelölőket továbbítja. Kapcsolatonként csak akkor engedélyezze az „Enable redact-thinking beta” kapcsolót, ha a külső szolgáltató kifejezetten megköveteli a kitakart Claude-gondolatmeneti adatfolyamokat.

### Speciális időtúllépés-felülbírálások

| Változó                                  | Alapértelmezett érték                                | Rendeltetés                                                                                   |
| ---------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | örökli a `REQUEST_TIMEOUT_MS` értékét                | A külső szolgáltató válaszkezdési időtúllépése, amely a válaszfejlécek megérkezéséig érvényes |
| `FETCH_HEADERS_TIMEOUT_MS`               | örökli a `FETCH_TIMEOUT_MS` értékét                  | Az Undici időkorlátja a külső szolgáltató válaszfejléceinek fogadására                        |
| `FETCH_BODY_TIMEOUT_MS`                  | örökli a `FETCH_TIMEOUT_MS` értékét                  | Az Undici időkorlátja a külső szolgáltatótól érkező törzsadatblokkok között (a `0` letiltja)  |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                              | Az Undici TCP-kapcsolódási időtúllépése                                                       |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                               | Az Undici inaktív keep-alive socketjének időtúllépése                                         |
| `TLS_CLIENT_TIMEOUT_MS`                  | örökli a `FETCH_TIMEOUT_MS` értékét                  | A `wreq-js` használatával végrehajtott TLS-ujjlenyomat-kérések időtúllépése                   |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | örökli a `REQUEST_TIMEOUT_MS` értékét, vagy `600000` | Az API-portról az irányítópult portjára történő `/v1` proxytovábbítás időtúllépése            |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`           | Az API-híd kiszolgálójára beérkező kérések időtúllépése                                       |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                              | A beérkező fejlécek időtúllépése az API-híd kiszolgálóján                                     |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                               | Keep-alive időtúllépés az API-híd kiszolgálóján                                               |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                                  | A socket inaktivitási időtúllépése az API-híd kiszolgálóján (a `0` letiltja)                  |

> **Megjegyzés:** Streamelési kérések esetén a `FETCH_TIMEOUT_MS` csak a kapcsolat létrehozására, illetve a külső szolgáltató első válaszára való várakozásra vonatkozik. Amint az adatfolyam aktívvá válik, az NexusAI csak tényleges elakadás (`STREAM_IDLE_TIMEOUT_MS`) vagy az Undici törzsadat-inaktivitása (`FETCH_BODY_TIMEOUT_MS`) esetén szakítja meg.

### Fordított proxykkal való kompatibilitás

Ha az NexusAI-ot Nginx, Caddy, Cloudflare vagy más fordított proxy mögött futtatja, győződjön meg arról, hogy a proxy időtúllépései is hosszabbak az NexusAI adatfolyam-/lekérési időtúllépéseinél.

---

## Osztott portos mód

Haladó használati esetekhez (fordított proxy, konténerhálózatok) futtassa az API-t és az irányítópultot külön portokon:

```bash
PORT=20128 DASHBOARD_PORT=20129 nexusai
# API:         http://localhost:20128/v1
# Irányítópult: http://localhost:20129
```

---

## Érvénytelen Linux (xbps-src) sablon

A Void Linux felhasználók számára natív csomagot készíthet a `xbps-src` használatával. Mentse ezt a blokkot `srcpkgs/nexusai/template` néven:

```bash
# Template file for 'nexusai'
pkgname=nexusai
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/kumarsumit68439-code/nexus-ai"
distfiles="https://github.com/kumarsumit68439-code/nexus-ai/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/nexusai.tar.gz "https://github.com/kumarsumit68439-code/nexus-ai/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/nexusai.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_nexusai"
nexusai_homedir="/var/lib/nexusai"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
	local _gyp_arch
	case "$XBPS_TARGET_MACHINE" in
		aarch64*) _gyp_arch=arm64 ;;
		armv7*|armv6*) _gyp_arch=arm ;;
		i686*) _gyp_arch=ia32 ;;
		*) _gyp_arch=x64 ;;
	esac

	NODE_ENV=development npm ci --ignore-scripts
	npm run build
	cp -r .next/static .next/standalone/.next/static
	[ -d public ] && cp -r public .next/standalone/public || true

	local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
	(cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

	local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
	mkdir -p "$_bs3_release"
	cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

	rm -rf .next/standalone/node_modules/@img

	for _mod in pino-abstract-transport split2 process-warning; do
		cp -r "node_modules/$_mod" .next/standalone/node_modules/
	done
}

do_check() {
	npm run test:unit
}

do_install() {
	vmkdir usr/lib/nexusai/.next
	vcopy .next/standalone/. usr/lib/nexusai/.next/standalone

	for _d in \
		.next/standalone/.next/server/app/dashboard \
		.next/standalone/.next/server/app/dashboard/settings \
		.next/standalone/.next/server/app/dashboard/providers; do
		touch "${DESTDIR}/usr/lib/nexusai/${_d}/.keep"
	done

	cat > "${WRKDIR}/nexusai" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/nexusai}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/nexusai/.next/standalone/server.js "$@"
EOF
	vbin "${WRKDIR}/nexusai"
}

post_install() {
	vlicense LICENSE
}
```

---

## Eltávolítás

| Parancs                  | Művelet                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Eltávolítja a rendszeralkalmazást, de **megőrzi az adatbázist és a konfigurációkat** a `~/.nexusai` könyvtárban. |
| `npm run uninstall:full` | Eltávolítja az alkalmazást, ÉS véglegesen **törli az összes konfigurációt, kulcsot és adatbázist**.                |

> Az összes módszer részletes eltávolítási utasításaiért tekintse meg az [UNINSTALL.md](./UNINSTALL.md) fájlt.
