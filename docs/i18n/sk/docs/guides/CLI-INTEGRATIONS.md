# CLI Integrations (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Pre zdieľaný spustiteľný manifest, obmedzené podradené prostredia a trvalé nastavenie Gemini si pozrite [zmluvy o spustení CLI](./CLI-LAUNCH-CONTRACTS.md).

NexusAI dodáva rodinu príkazov `setup-*`, ktoré konfigurujú kódovanie CLI (Codex, Claude Code, OpenCode, Cline, ...) na použitie NexusAI ako jeho backend — takže nástroj hovorí s** jeden** koncový bod a NexusAI smerujú k správnemu poskytovateľovi s automatickým vrátením. Príkazy nastavenia používajú váš aktívny lokálny alebo vzdialený kontext NexusAI a nakonfigurujú nástroj** tvoj** stroj. Recepty založené na katalógu načítavajú modely zo servera; recepty s jedným modelom akceptujú `--model` alebo požiadajú o model ID. Na kľúč API odkazuje premenná prostredia všade tam, kde to nástroj podporuje. Príkazy, ktoré pretrvávajú v súbore miestneho prostredia nástroja, sú uvedené nižšie.

Katalóg a automatizačné príkazy pokrývajú rôzne sady nástrojov:

| Povrch                         | počítať          | Čo to znamená                                                                                                                         |
| ------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Katalóg nástrojov              | 39               | Dokumentované kódovacie nástroje a agenti vrátane manuálnych a IDE integrácií                                                         |
| `nexusai setup-omp`          | Oh My Pi (`omp`) | `~/.omp/agent/models.yml` (`providers.nexusai`, kľúč cez env-var NAME) + voliteľné `modelRoles` zlúčiť do `~/.omp/agent/config.yml` | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup` | Obaja |
| `nexusai run <target>`       | 8                | Spustite adaptéry, ktoré poskytujú cieľový koncový bod, poverenia a model                                                             |
| `nexusai configure <target>` | 12               | Interaktívne konfiguračné recepty podporované príkazmi `setup-*`                                                                      |
| príkazy `setup-*`              | 16               | Registrované príkazy nastavenia vrátane nastavenia editora guided/manual                                                              |

Počty odrážajú [manifest nástroja](../../config/cli-tools-manifest.json) a [register príkazov](../../bin/cli/commands/registry.mjs) k 17. 11. 2026. Položka katalógu neznamená spúšťací adaptér. Úplný inventár nájdete [v katalógu nástrojov CLI](../reference/CLI-TOOLS.md).

K dispozícii je tiež všeobecný spúšťač — `nexusai run <target>` —, ktorý vytvára `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` alebo `omp` s vloženým správnym env, bez toho, aby ste museli písať akúkoľvek konfiguráciu. Ciele a ich aliasy pochádzajú z kanonického manifestu `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`) a `nexusai completion` ponúka rovnaké cieľové slová odvodené z manifestu. `nexusai launch <tool>` spustí podporovaný nástroj na kódovanie s tokenom relácie na spustenie a zoznamom modelov vytvorených z poskytovateľov, ktorých ste pripojili, a automaticky spustí lokálnu bránu, keď žiadna beží (pozri [LAUNCH.md](./LAUNCH.md) ). Staršie spúšťače pre jednotlivé nástroje — `nexusai launch` bez názvu nástroja ( kód Claude ) a `nexusai launch-codex` (Codex) — zostávajú dostupné.

Registrácia poskytovateľa je dostupná v rovnakom kontexte local/remote. Nasledujúce príkazy API-first uchovávajú overenie správy oddelené od poverení poskytovateľa a nikdy nevytlačia poverenie v štruktúrovanom výstupe:

```bash
nexusai providers add glm --credential-env GLM_API_KEY --name work
nexusai providers import ./providers.json --dry-run --json
nexusai providers auth openai
nexusai providers edit <connection-id> --default-model glm/glm-5.2
nexusai providers remove <connection-id> --yes
```

Pre skripty uprednostňujte `--credential-stdin` alebo `--credential-env`; `--credential` sa uchováva na kontrolované miestne použitie. `providers remove` vyžaduje `--yes` na neinteraktívnom termináli a všetkých päť príkazov rešpektuje aktívny kontext alebo globálne možnosti `--base-url`/`--api-key`.

Selektor poskytovateľa odmieta nejednoznačné predpony ID, názvy alebo názvy poskytovateľov; použite úplné pripojenie ID keď sa zhoduje niekoľko pripojení. Príkazy na vytvorenie a úpravu načítajú späť uložené pripojenie a odstránením sa overí, že už nie je čitateľné. Import preskočí existujúci pár provider/name. Importované položky nemôžu prepísať koncový bod správy, kontext alebo poverenia správy dodané do CLI.

Jednorazové, ručne písané základné nastavenie dvoch najbohatších integrácií nájdete v hĺbkových ponoroch pre jednotlivé nástroje:

- [Konfigurácia kódu Claude](./CLAUDE-CODE-CONFIGURATION.md)
- [konfigurácia Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Vzdialený režim](./REMOTE-MODE.md) — prevezmite vzdialený NexusAI (VPS / Tailnet) z vášho notebooku
- [VS kód Copilot chat](./VSCODE-COPILOT.md) — rozšírenie OmniCopilot ; môže tiež spustiť tieto príkazy `setup-*` z editora

---

## Majstrovský stôl

Každý príkaz ctí** aktívny kontext** (nastavte pomocou `nexusai connect`, pozrite si [Remote Mode](./REMOTE-MODE.md) ) alebo explicitné príznaky `--remote <url> --api-key <key>`. "Lokálne verzus vzdialené" nižšie znamená: bez príznakov sa zameriava na `http://localhost:20128`; so `--remote` (alebo aktívnym vzdialeným kontextom) nakonfiguruje tento server ako backend a zapíše konfiguráciu lokálne. Recepty založené na katalógu tiež získavajú modely z tohto servera.

| Príkaz                     | Nástroj                          | Čo píše                                                                                                                                                           | Kľúčové príznaky                                                                                                                           | Miestne vs vzdialené |
| -------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `nexusai setup-codex`    | OpenAI Codex CLI                 | `~/.codex/<name>.config.toml` — jeden profil na kompatibilný textový model (`codex --profile <name>`)                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Obaja                |
| `nexusai setup-claude`   | Claude kód                       | `~/.claude/profiles/<name>/settings.json` — jeden profil na zodpovedajúci model (`CLAUDE_CONFIG_DIR`)                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Obaja                |
| `nexusai setup-opencode` | OpenCode (kompatibilné s openai) | `~/.config/opencode/opencode.json` — `nexusai` poskytovateľ s každým katalógovým modelom (`opencode -m nexusai/<model>`)                                      | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Obaja                |
| `nexusai setup-cline`    | Cline                            | `~/.cline/data/{globalState,secrets}.json` (režim CLI ) + vytlačí nastavenia rozšírenia kódu VS                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Obaja                |
| `nexusai setup-kilo`     | Kilový kód                       | `~/.local/share/kilo/auth.json` (CLI) + zlúči `kilocode.*` do VS Kód `settings.json` ak je prítomný                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Obaja                |
| `nexusai setup-continue` | Pokračovať / `cn` CLI            | modely `~/.continue/config.yaml` — `provider: openai`, kľúč cez `${{ secrets.NEXUSAI_API_KEY }}`                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Obaja                |
| `nexusai setup-cursor`   | Cursor                           | Nič — nevytlačí kroky v aplikácii (konfigurácia Cursor je nepriehľadná SQLite)                                                                                    | `--remote` `--api-key` `--only` `--port`                                                                                                   | Obaja                |
| `nexusai setup-roo`      | Roo Code                         | `~/.nexusai/roo-settings.json` (import doc) + nastavuje `roo-cline.autoImportSettingsPath`, ak existuje VS kód `settings.json`                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Obaja                |
| `nexusai setup-crush`    | Rozdrviť                         | poskytovateľ `~/.config/crush/crush.json` — `openai-compat`, kľúč cez `$NEXUSAI_API_KEY`                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Obaja                |
| `nexusai setup-zed`      | Zed                              | poskytovateľ `~/.config/zed/settings.json` — `openai_compatible.nexusai` (modely s nástrojmi ≤ 25), kľúč cez `$NEXUSAI_API_KEY`                               | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Obaja                |
| `nexusai setup-goose`    | hus                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + vytlačí env recept                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obaja                |
| `nexusai setup-aider`    | Aider                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + vytlačí env recept                                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obaja                |
| `nexusai setup-qwen`     | Qwen kód                         | `~/.qwen/settings.json` — V4 `modelProviders.openai` pole + `NEXUSAI_API_KEY` v `~/.qwen/.env`                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Obaja                |
| `nexusai setup-gemini`   | Gemini CLI (natívne Gemini API)  | `~/.gemini/settings.json` — výber a model overenia; kľúč `~/.gemini/.env` —, root servera a prostredie Gemini                                                     | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Obaja                |
| `nexusai setup-5dive`    | 5 ponorov (agentská flotila)     | Nič pod `$HOME` — nepíše 5dive** autorizačný profil** (`/var/lib/5dive/auth-profiles/<name>/`) cez `5dive agent auth set`; root-only, beží na hostiteľovi flotily | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Obaja                |
| `nexusai setup-whycodes` | WhyCodes                         | WhyCodes `config.toml` (`[providers.nexusai]` + `[default_model]`); cesta je `$WHYCODES_HOME/config.toml` alebo `~/.whycodes/config.toml`                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Obaja                |
| `nexusai run <target>`   | Spustenie runtime (všeobecné)    | Nič — spawnuje `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` so správnym env a args; Qwen a Gemini používajú dočasný izolovaný domov     | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Obaja                |
| `nexusai launch`         | Claude kód                       | Nič — nevytvára `claude` s injekciou `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                  | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Obaja                |
| `nexusai launch <tool>`  | Akýkoľvek spúšťateľný nástroj    | Nič vo vašej vlastnej konfigurácii: konfigurácia na spustenie v súkromnom dočasnom adresári, tokene relácie                                                       | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Obaja                |
| `nexusai launch-codex`   | OpenAI Codex CLI                 | Nič — nevytvára `codex` s poskytovateľom `nexusai` vloženým cez príznaky `-c`                                                                                   | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Obaja                |

Poznámky k príznakom (overené v zdroji príkazov):

- `--remote <url>` — použiť vzdialené NexusAI (prepíše `--port` a aktívny kontext). `--api-key <key>` dodáva poverenia pre tento server (predvolené je var `NEXUSAI_API_KEY` env alebo token aktívneho kontextu).
- `--only <patterns>` — podreťazce oddelené čiarkou; ponechajte iba model IDs ktorý sa zhoduje (napr. `--only glm,kimi`). Dostupné na `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — vypíše presne to, čo by bolo napísané bez toho, aby ste sa dotkli súborového systému. Dostupné pri každom príkaze `setup-*`** okrem** `setup-cursor` (ktorý nikdy nezapisuje súbor).
- `--model <id>` — vyžadované (alebo vybrané interaktívne) pre nástroje, ktoré nemajú žiadne automatické zisťovanie modelu: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Tieto nástroje tiež akceptujú `--yes` pre neinteraktívne behy (ktoré potom vyžadujú `--model`). `setup-opencode` používa `--model` na nastavenie predvoleného modelu najvyššej úrovne. `setup-omp` má automatické zisťovanie modelu, takže nie je potrebný žiadny príznak: `--model` pripne rolu `default` a `--role <name>=<id[:thinking]>` (opakovateľné alebo `--roles-all`) zlúči piny pre jednotlivé roly do `modelRoles`; hodnoty `@alias` sú uvádzané v písanom YAML.
- `--model <id>` na `nexusai run` sa riadi zapojením jednotlivých cieľov manifestu (`bin/cli/cli-manifest.mjs`):** pomocníka** prijíma `--model openai/<id>` a** opencode** a** omp** príjem `--model nexusai/<id>` (predpona sa pridá len vtedy, keď ju id ešte nenesie);** qwen** a** Blíženci** prijať id doslovne;** claude** dostane to cez `ANTHROPIC_MODEL`,** hus** cez `GOOSE_MODEL`,** prečo kódy** cez `-P nexusai -m <id>` a** kódexu** cez `-c model_providers.nexusai.*` args.**Qwen je jediný cieľ spustenia, ktorý si vyžaduje `--model`** — `nexusai run qwen` bez neho ukončí `2` s explicitnou chybou.
- `--port <port>` — lokálny port NexusAI (predvolený `20128`, ignorovaný, keď je nastavené `--remote` ). Prítomné na všetkých `setup-*` a oboch odpaľovačoch.
- `nexusai run` výstupné kódy: vlastný výstupný kód podriadeného CLI sa šíri doslovne; `2` = neplatné argumenty (nepodporovaný cieľ, chýbajúce povinné `--model`, ochrana kontajnera); `127` = cieľový binárny súbor nie je v `PATH`; `130`/`143`/`129`, keď je spustenie ukončené príkazom `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = zlyhanie spustenia iného runtime.
- Dva spúšťače (`launch`, `launch-codex`) akceptujú `--profile <name>` na výber profilu napísaného `setup-claude` / `setup-codex` plus argy pass through pre základnú binárnu `claude` / `codex`.

Interaktívny výber zdieľajú aj recepty nastavenia:

```bash
# Pick from the active local or remote model catalog and configure the target.
nexusai configure claude
nexusai configure opencode --provider glm
nexusai configure qwen --model qwen/qwen3.8-max-preview --yes
nexusai configure gemini
nexusai configure whycodes
nexusai configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` v súčasnosti deleguje na testované recepty pre `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` a `omp`. Položky katalógu iba IDE, MITM a iba sprievodca zostávajú explicitnými tokmi `setup-*`/manual a nie sú prezentované ako spúšťateľné ciele.

> `setup-opencode` je** ľahký kompatibilný s openai** integrácia OpenCode. K dispozícii je tiež bohatšia integrácia doplnkov — `nexusai setup opencode` —, ktorá nainštaluje `@nexusai/opencode-plugin`. Sú to rôzne príkazy; tabuľky vyššie dokumenty `setup-opencode`.
>
> Doplnok sa dodáva v dvoch balíkoch, jeden na OpenCode major, pretože dva zavádzače očakávajú rôzne vstupné body: `@nexusai/opencode-plugin` pre OpenCode v1 a `@nexusai/opencode-plugin-v2` pre OpenCode v2. Balík v2 je nový (`0.1.0`) a riadi sa hostiteľskou zmluvou, ktorá je stále v pohybe, takže do konceptu katalógu načítava semená tvaru OpenCode namiesto toho, aby nejaký predpokladal. Nainštalujte ho pridaním položky `plugins` do `opencode.json`; `nexusai setup opencode` stále nainštaluje balík v1. Možnosti a poradie vyhľadania poverení sú v balíku README.

---

## OpenCode 2.x: nastavenia kompatibility modelu

OpenCode 2.x (skontrolované v 2.4.5) číta voliteľný blok `compatibility` na každom modeli. Hovorí OpenCode o zvláštnostiach API za týmto modelom. `setup-opencode` píše žiadne. Blok existuje iba na mape 2.x `providers`. Záznam `provider`, ktorý zapisuje `setup-opencode`, nemá na svojich modeloch žiadne pole `compatibility`, takže pridajte druhého poskytovateľa pod novým ID, napríklad `nexusai-compat`.

| Nastavenie                            | Nastavte pre                                                                                 | Čo s tým robí NexusAI                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modely myslenia, ktoré potrebujú svoje zdôvodnenie poslať späť, ako napríklad DeepSeek, Kimi | OpenCode odošle pole zdôvodnenia pri každej predchádzajúcej správe asistenta. Toto tiež zapne `requireReasoning`, ktoré OpenCode už zapína pre ID modelov DeepSeek. NexusAI ponecháva `reasoning_content` na skorších zavolaniach pre poskytovateľov, ktorí to potrebujú.                                                                                                        |
| `supportsPromptCacheKey: true`        | Modely, ktorých upstream akceptuje `prompt_cache_key`                                        | OpenCode potom odošle stabilný `prompt_cache_key`. NexusAI uchováva kľúč, ktorý klient odoslal, namiesto toho, aby si vytvoril svoj vlastný, používa ho ako kľúč afinity, keď combo objednáva ciele pre prístupy do vyrovnávacej pamäte, a uchováva ho v tele vo formáte OpenAI. Zahodí kľúč pre NVIDIA NIM. Nechajte ho nenastavené, keď protiprúd odmietne neznáme polia tela. |

`cacheFormat` nemá žiadny vplyv na modely Claude obsluhované NexusAI v predvolenom režime. NexusAI umiestňuje svoje vlastné body prerušenia vyrovnávacej pamäte na požiadavky Claude a odstraňuje značky `cache_control`, ktoré OpenCode pridáva, pretože ponecháva klientske značky iba pre kód Claude (a pre explicitné značky na cieľoch DigitalOcean ). Nastavenie `Always Preserve Client Cache` sa mení pre poskytovateľov, ktorí akceptujú značky vo formáte OpenAI.

```json
{
  "providers": {
    "nexusai-compat": {
      "name": "NexusAI",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:NEXUSAI_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

Použite ID modelov od `/v1/models`. Vyberte jeden pomocou `opencode -m nexusai-compat/<model id>`. V časti [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) nájdete informácie o tom, ako NexusAI obnovuje uvažovanie, ktoré klient zahodí.

---

## Miestne použitie

Keď je NexusAI spustený na `localhost:20128`, stačí spustiť príkaz nastavenia pre váš nástroj. Katalóg sa získa z lokálneho servera.

```bash
# Codex: write a profile per matched model into ~/.codex/
nexusai setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
nexusai setup-claude
nexusai launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
nexusai setup-opencode
export NEXUSAI_API_KEY=sk-...  # referenced via {env:NEXUSAI_API_KEY}, never on disk
opencode -m nexusai/glm/glm-5.2 "..."

# Oh My Pi: write providers.nexusai into ~/.omp/agent/models.yml (+ optional role pins)
nexusai setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $NEXUSAI_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
nexusai setup-aider --model glm/glm-5.2
nexusai setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
nexusai setup-continue --dry-run
```

Spustite bez písania akejkoľvek konfigurácie (iba env-injection):

```bash
nexusai launch                 # Claude Code → local NexusAI
nexusai launch-codex           # Codex CLI → local NexusAI
nexusai launch-codex --profile glm52
nexusai run claude --model openai/gpt-5.4
nexusai run codex --model openai/gpt-5.4 --dry-run --json
nexusai run aider --model glm/glm-5.2 -- --message "reply OK"
nexusai run goose --model glm/glm-5.2
nexusai run opencode --model glm/glm-5.2 -- run "reply OK"
nexusai run qwen --model glm/glm-5.2 -- -p "reply OK"
nexusai run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
nexusai run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
nexusai run claude -- --print-system-prompt "review this diff"
```

---

## Vzdialené použitie

Nasmerujte ľubovoľný nastavovací príkaz na vzdialený NexusAI pomocou `--remote` + `--api-key`.
Katalóg sa načíta zo vzdialeného servera a konfigurácia sa zapíše na vašom lokálnom počítači.

```bash
# OpenCode so vzdialeným VPS, ponechá iba modely glm/kimi
nexusai setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m nexusai/glm/glm-5.2 "..."   # najskôr exportujte NEXUSAI_API_KEY

# Profily Codex zo vzdialeného katalógu
nexusai setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Spustenie CLI priamo voči vzdialenému serveru
nexusai launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
nexusai launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Namiesto opakovaného zadávania `--remote`/`--api-key` sa raz prihláste a nechajte
**aktívny kontext**, aby ich poskytoval automaticky:

```bash
nexusai connect 192.168.0.15        # vytvorí token s obmedzeným rozsahom a uloží kontext
nexusai setup-codex                 # ← teraz používa vzdialený katalóg
nexusai setup-opencode              # ← rovnako
nexusai launch                      # ← Claude Code voči vzdialenému serveru
```

Informácie o kontextoch, rozsahoch a správe tokenov nájdete v časti [Vzdialený režim](./REMOTE-MODE.md).

---

## 5 flotíl potápačských agentov

[5dive](https://5dive.ai) prevádzkuje flotilu dlhotrvajúcich kódovacích agentov, z ktorých každý je systémovou jednotkou pod vlastným používateľom Unixu. Nie je to samotné kódovanie CLI, takže `nexusai run` nemá čo spustiť — `5dive` je** iba konfigurovať** cieľ.

```bash
nexusai configure 5dive --model failover-demo --yes
nexusai setup-5dive --model failover-demo --auth-profile nexusai --agent worker1
```

Obe formy píšu jeden 5 ponor** autorizačný profil** a každé sedadlo `claude` viazané na tento profil potom hovorí so NexusAI. Pre tento cieľ sú špecifické tri veci:

- **Beží na hostiteľovi flotily ako root.** 5dive slovesá pôsobia na miestne systémové jednotky a koreňový štátny adresár; neexistuje diaľkový režim. Recept sa znova spustí cez `sudo`, keď ešte nie je root (`--no-sudo` to vypne a namiesto toho vypíše príkaz).
- **Koncový bod musí byť `https://` pokiaľ nejde o spätnú slučku.** Agentov kľúč API sa riadi týmto URL pri každej požiadavke a 5dive odmietne koncový bod s otvoreným textom. Súkromná adresa LAN nie je výnimkou.
- **Vlastný model každého sedadla prevyšuje profil.** Profil nesie `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, ale sedadlo stále pripnuté k ID modelu zlyhá pri prvom otočení s _"Vyskytol sa problém s vybraným modelom"_. Prejdite `--agent <name>` (opakovateľné), aby ste prišpendlili aj sedadlá; recept vytlačí príkaz, keď to neurobíte.

Kľúč API je odovzdaný 5dive** stdin** (`--api-key=-`), takže sa nikdy nezobrazí vo výstupe `ps`.

Nasmerovanie profilu na NexusAI** kombo** skôr než jediný model je to, čo spôsobí zlyhanie poskytovateľa flotily: keď sa primárny koncový bod v polovici ťahu zaznamenaného na [#11578](https://github.com/kumarsumit68439-code/nexus-ai/issues/11578) zrútil, agent dokončil zostávajúce kroky v núdzovom režime a výpadok sa nikdy neobjavil.

---

## Qoder CLI ako vlastný poskytovateľ (ručne)

Qoder CLI (`qodercli`) môže posielať svoje požiadavky na koncový bod kompatibilný s OpenAI, ktorý deklarujete ako vlastného poskytovateľa. Neexistuje žiadny príkaz `setup-*` ani karta palubnej dosky, takže súbor s nastaveniami upravíte sami. Táto sekcia je o Qoder CLI ako klientovi NexusAI. Poskytovateľ Qoder, ktorého volá NexusAI, je popísaný v [príručke pre poskytovateľov](../getting-started/PROVIDERS-GUIDE.md).

Pridajte poskytovateľa do `~/.qoder/settings.json` a ponechajte si kľúče, ktoré tam už sú:

```json
{
  "providers": {
    "nexusai": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$NEXUSAI_API_KEY",
      "model": "<NexusAI model id>",
      "models": [{ "model": "<NexusAI model id>", "contextWindow": 200000 }]
    }
  }
}
```

Potom exportujte kľúč a vyberte model pomocou `-m <provider id>/<model id>`. Pridajte `-p` pre jednorazový beh:

```bash
export NEXUSAI_API_KEY=<your NexusAI key>
qodercli -m nexusai/<NexusAI model id> -p "Reply with exactly OK"
```

- **Základňa URL.** Použite formulár OpenAI so `/v1`, ako je uvedené vyššie. Qoder pridá `/chat/completions` do cesty `baseUrl`. Hodnota musí byť HTTP(S) URL bez poverení, dotazu alebo fragmentu.
- **kľúč.** Vyžaduje sa `apiKey` a klient odporúča referenciu prostredia, napríklad `$NEXUSAI_API_KEY`, aby kľúč zostal mimo súboru. Pošlite ho ako token nosiča (`authType: "bearer"`, predvolené nastavenie).
- **ID poskytovateľa a kľúč modelu.** Identifikátor (`nexusai` vyššie) začína písmenom alebo číslicou a obsahuje iba písmená, číslice, bodku, podčiarkovník a pomlčku. `qoder` a `qwen-subscription` sú vyhradené. Qoder rozdeľuje hodnotu `-m` na prvé `/`: ľavá časť vyberie poskytovateľa a pravá časť je ID modelu, takže `-m nexusai/glm/glm-5.2` vyberie model `glm/glm-5.2`.
- **Kontextové okno.** Model bez položky `models` získa konzervatívne predvolené hodnoty klienta. Uveďte každý model, ktorý používate, a nastavte `contextWindow` na jeho `context_length` z `GET /v1/models`.
- **Požiadavka na účet.** Qoder umožňuje spustenie vlastného modelu poskytovateľa iba pre prihlásený účet, ktorý má prepínač funkcie `allow_byok` na úrovni 2 alebo vyššej. Ostatné účty a účty služieb sú odmietnuté skôr, ako akákoľvek požiadavka dosiahne NexusAI. Vlastní poskytovatelia sú tiež vypnutí pri spustení `--bare`. Načítava sa zo zdroja klienta a netestuje sa so živým účtom.

---

## Základné konvencie URL (ktoré nástroje chcú `/v1`)

NexusAI odhaľuje povrch OpenAI v `/v1`, povrch Anthropic v koreni a natívny povrch Gemini v `/v1beta`. Každá integrácia je prepojená s formulárom, ktorý nástroj očakáva (overené v zdroji príkazov):

| integrácia                                                                 | Základ URL napísaný | `/v1`?                                            |
| -------------------------------------------------------------------------- | ------------------- | ------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | koreň               | Žiadne — Cline nepridáva `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | koreň               | Žiadna — Husa nepripojí cestu                     |
| `setup-aider` (`OPENAI_API_BASE`)                                          | koreň               | Žiadne — LiteLLM nepridáva `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | so `/v1`            | áno                                               |
| Crush, ručne vyrobený poskytovateľ `anthropic` (`base_url`)                | koreň               | No — Crush pripojí `/v1/messages`                 |
| `setup-zed` (`language_models.openai_compatible.nexusai.api_url`)        | so `/v1`            | áno                                               |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | koreň               | Žiadny — Claude kód nepridáva `/v1/messages`      |
| `setup-codex`, `launch-codex` (`model_providers.nexusai.base_url`)       | so `/v1`            | áno                                               |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | so `/v1`            | áno                                               |
| `setup-omp` (`providers.nexusai.baseUrl` v `~/.omp/agent/models.yml`)    | so `/v1`            | áno                                               |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | koreň               | Nie — SDK sa pripája `/v1beta/models/…`           |
| `setup-5dive` (`ANTHROPIC_BASE_URL` v autorizačnom profile)                | koreň               | Žiadny — Claude kód nepridáva `/v1/messages`      |
| `setup-whycodes` (`[providers.nexusai].base_url`)                        | so `/v1`            | Áno — WhyCodes príspevky `/chat/completions`      |

Poznámka Crush: Poskytovateľ Crush typu `anthropic` (alebo `messages`) neodstraňuje `/v1` zo svojho `base_url`, takže základ URL, ktorý končí na `/v1` robí Crush post `/v1/v1/messages`. NexusAI slúži aj tejto zdvojenej ceste (je prepísaná na `/v1/messages`), ale koreň URL je čistá forma. Poskytovateľ `openai-compat`, ktorý `setup-crush` zapisuje, je iného typu a uchováva `/v1`.

---

## Formát správ Anthropic pre vlastných poskytovateľov

Cline, jcode a OpenCode môžu tiež hovoriť so NexusAI vo formáte správ Anthropic. Žiadny príkaz `setup-*` nezapíše tento formulár, takže ho nastavíte ručne. Na všetky sa vzťahujú dve pravidlá:

- **Základ URL musí končiť na `/v1`.** Títo klienti pripájajú `/messages` k základnému URL a NexusAI slúži iba `/v1/messages`. Nemá žiadnu holú `/messages` trasu ani prepis, takže `http://localhost:20128` bez `/v1` nefunguje.
- **Pošlite kľúč NexusAI ako `x-api-key`** spolu s hlavičkou `anthropic-version`. Všetci traja klienti posielajú obe. `Authorization: Bearer` je tiež akceptovaný.

| Klient           | Kde to nastaviť                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` poskytovateľa `anthropic` (pozri nižšie)                   |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, režim kľúča API (prihlásenie OAuth ho ignoruje) |
| OpenCode 2.4.5   | `options.baseURL` poskytovateľa, ktorý používa `@ai-sdk/anthropic` (pozri nižšie)               |

**Cline.** `cline auth` odmieta `--baseurl` pre poskytovateľa `anthropic`, preto zapíšte základné URL do súboru `settings/providers.json` v adresári údajov Cline. Ponechajte ostatných poskytovateľov, ktorí už sú v súbore:

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your NexusAI key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<NexusAI model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

Pre Cline zostáva predvolená cesta kompatibilná s OpenAI napísaná `setup-cline`. Vyššie uvedený formulár použite iba vtedy, ak chcete formát Správy.

**jcode.** V režime kľúča API odosiela jcode do `$ANTHROPIC_BASE_URL/messages` pomocou `x-api-key` a `anthropic-version`. Nastavte kľúč tak, ako jcode očakáva pre kľúč Anthropic API (premenná `ANTHROPIC_API_KEY` ) a vložte tam kľúč NexusAI. Ak je nastavené `ANTHROPIC_AUTH_TOKEN`, jcode namiesto toho použije túto hodnotu a odošle ju ako `Authorization: Bearer`.

**OpenCode.** Pridajte druhého poskytovateľa vedľa poskytovateľa, ktorý zapisuje `setup-opencode`. Ponechajte odkaz `{env:NEXUSAI_API_KEY}`, aby kľúč zostal mimo súboru:

```json
{
  "provider": {
    "nexusai-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "NexusAI (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:NEXUSAI_API_KEY}"
      },
      "models": { "<NexusAI model id or combo>": { "name": "<NexusAI model id or combo>" } }
    }
  }
}
```

OpenCode oddelí koncové `/` od základu URL a pripojí `/messages`. Nepridáva žiadne `/v1`, tak si to napíšte sami. Vyberte model pomocou `opencode -m nexusai-anthropic/<model>`.

---

## Zachovanie natívnych deps pri aktualizácii: `--include=optional`

Keď aktualizujete pomocou `nexusai update` (po potvrdení alebo pomocou `--apply`), NexusAI spustí inštaláciu so `--include=optional` zapečeným v:

```bash
npm install -g nexusai@latest --include=optional
```

Toto je** nie** príznak, ktorý odovzdáte `nexusai update` — ho vždy použije aktualizátor. Zaručuje, že `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, zásobník LLMLingua SLM ) prežije aktualizáciu aj v prípade, že vaša konfigurácia npm má nastavené `omit=optional`, čo by inak potichu zrušilo natívny ovládač SQLite a viazanie kľúčenky OS. Ak chcete zobraziť ukážku presného príkazu bez použitia:

```bash
nexusai update --dry-run
# [DRY RUN] Would run: npm install -g nexusai@latest --include=optional
```

Ďalšie príznaky `nexusai update` (overené v zdrojovom kóde): `--check` (ukončenie 1, ak je zastarané), `--apply` (inštalácia bez výzvy), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (pozri nižšie).

### Obnova po neúspešnej aktualizácii: `--rollback-on-failure`

`nexusai update --rollback-on-failure` (štandardne vypnuté) nainštaluje presnú novú verziu a ak sa nedá dokázať, že je v poriadku, vráti predchádzajúcu verziu a jej údaje späť. Tlačidlo aktualizácie palubnej dosky robí to isté, keď je zapnutý príznak funkcie `MANAGED_UPDATE_ROLLBACK_ENABLED` (pozri [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Pri vypnutej možnosti alebo príznaku sa `nexusai update` a prístrojová doska správajú presne ako predtým.

**Podporované:** globálna inštalácia npm na Linux, spustená ako služba riadená CLI (`nexusai serve --daemon`, súbor pid pod `DATA_DIR/server/`).** Nie je podporované** (aktualizácia zachováva dnešný tok so správou, ktorá hovorí prečo): Docker, Electron, Windows, inštalácie zo zdroja, supervízora popredia (`nexusai serve` bez `--daemon`) a služby prevádzkované systemd alebo pm2. Podporovaný hostiteľ je odmietnutý skôr, ako sa niečo zmení, keď je spustená iná spravovaná aktualizácia alebo keď disk nedokáže udržať snímku.

Čo robí, v poradí:

1. Pre-flight: skontroluje strih vyššie, nainštalovanú verziu, servisné prostredie (údajový adresár, port, bez TLS) a voľné miesto na disku.
2. Spustí samostatného koordinátora, ktorý beží z kópie mimo stromu balíkov, pretože `npm install -g` nahrádza tento strom. Vezme exkluzívny zámok a zaznamená jeho stav v `DATA_DIR/managed-update/<operation id>/state.json`.
3. Zastaví službu a potom skopíruje `DATA_DIR` (bez `managed-update/`) a nainštalovaný balík do tohto operačného adresára.
4. Spustí `npm install -g nexusai@<exact version> --include=optional --legacy-peer-deps`, znova spustí službu a čaká až 3 minúty na pripravenosť.
5. Pripravenosť znamená proces, ktorý nepatrí medzi zastavené, cieľovú verziu na disku a `/api/health/ping` odpovedajúcu 200 (kontroluje SQLite). 200 starého procesu sa nikdy nepočíta.
6. Ak sa to nepodarí, zastaví kandidáta, presunie údaje kandidáta a strom neúspešných balíkov nabok (`candidate-data/` a `<package>.failed-<id>`; uchovávajú sa na diagnostiku, nikdy sa neodstránia), raz obnoví snímku, spustí predchádzajúcu verziu a preukáže, že je pripravená rovnakým spôsobom.

Výsledkom je jeden z `updated`, `rolled-back` (ukončenie 1, predchádzajúca verzia je opäť spustená), `manual-recovery` (ukončenie 1) alebo `unsupported`. Po `manual-recovery` sa snímka zachová a príkaz vypíše kroky; v skratke: spustite `nexusai stop`, presuňte aktuálny obsah `DATA_DIR` nabok (neodstraňujte ho), skopírujte `DATA_DIR/managed-update/<operation id>/data-snapshot/` späť, v prípade potreby preinštalujte predchádzajúcu verziu (`npm install -g nexusai@<previous>`), potom `nexusai serve --daemon`. Kópia predchádzajúceho balíka sa nachádza vedľa snímky údajov (`previous-package/`). Pri úspechu a po čistom návrate sa kópie snímok odstránia; súbor stavu, protokoly a uchovávané artefakty zlyhania zostávajú.

Limity, o ktorých je potrebné vedieť: služba je mimo prevádzky počas výmeny balíka a kandidát odpovedá na skutočnú premávku počas svojho okna pripravenosti. Relácia palubnej dosky zaznamená krátky výpadok; stránka uchováva poslednú známu fázu a číta konečný výsledok podľa id (`GET /api/system/version?operationId=<id>`, management auth), keď je server späť.

---

## Google Gemini CLI prostredníctvom `nexusai run gemini`

Kontrakt bol overený voči `@google/gemini-cli` 0.50.0: CLI rešpektuje
`GOOGLE_GEMINI_BASE_URL` a odosiela požiadavky `POST /v1beta/models/<model>:generateContent`
(a `:streamGenerateContent?alt=sse`) na túto adresu — presne na natívne rozhranie
Gemini v NexusAI (`/v1beta`). Príkaz `nexusai run gemini` to nakonfiguruje automaticky:

- `GOOGLE_GEMINI_BASE_URL` → aktívna základná URL NexusAI (koreňová cesta, bez `/v1`);
- `GEMINI_API_KEY` → určené prihlasovacie údaje NexusAI (voľba/prostredie/kontext);
- **dočasný izolovaný adresár `GEMINI_CLI_HOME`**, ktorého `.gemini/settings.json`
  vyberá autentifikáciu `gemini-api-key`, takže uložená relácia Google OAuth (Code Assist)
  nikdy neprepíše spustenie smerované na NexusAI — po ukončení sa adresár odstráni;
- **hygiena prostredia**: z prostredia podradeného procesu sa odstránia
  `GOOGLE_API_KEY`, `GOOGLE_GENAI_USE_VERTEXAI` a `GOOGLE_GENAI_USE_GCA` (ktoré by
  presmerovali autentifikáciu na Vertex/Code Assist) a ako dodatočná poistka sa nastaví
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` — s ostatnými cieľmi príkazu `run` sa
  zaobchádza rovnako pri ich vlastných konfliktných premenných;
- vloženie `--model <id>` z `--provider`/`--model`.

```bash
nexusai run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Ochrana dôveryhodnosti pracovného priestoru v Gemini sa uplatňuje aj v bezobslužnom
režime — parameter `--skip-trust` musíte odovzdať sami (alebo interaktívne označiť
adresár ako dôveryhodný); spúšťací nástroj ju zámerne neobchádza. Tento spúšťací nástroj
sa líši od **registrácie ACP** (`src/lib/acp/registry.ts`, `gemini --acp`), ktorá zostáva
integráciou protokolu agentov pre `/dashboard/acp-agents`.

---

## Aktualizujte nainštalovaný Antigravity CLI

Na počítači, na ktorom spúšťate Antigravity CLI, použite:

```bash
nexusai runtime update-agy
agy --version
```

Príkaz nájde `agy` na PATH vášho terminálu (`agy.exe` na Windows) a spustí [natívny aktualizátor](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Aktualizátor vyberie najnovšiu verziu a nahlási výsledok vo vašom termináli. Na inštaláciu potrebuje sieťový prístup k Google a povolenie na zápis. Pred spustením príkazu nastavte `HTTPS_PROXY` vo svojom termináli, ak vaša sieť vyžaduje proxy. Po dokončení aktualizácie reštartujte všetky spustené relácie Antigravity.

---

## DeepSeek Harness (`dsh`) ručne

`nexusai launch deepseek` nakonfiguruje DeepSeek Harness pre jednu reláciu bez toho, aby ste sa dotkli vašich súborov (pozri [LAUNCH.md](./LAUNCH.md) ). Ak chcete namiesto toho použiť trvalé nastavenie, nasmerujte postroj na NexusAI sami. Neexistuje žiadny príkaz `setup-*` ani karta palubnej dosky.

DeepSeek Harness hovorí so DeepSeek Messages API (formát Anthropic Messages) a posiela príspevky do `<base>/v1/messages`. NexusAI obsluhuje túto trasu.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the NexusAI root
export DEEPSEEK_API_KEY=<your NexusAI key>
dsh web
```

- **Základňa URL.** Použite koreň NexusAI bez `/v1`, ako je uvedené vyššie. Postroj pridáva `/v1/messages`. Znovu používa presný konečný segment `/v1`, takže `http://127.0.0.1:20128/v1` dáva rovnaký URL. Akákoľvek iná predpona cesty zostáva pred `/v1/messages`: `http://host/api` príspevky na `/api/v1/messages`. Hodnota musí byť HTTP(S) URL bez poverení, dotazu alebo fragmentu.
- **Kde sa to číta.** Postroj číta túto premennú z prostredia, ktoré začína `dsh` alebo `$DSH_HOME/.env`. `.env` v adresári projektu sa zámerne ignoruje.
- **kľúč.** `DEEPSEEK_API_KEY` sa odosiela ako `x-api-key` spolu s `anthropic-version`. NexusAI akceptuje tento pár ako kľúč API, takže tam vložte kľúč NexusAI.
- **Zoznam modelov.** Postroj vyžaduje `/models` iba na oficiálnom pôvode DeepSeek. Prostredníctvom NexusAI neuvádza modely, takže deklarujte tie, ktoré chcete, v položke `llm-deepseek` `$DSH_HOME/profiles/<profile>/cordis.patch.yml` a prepíšte polia, ktoré si ponecháte:

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <NexusAI model id>
          name: <label>
          contextWindow: <tokens>
  ```

  Nahradením `models` sa nahradí celý zoznam. ID modelu prejde na NexusAI nezmenené.

- **ID relácie.** Postroj odošle svoje ID relácie v `x-deepseek-harness-session-id`. NexusAI nečíta túto hlavičku, takže pripnutie účtu podľa relácie spadá späť do prvej správy konverzácie.

---

## Skutočný dym (prihlásiť sa)

Deterministická regresia plánu spustenia prebieha v CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Na overenie binárnych súborov REAL voči serveru REAL NexusAI existuje na `tests/integration/upstream-cli-smoke.int.test.ts` zväzok na prihlásenie. Nikdy sa nespustí automaticky (každý čiastkový test sa preskočí, pokiaľ nie je `RUN_CLI_SMOKE=1`), odovzdá poverenie pomocou env-var NAME (nikdy nie podľa hodnoty), rediguje reťazce v tvare kľúča z akéhokoľvek zaznamenaného výstupu, preskočí ciele, ktorých binárny súbor nie je nainštalovaný, a klasifikuje zlyhania ako auth / upstream / config namiesto holého boolean:

```bash
RUN_CLI_SMOKE=1 \
NEXUSAI_SMOKE_BASE_URL="http://localhost:20128" \
NEXUSAI_SMOKE_MODEL="<provider/model>" \
NEXUSAI_SMOKE_API_KEY_ENV="NEXUSAI_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Voliteľné: `NEXUSAI_SMOKE_TARGETS="codex,opencode,qwen,omp"` obmedzuje sweep; `NEXUSAI_SMOKE_TIMEOUT_MS` prepíše časový limit 120 s na cieľ.

---

## Odpojte, znova pripojte alebo odinštalujte

`nexusai config disconnect <tool>` odoberie NexusAI z kódu Claude (`claude`) alebo Codex (`codex`). Keď existuje záloha pred NexusAI, vráti hodnoty, ktoré tam mali tieto nastavenia. Výnimkou je Codex `OPENAI_API_KEY` v `~/.codex/auth.json` : je iba odstránený, nikdy sa neobnovuje, takže ak ste nejaký mali, vložte svoj vlastný kľúč späť. `nexusai config reconnect <tool>` skopíruje nastavenia NexusAI späť z najnovšej zálohy urobenej počas pripojenia nástroja. Obaja pracujú so NexusAI zastavené: upravujú vlastné súbory nástroja a opätovne používajú zálohy v `<DATA_DIR>/backups/<tool>/`. Pozrite si časť [Keď je samotné NexusAI nedostupné](../architecture/RESILIENCE_GUIDE.md#when-nexusai-itself-is-unreachable).

Claude Kód sa počíta ako pripojený k NexusAI keď je jeho `env.ANTHROPIC_BASE_URL` adresa localhost na porte NexusAI, alebo URL NexusAI tam napísané samo: dashboard Apply a `nexusai config set claude` zaznamenajú každé URL ktoré zapíšu do `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Akýkoľvek iný URL je váš vlastný poskytovateľ, ktorého `disconnect` obnovuje a `reconnect` nahrádza. Karta prístrojovej dosky používa rovnaký test. Vzdialený alebo tunelový URL ktorý ste zadali do `settings.json` ručne, sa počíta, keď ho použijete z NexusAI.

`nexusai uninstall` odstráni globálny balík npm a ponechá adresár údajov. `nexusai uninstall --full` tiež vymaže dátový adresár po skopírovaní záloh konfigurácie klienta z neho. Pozrite si [Sprievodcu odinštalovaním](./UNINSTALL.md).

## Pozri tiež

- [Claude Konfigurácia kódu](./CLAUDE-CODE-CONFIGURATION.md) — hlbší sprievodca kódom Claude
- [Codex CLI konfigurácia](./CODEX-CLI-CONFIGURATION.md) — jednorazové základné nastavenie `[model_providers.nexusai]`
- [Vzdialený režim](./REMOTE-MODE.md) — kontexty, rozsah prístupových tokenov, riadenie vzdialeného servera
- [CLI Odkaz na nástroje](../reference/CLI-TOOLS.md) — úplný katalóg podporovaných nástrojov + dashboard stránok
- [Inštalačná príručka](./SETUP_GUIDE.md) — spôsoby inštalácie a prvé spustenie
- [Afinita k relácii](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` vedie jeden účet na reláciu pre akéhokoľvek poskytovateľa vrátane Qoder; predvolený `0` ho ponechá vypnutý
- [Odinštalovať sprievodcu](./UNINSTALL.md) — vrátiť konfiguráciu klienta a odstrániť NexusAI
