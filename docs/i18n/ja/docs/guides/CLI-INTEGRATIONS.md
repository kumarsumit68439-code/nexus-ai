# CLI Integrations (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

共有実行可能マニフェスト、制限された子環境、および永続的なGeminiセットアップについては、 [CLI launch Contract 」を](./CLI-LAUNCH-CONTRACTS.md)参照してください。

NexusAI ships a family of `setup-*` commands that configure a coding CLI (Codex, Claude Code, OpenCode, Cline, …) to use NexusAI as its backend — so the tool talks to **one** endpoint and NexusAI routes to the right provider with auto-fallback. Setup commands use your active local or remote NexusAI context and configure the tool on **your** machine. Catalog-based recipes fetch models from the server; single-model recipes accept `--model` or prompt for a model ID. The API key is referenced by an environment variable wherever the tool supports it. Commands that persist a tool-local environment file are noted below.

カタログと自動化コマンドは、さまざまなツールのセットをカバーしています。

| 表面                           | カウント             | それが何を意味するか                                                                                                                    |
| ------------------------------ | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 工具カタログ                   | 39                   | マニュアルとIDE統合を含む、文書化されたコーディング ツールとエージェント                                                                |
| `nexusai setup-omp`          | オーマイパイ (`omp`) | `~/.omp/agent/models.yml` (`providers.nexusai`、 env-var NAMEによるキー) +オプションの`modelRoles`を`~/.omp/agent/config.yml`にマージ | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup` | 両方 |
| `nexusai run <target>`       | 8                    | ターゲットのエンドポイント、認証情報、モデルを提供するアダプターを起動します。                                                          |
| `nexusai configure <target>` | 12                   | `setup-*`コマンドによる対話型構成レシピ                                                                                                 |
| `setup-*`コマンド              | 16                   | guided/manualエディターのセットアップを含む、登録されたセットアップ コマンド                                                            |

数は、2026 年 11 月 17 日の[ツール マニフェスト](../../config/cli-tools-manifest.json)と[コマンド レジストリ](../../bin/cli/commands/registry.mjs)を反映しています。カタログ エントリは起動アダプターを意味しません。完全なインベントリについては、 [CLIツール カタログを](../reference/CLI-TOOLS.md)参照してください。

設定をまったく書かずに、適切な環境を挿入して`claude`、 `codex`、 `aider`、 `goose`、 `opencode`、 `qwen`、 `gemini`、 `whycodes`または`omp`を生成する汎用ランチャー— `nexusai run <target>` —もあります。ターゲットとそのエイリアスは正規マニフェスト`bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`、 `codex-cli|openai-codex|openai`、 `goose-cli`、 `open-code`、 `qwen-code`、 `gemini-cli`、 `why-codes|why`、 `oh-my-pi|ohmypi`) から取得され、 `nexusai completion`同じマニフェスト由来のターゲット ワードを提供します。 `nexusai launch <tool>` 、起動ごとのセッション トークンと、接続したプロバイダーから構築されたモデル リストを使用してサポートされているコーディング ツールを起動し、何も実行されない場合はローカル ゲートウェイを自動起動します ( [LAUNCH.md](./LAUNCH.md)参照)。ツール名のない従来のツールごとのランチャー— `nexusai launch` (Claudeコード) および`nexusai launch-codex` (Codex) —引き続き使用できます。

プロバイダーのオンボーディングは、同じlocal/remoteコンテキストから利用できます。以下の API ファースト コマンドは、管理認証をプロバイダーの資格情報から分離し、構造化された出力に資格情報を出力しません。

```bash
nexusai providers add glm --credential-env GLM_API_KEY --name work
nexusai providers import ./providers.json --dry-run --json
nexusai providers auth openai
nexusai providers edit <connection-id> --default-model glm/glm-5.2
nexusai providers remove <connection-id> --yes
```

スクリプトの場合は、 `--credential-stdin`または`--credential-env`を推奨します。 `--credential`は、制御されたローカル使用のために保持されます。 `providers remove`非対話型端末で`--yes`必要とし、5 つのコマンドはすべてアクティブ コンテキストまたはグローバル`--base-url`/`--api-key`オプションを尊重します。

プロバイダー セレクターは、あいまいなIDプレフィックス、名前、またはプロバイダー名を拒否します。複数の接続が一致する場合は、完全な接続ID使用します。作成および編集コマンドは保存された接続を読み取り、削除すると読み取り不能になったことを確認します。インポートでは、既存のprovider/nameペアがスキップされます。インポートされたエントリは、 CLIに提供された管理エンドポイント、コンテキスト、または管理資格情報をオーバーライドできません。

2 つの最も豊富な統合の 1 回限りの手書きの基本セットアップについては、ツールごとの詳細を参照してください。

- [Claudeコード構成](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI構成](./CODEX-CLI-CONFIGURATION.md)
- [リモート モード](./REMOTE-MODE.md)—ラップトップからリモートNexusAI (VPS / Tailnet) を駆動します
- [VSコードCopilotチャット](./VSCODE-COPILOT.md)— OmniCopilot拡張子。これらの`setup-*`コマンドをエディター内から実行することもできます。

---

## マスターテーブル

すべてのコマンドは、**アクティブなコンテキスト**( `nexusai connect`で設定、 [「リモート モード」](./REMOTE-MODE.md)を参照)、または明示的な`--remote <url> --api-key <key>`フラグ。以下の「ローカル vs リモート」は、フラグがない場合は`http://localhost:20128`をターゲットとすることを意味します。 `--remote` (またはアクティブなリモート コンテキスト) を使用すると、そのサーバーをバックエンドとして設定し、その設定をローカルに書き込みます。カタログベースのレシピもそのサーバーからモデルを取得します。

| 指示                       | 道具                              | 書かれていること                                                                                                                                                           | 主要なフラグ                                                                                                                               | ローカルとリモート |
| -------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `nexusai setup-codex`    | OpenAI Codex CLI                  | `~/.codex/<name>.config.toml` —互換性のあるテキスト モデルごとに 1 つのプロファイル (`codex --profile <name>`)                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | 両方               |
| `nexusai setup-claude`   | Claudeコード                      | `~/.claude/profiles/<name>/settings.json` —一致するモデルごとに 1 つのプロファイル (`CLAUDE_CONFIG_DIR`)                                                                   | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | 両方               |
| `nexusai setup-opencode` | OpenCode (openai 互換)            | `~/.config/opencode/opencode.json` — `nexusai`すべてのカタログ モデルのプロバイダー (`opencode -m nexusai/<model>`)                                                    | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | 両方               |
| `nexusai setup-cline`    | Cline                             | `~/.cline/data/{globalState,secrets}.json` (CLIモード) + VSコード拡張設定を出力します。                                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | 両方               |
| `nexusai setup-kilo`     | キロコード                        | `~/.local/share/kilo/auth.json` (CLI) + `kilocode.*` VSにマージします コード`settings.json`存在する場合                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | 両方               |
| `nexusai setup-continue` | 続行 / `cn` CLI                   | `~/.continue/config.yaml` — `provider: openai`モデル、 `${{ secrets.NEXUSAI_API_KEY }}`経由のキー                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | 両方               |
| `nexusai setup-cursor`   | Cursor                            | —アプリ内ステップを何も出力しません (Cursor config は不透明SQLite)                                                                                                         | `--remote` `--api-key` `--only` `--port`                                                                                                   | 両方               |
| `nexusai setup-roo`      | Rooコード                         | `~/.nexusai/roo-settings.json` (インポートドキュメント) VSコード`settings.json`が存在する場合、 + `roo-cline.autoImportSettingsPath`を設定します                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | 両方               |
| `nexusai setup-crush`    | 打ち砕く                          | `~/.config/crush/crush.json` — `openai-compat`プロバイダー、 `$NEXUSAI_API_KEY`経由のキー                                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | 両方               |
| `nexusai setup-zed`      | Zed                               | `~/.config/zed/settings.json` — `openai_compatible.nexusai`プロバイダー (≤ 25 ツール対応モデル)、 `$NEXUSAI_API_KEY`経由のキー                                         | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | 両方               |
| `nexusai setup-goose`    | ガチョウ                          | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) +環境レシピを出力します                                                                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 両方               |
| `nexusai setup-aider`    | 補助者                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) +環境レシピを出力します                                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 両方               |
| `nexusai setup-qwen`     | Qwenコード                        | `~/.qwen/settings.json` — V4 `modelProviders.openai` + `NEXUSAI_API_KEY` `~/.qwen/.env`                                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | 両方               |
| `nexusai setup-gemini`   | Gemini CLI (ネイティブGemini API) | `~/.gemini/settings.json` —認証の選択とモデル。 `~/.gemini/.env` —キー、サーバールートおよびGemini環境                                                                     | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | 両方               |
| `nexusai setup-5dive`    | 5dive（エージェントフリート）     | `$HOME` —の下には何も 5dive が書き込まれません**認証プロファイル**(`/var/lib/5dive/auth-profiles/<name>/`) `5dive agent auth set`経由。 root のみ、フリート ホスト上で実行 | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | 両方               |
| `nexusai setup-whycodes` | WhyCodes                          | WhyCodes `config.toml` (`[providers.nexusai]` + `[default_model]`);パスは`$WHYCODES_HOME/config.toml`または`~/.whycodes/config.toml`です                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 両方               |
| `nexusai run <target>`   | ランタイム起動 (汎用)             | 何もありません—正しい環境と引数を使用して`claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes`を生成します。 QwenとGemini一時的に隔離された家を使用します | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | 両方               |
| `nexusai launch`         | Claudeコード                      | — `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`を注入した`claude`を生成しません                                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | 両方               |
| `nexusai launch <tool>`  | 起動可能なツール                  | 独自の構成には何もありません: プライベート一時ディレクトリ内の起動ごとの構成、セッショントークン                                                                           | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | 両方               |
| `nexusai launch-codex`   | OpenAI Codex CLI                  | — `-c`フラグを介して挿入された`nexusai`プロバイダーを使用して`codex`を生成しません                                                                                       | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | 両方               |

フラグに関する注意事項 (コマンド ソースで確認):

- `--remote <url>` —リモートNexusAIを使用します ( `--port`およびアクティブ コンテキストをオーバーライドします)。 `--api-key <key>` 、そのサーバーの資格情報を提供します (デフォルトは`NEXUSAI_API_KEY`環境変数、またはアクティブ コンテキストのトークン)。
- `--only <patterns>` —カンマで区切られた部分文字列。一致するモデルIDsのみを保持します (例: `--only glm,kimi`)。 `setup-codex`、 `setup-claude`、 `setup-opencode`、 `setup-continue`、 `setup-cursor`、 `setup-crush`、 `setup-zed`で利用できます。
- `--dry-run` —ファイルシステムに触れることなく、書き込まれる内容を正確に出力します。すべての`setup-*`コマンドで使用可能**を除外する**`setup-cursor` (ファイルを書き込むことはありません)。
- `--model <id>` — 、モデルの自動検出がないツールに必要です (または対話的に選択します): Cline、 Kilo、Roo、Goose、 Qwen、 Gemini、 Aider、5dive、 WhyCodes。これらのツールは、非対話型実行の`--yes`も受け入れます (これには`--model`が必要です)。 `setup-opencode` 、 `--model`を使用してデフォルトの最上位モデルを設定します。 `setup-omp`はモデル自動検出機能があるため、フラグは必要ありません。 `--model` `default`ロールを固定し、 `--role <name>=<id[:thinking]>` (repeatable、または`--roles-all`) はロールごとのピンを`modelRoles`にマージします。 `@alias`値は、 YAMLで記述されています。
- `nexusai run`上の`--model <id>` 、マニフェストのターゲットごとの配線 (`bin/cli/cli-manifest.mjs`) に従います。**補助者**`--model openai/<id>`を受け取り、そして**オープンコード**そして**ああ**`--model nexusai/<id>`を受信します (プレフィックスは、ID にまだプレフィックスが含まれていない場合にのみ追加されます)。**クウェン**そして**ジェミニ**ID をそのまま受け取る。**クロード**`ANTHROPIC_MODEL`経由で取得します。**ガチョウ**`GOOSE_MODEL`経由で、**なぜコード**`-P nexusai -m <id>`経由、および**コーデックス**`-c model_providers.nexusai.*`引数経由。**Qwenは、 `--model`ハード的に必要とする唯一の実行ターゲットです**— `nexusai run qwen`指定しないと、明示的なエラーで`2`が終了します。
- `--port <port>` —ローカルNexusAIポート (デフォルトは`20128`、 `--remote`が設定されている場合は無視されます)。すべての`setup-*`と両方のランチャーに存在します。
- `nexusai run`終了コード: 子CLI自体の終了コードはそのまま伝播されます。 `2` =無効な引数 (サポートされていないターゲット、必要な`--model`、コンテナ ガードの欠落)。 `127` =ターゲットバイナリは`PATH`にありません。 `130`/`143`/`SIGHUP`によって起動が終了した場合は`SIGINT`/`SIGTERM`/`129` 。 `1` =他のランタイムの起動に失敗しました。
- 2 つのランチャー (`launch`、 `launch-codex`) は、 `--profile <name>`受け入れて、 `setup-claude` / `setup-codex`によって書き込まれたプロファイルと、基礎となる`claude` / `codex`バイナリのパススルー引数を選択します。

インタラクティブ ピッカーはセットアップ レシピでも共有されます。

```bash
# Pick from the active local or remote model catalog and configure the target.
nexusai configure claude
nexusai configure opencode --provider glm
nexusai configure qwen --model qwen/qwen3.8-max-preview --yes
nexusai configure gemini
nexusai configure whycodes
nexusai configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` currently delegates to the tested recipes for `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes`, and `omp`. IDE のみ、 MITM、およびガイドのみのカタログ エントリは、明示的な`setup-*`/manual フローのままであり、起動可能なターゲットとしては表示されません。

> `setup-opencode`は**軽量 openai 互換**OpenCode統合。
> より豊富なプラグイン統合— `nexusai setup opencode` —もあります。
> `@nexusai/opencode-plugin`をインストールします。これらは異なるコマンドです。テーブル
> 上記のドキュメント`setup-opencode`。
>
> このプラグインは、 OpenCodeメジャーごとに 1 つずつ、計 2 つのパッケージで提供されます。
> ローダーは異なるエントリポイントを想定しています。
> OpenCode v1 の`@nexusai/opencode-plugin`および
> OpenCode v2 の`@nexusai/opencode-plugin-v2` 。 v2 パッケージは新しいです
> (`0.1.0`) はまだ移動中のホスト コントラクトに従います。そのため、
> OpenCodeシードを想定するのではなく、カタログ ドラフトに形を整えます。インストール
> これは、 `plugins`エントリを`opencode.json`に追加することによって行われます。 `nexusai setup opencode`
> まだ v1 パッケージをインストールします。オプションと資格情報の検索順序は次のとおりです。
> パッケージREADME。

---

## OpenCode 2.x: モデルの互換性設定

OpenCode 2.x (2.4.5 で確認) は、各モデルのオプションの`compatibility`ブロックを読み取ります。それは、そのモデルの背後にあるAPIの癖についてOpenCodeに伝えます。 `setup-opencode`何も書き込みません。このブロックは 2.x `providers`マップにのみ存在します。 `setup-opencode`書き込む`provider`エントリには、そのモデルに`compatibility`フィールドがないため、 `nexusai-compat`などの新しい ID の下に 2 番目のプロバイダーを追加します。

| 設定                                  | に設定します                                            | NexusAIそれを使って何をしますか                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | DeepSeek、 Kimiなど、推論を送り返す必要がある思考モデル | OpenCode 、以前のすべてのアシスタント メッセージで推論フィールドを送信します。 これにより、 `requireReasoning`もオンになります。これは、 OpenCode DeepSeekモデル ID に対してすでにオンになっています。 NexusAI keeps `reasoning_content` on earlier tool-call turns for providers that need it.                                                                                   |
| `supportsPromptCacheKey: true`        | アップストリームが`prompt_cache_key`受け入れるモデル    | 次に、OpenCode安定した`prompt_cache_key`を送信します。 NexusAI 、独自に作成する代わりにクライアントから送信されたキーを保持し、コンボがキャッシュ ヒットのターゲットを順序付けるときにそれをアフィニティ キーとして使用し、OpenAI 形式の本体に保持します。 NVIDIA NIMのキーをドロップします。アップストリームが不明な本文フィールドを拒否する場合は、未設定のままにしておきます。 |

`cacheFormat` 、デフォルト モードでNexusAIによって提供されるClaudeモデルには影響しません。 NexusAI 、 Claudeリクエストに独自のキャッシュ ブレークポイントを設定し、 OpenCode追加する`cache_control`マーカーを削除します。これは、クライアント マーカーをClaudeコード (およびDigitalOceanターゲットの明示的マーカー) に対してのみ保持するためです。 `Always Preserve Client Cache`設定は、OpenAI 形式のマーカーを受け入れるプロバイダーの設定を変更します。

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

`/v1/models`のモデル ID を使用します。 `opencode -m nexusai-compat/<model id>`でいずれかを選択します。 NexusAIクライアントがドロップした推論を復元する方法については、 [「推論リプレイ キャッシュ」を](../routing/REASONING_REPLAY.md)参照してください。

---

## ローカルでの使用

NexusAI が `localhost:20128` で実行されている状態で、お使いのツール用のセットアップコマンドを実行するだけです。カタログはローカルサーバーから取得されます。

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

設定を一切書き込まずに起動します（環境変数の注入のみ）。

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

## リモートでの使用

任意のセットアップコマンドに `--remote` と `--api-key` を指定し、リモートの NexusAI を参照させます。カタログはリモートから取得され、設定はローカルマシンに書き込まれます。

```bash
# リモート VPS 上の OpenCode で、glm/kimi モデルのみを保持
nexusai setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m nexusai/glm/glm-5.2 "..."   # 先に NEXUSAI_API_KEY を export する

# リモートカタログから Codex プロファイルを生成
nexusai setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# リモートに直接接続して CLI を起動
nexusai launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
nexusai launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

毎回 `--remote`/`--api-key` を渡す代わりに、一度ログインして、**アクティブコンテキスト**から自動的に指定できます。

```bash
nexusai connect 192.168.0.15        # スコープ付きトークンを発行し、コンテキストを保存
nexusai setup-codex                 # ← 以降はリモートカタログを使用
nexusai setup-opencode              # ← 同様
nexusai launch                      # ← リモートに接続して Claude Code を起動
```

コンテキスト、スコープ、トークン管理については、[リモートモード](./REMOTE-MODE.md)を参照してください。

---

## 5diveエージェントフリート

[5dive は](https://5dive.ai)、長時間実行されるコーディング エージェントのフリートを実行しており、各エージェントは独自の Unix ユーザーの下で systemd ユニットとして機能します。 CLI自体はコーディングではないため、 `nexusai run` — `5dive`を起動することはありません。**構成のみ**ターゲット。

```bash
nexusai configure 5dive --model failover-demo --yes
nexusai setup-5dive --model failover-demo --auth-profile nexusai --agent worker1
```

どちらの形式でも 1 つの 5dive を書き込みます**認証プロファイル**そして、そのプロファイルにバインドされたすべての`claude`シートがNexusAIと通信します。このターゲットには次の 3 つの特徴があります。

- **これは、フリート ホスト上で root として実行されます。** 5dive の動詞は、ローカルの systemd ユニットとルートが所有する状態ディレクトリに作用します。リモートモードはありません。レシピは、まだ root になっていない場合、 `sudo`を介して再実行されます (`--no-sudo`それをオフにして、代わりにコマンドを出力します)。
- **ループバックでない限り、エンドポイントは`https://`である必要があります。**エージェントのAPIキーはすべてのリクエストでそのURLに乗り、5dive はプレーンテキストのオフボックス エンドポイントを拒否します。プライベートLANアドレスも例外ではありません。
- **各座席の独自のモデルピンがプロファイルを上回ります。**プロファイルには`ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`が含まれていますが、ストック モデル ID に固定されたままのシートは、_「選択されたモデルに問題があります」_ というメッセージで最初のターンに失敗します。 `--agent <name>` (反復可能) を渡して座席も固定します。コマンドを実行しない場合、レシピはコマンドを出力します。

APIキーは 5dive に渡されます。**標準入力**(`--api-key=-`) なので、 `ps`出力には表示されません。

プロファイルをNexusAIに向ける**コンボ**フリート プロバイダーのフェイルオーバーが発生するのは単一のモデルではなく、プライマリ エンドポイントです。 [#11578](https://github.com/kumarsumit68439-code/nexus-ai/issues/11578)に記録された実行のターン途中でプライマリ エンドポイントがハードダウンしたとき、エージェントはフォールバックで残りの手順を完了し、停止が表面化することはありませんでした。

---

## カスタムプロバイダーとしてのQoder CLI (手動)

Qoder CLI (`qodercli`) は、カスタム プロバイダーとして宣言した OpenAI 互換エンドポイントにリクエストを送信できます。 `setup-*`コマンドやダッシュボード カードはないため、設定ファイルを自分で編集します。このセクションは、 NexusAIのクライアントとしてのQoder CLIについて説明します。 NexusAI呼び出すQoderプロバイダーについては、「[プロバイダー ガイド」](../getting-started/PROVIDERS-GUIDE.md)で説明されています。

プロバイダーを`~/.qoder/settings.json`に追加し、すでにそこにあるキーを保持します。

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

次に、キーをエクスポートし、 `-m <provider id>/<model id>`でモデルを選択します。ワンショット実行のために`-p`追加します。

```bash
export NEXUSAI_API_KEY=<your NexusAI key>
qodercli -m nexusai/<NexusAI model id> -p "Reply with exactly OK"
```

- **ベースURL。**上記のように、 `/v1`とともにOpenAI形式を使用します。 Qoder `/chat/completions` `baseUrl`のパスに追加します。値は、資格情報、クエリ、またはフラグメントのないHTTP(S) URLである必要があります。
- **鍵。** `apiKey`は必須であり、クライアントはキーがファイルに含まれないように`$NEXUSAI_API_KEY`などの環境参照を推奨します。それをベアラー トークン (`authType: "bearer"`、デフォルト) として送信します。
- **プロバイダー ID とモデル キー。** ID (上記の`nexusai` ) は文字または数字で始まり、文字、数字、ドット、アンダースコア、ダッシュのみを含みます。 `qoder`と`qwen-subscription`は予約されています。 Qoder最初の`/`で`-m`値を分割します。左側の部分はプロバイダーを選択し、右側の部分はモデル ID であるため、 `-m nexusai/glm/glm-5.2`モデル`glm/glm-5.2`を選択します。
- **コンテキストウィンドウ。** `models`エントリのないモデルには、クライアントの保守的なデフォルトが適用されます。使用する各モデルをリストし、 `GET /v1/models`から`contextWindow`をその`context_length`に設定します。
- **アカウントの要件。** Qoder使用すると、レベル 2 以上の`allow_byok`機能スイッチを持つログイン アカウントに対してのみカスタム プロバイダー モデルを実行できます。他のアカウントとサービス アカウントは、リクエストがNexusAIに到達する前に拒否されます。 `--bare`実行ではカスタム プロバイダーもオフになります。これはクライアント ソースから読み取られ、ライブ アカウントではテストされません。

---

## 基本URL規則 (どのツールが`/v1`必要とするか)

NexusAI 、 `/v1`でOpenAIサーフェス、ルートでAnthropicサーフェス、および`/v1beta`でネイティブGeminiサーフェスを公開します。各統合は、そのツールが期待する形式に接続されます (コマンド ソースで確認済み)。

| 統合                                                                       | 基本URLが書かれています | `/v1`?                                              |
| -------------------------------------------------------------------------- | ----------------------- | --------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | 根                      | いいえ — Cline `/v1/chat/completions`を追加します   |
| `setup-goose` (`OPENAI_HOST`)                                              | 根                      | いいえ — グースがパスを追加します                   |
| `setup-aider` (`OPENAI_API_BASE`)                                          | 根                      | いいえ — LiteLLM `/v1/chat/completions`を追加します |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | `/v1`と                 | はい                                                |
| クラッシュ、手作りの`anthropic`プロバイダー (`base_url`)                   | 根                      | —クラッシュは`/v1/messages`を追加しません           |
| `setup-zed` (`language_models.openai_compatible.nexusai.api_url`)        | `/v1`と                 | はい                                                |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | 根                      | いいえ — Claudeコードは`/v1/messages`を追加します   |
| `setup-codex`, `launch-codex` (`model_providers.nexusai.base_url`)       | `/v1`と                 | はい                                                |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | `/v1`と                 | はい                                                |
| `setup-omp` (`providers.nexusai.baseUrl`の`~/.omp/agent/models.yml`)     | `/v1`と                 | はい                                                |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | 根                      | いいえ — SDKは`/v1beta/models/…`を追加します        |
| `setup-5dive` (認証プロファイル内の`ANTHROPIC_BASE_URL` )                  | 根                      | いいえ — Claudeコードは`/v1/messages`を追加します   |
| `setup-whycodes` (`[providers.nexusai].base_url`)                        | `/v1`と                 | はい — WhyCodes `/chat/completions`を投稿します     |

Crush 注意: タイプ`anthropic` (または`messages`) の Crush プロバイダーは、 `base_url`から`/v1`削除しないため、 `/v1`で終わるベースURL Crush post `/v1/v1/messages`を作成します。 NexusAIもその二重化されたパスを提供します ( `/v1/messages`に書き換えられます) が、ルートURLはクリーンな形式です。 `setup-crush`が書き込む`openai-compat`プロバイダーは別のタイプであり、 `/v1`を保持します。

---

## Anthropicカスタムプロバイダーのメッセージ形式

Cline、 jcode 、およびOpenCode 、 Anthropicメッセージ形式でNexusAIと通信することもできます。この形式を記述する`setup-*`コマンドは存在しないため、手動で設定します。これらすべてをカバーする 2 つのルールがあります。

- **ベースURL `/v1`で終わる必要があります。**これらのクライアントは、ベースURLに`/messages`を追加し、 NexusAI `/v1/messages`のみを提供します。裸の`/messages`ルートや書き換えがないため、 `/v1`のない`http://localhost:20128`機能しません。
- **NexusAIキーを`x-api-key`として送信します**`anthropic-version`ヘッダーと一緒に。 3 つのクライアントはすべて両方を送信します。 `Authorization: Bearer`も受け付けます。

| クライアント     | どこに設定するか                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| Cline CLI 3.0.76 | `settings/providers.json`: `anthropic`プロバイダーの`baseUrl` (下記を参照)                       |
| jコード          | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`、API キー モード ( OAuthログインでは無視されます) |
| OpenCode 2.4.5   | `@ai-sdk/anthropic`を使用するプロバイダーの`options.baseURL` (下記を参照)                        |

**Cline。** `cline auth` `anthropic`プロバイダーの`--baseurl`拒否するため、ベースURL Clineデータ ディレクトリの`settings/providers.json`ファイルに書き込みます。ファイル内に既に存在する他のプロバイダーはそのままにしておきます。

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

Clineの場合、 `setup-cline`によって書き込まれた OpenAI 互換パスがデフォルトのままになります。上記のフォームは、メッセージ形式が必要な場合にのみ使用してください。

**jコード。** API キー モードでは、jcode は`x-api-key`および`anthropic-version`を使用して`$ANTHROPIC_BASE_URL/messages`にポストします。 jcode がAnthropic APIキー ( `ANTHROPIC_API_KEY`変数) に対して予期する方法でキーを設定し、そこにNexusAIキーを置きます。 `ANTHROPIC_AUTH_TOKEN`が設定されている場合、jcode は代わりにその値を使用し、それを`Authorization: Bearer`として送信します。

**OpenCode。** `setup-opencode`書き込むプロバイダーの隣に 2 番目のプロバイダーを追加します。キーがファイルに含まれないように、 `{env:NEXUSAI_API_KEY}`参照を保持します。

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

OpenCodeベースURLから後続の`/`を取り除き、 `/messages`を追加します。 `/v1`は追加されないため、自分で作成してください。 `opencode -m nexusai-anthropic/<model>`でモデルを選択します。

---

## ネイティブ DEPS を更新し続ける: `--include=optional`

`nexusai update`で更新すると (確認後、または`--apply`で)、 NexusAI `--include=optional`をベイクインした状態でインストールを実行します。

```bash
npm install -g nexusai@latest --include=optional
```

これは**ない**`nexusai update` —に渡すフラグは、アップデーターによって常に適用されます。これにより、npm 構成に`omit=optional`が設定されている場合でも、 `optionalDependencies` (`better-sqlite3`、 `keytar`、 `tls-client`、 LLMLingua SLMスタック) が更新後も存続することが保証されます。そうしないと、ネイティブSQLiteドライバーと OS キーリング バインディングが自動的に削除されます。適用せずに正確なコマンドをプレビューするには:

```bash
nexusai update --dry-run
# [DRY RUN] Would run: npm install -g nexusai@latest --include=optional
```

その他の`nexusai update`フラグ (ソースで検証): `--check` (古い場合は 1 を終了)、 `--apply` (プロンプトなしでインストール)、 `--changelog`、 `--no-backup`、 `--yes`、 `--rollback-on-failure` (以下を参照)。

### 失敗したアップデートからの回復: `--rollback-on-failure`

`nexusai update --rollback-on-failure` (デフォルトではオフ) はまったく新しいバージョンをインストールし、正常であることが証明できない場合は、以前のバージョンとそのデータを戻します。機能フラグ`MANAGED_UPDATE_ROLLBACK_ENABLED`がオンの場合、ダッシュボードの更新ボタンは同じことを行います ( [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md)を参照)。オプションまたはフラグをオフにすると、 `nexusai update`とダッシュボードは以前とまったく同じように動作します。

**サポートされている:**グローバル npm はLinuxにインストールされ、CLI 管理サービス (`nexusai serve --daemon`、 `DATA_DIR/server/`の下の pid ファイル) として実行されます。**サポートされていません**(更新では今日のフローが維持され、その理由を示すメッセージが表示されます): Docker、 Electron、 Windows、ソース、フォアグラウンド スーパーバイザー ( `--daemon`なしの`nexusai serve` )、および systemd または pm2 によって実行されるサービスからインストールされます。別の管理された更新が実行されている場合、またはディスクがスナップショットを保持できない場合、サポートされているホストは、何かが変更される前に拒否されます。

何を行うかを順番に説明すると、次のようになります。

1. プリフライト: 上記のカット、インストールされているバージョン、サービス環境 (データ ディレクトリ、ポート、 TLSなし)、および空きディスク領域をチェックします。
2. `npm install -g`そのツリーを置き換えるため、パッケージ ツリーの外側のコピーから実行される分離されたコーディネーターを開始します。排他ロックを取得し、その状態を`DATA_DIR/managed-update/<operation id>/state.json`に記録します。
3. サービスを停止し、 `DATA_DIR` ( `managed-update/`なし) とインストールされたパッケージをその操作ディレクトリにコピーします。
4. `npm install -g nexusai@<exact version> --include=optional --legacy-peer-deps`を実行し、サービスを再度開始し、準備が完了するまで最大 3 分間待機します。
5. 準備完了とは、停止したプロセスの 1 つではないプロセス、ディスク上のターゲット バージョン、および`/api/health/ping` 200 と応答すること ( SQLiteをチェックする) を意味します。古いプロセスの 200 はカウントされません。
6. それが失敗した場合は、候補を停止し、候補のデータと失敗したパッケージ ツリーを脇に移動し (`candidate-data/`と`<package>.failed-<id>`。これらは診断用に保存され、決して削除されません)、スナップショットを 1 回復元し、以前のバージョンを起動して、同じ方法で準備ができていることを証明します。

結果は、 `updated`、 `rolled-back` (出口 1、前のバージョンが再度実行中)、 `manual-recovery` (出口 1) または`unsupported`のいずれかになります。 `manual-recovery`の後、スナップショットは保存され、コマンドは手順を出力します。つまり、 `nexusai stop`を実行し、現在の`DATA_DIR`内容を脇に移動し (削除しないでください)、 `DATA_DIR/managed-update/<operation id>/data-snapshot/`をコピーして戻し、必要に応じて前のバージョン (`npm install -g nexusai@<previous>`) を再インストールしてから、 `nexusai serve --daemon`実行します。以前のパッケージのコピーはデータ スナップショット (`previous-package/`) の隣にあります。成功時およびクリーン ロールバック時には、スナップショット コピーが削除されます。状態ファイル、ログ、および保持された障害アーティファクトは残ります。

知っておくべき制限: パッケージが交換されている間はサービスがダウンしており、候補者は準備期間中に実際のトラフィックに応答します。ダッシュボード セッションで短時間の停止が発生します。ページは最後の既知のフェーズを保持し、サーバーが戻ると ID (`GET /api/system/version?operationId=<id>`、管理認証) によって最終結果を読み取ります。

---

## `nexusai run gemini` 経由での Google Gemini CLI

`@google/gemini-cli` 0.50.0 に対して契約を確認済みです。この CLI は
`GOOGLE_GEMINI_BASE_URL` を尊重し、そこに対して
`POST /v1beta/models/<model>:generateContent`
（および `:streamGenerateContent?alt=sse`）を発行します。これは NexusAI の
ネイティブ Gemini インターフェース（`/v1beta`）と正確に一致します。
`nexusai run gemini` はこれを自動的に構成します。

- `GOOGLE_GEMINI_BASE_URL` → アクティブな NexusAI の Base URL（ルート、`/v1` なし）。
- `GEMINI_API_KEY` → 解決済みの NexusAI 認証情報（オプション／環境変数／コンテキスト）。
- `gemini-api-key` 認証を選択する `.gemini/settings.json` を含む、**一時的で隔離された `GEMINI_CLI_HOME`**。これにより、保存済みの Google OAuth セッション（Code Assist）が NexusAI 向けの起動設定を上書きすることはありません。終了後に削除されます。
- **環境変数の衛生管理**：子プロセスの環境から `GOOGLE_API_KEY`、
  `GOOGLE_GENAI_USE_VERTEXAI`、`GOOGLE_GENAI_USE_GCA`（認証先を Vertex/Code Assist
  に変更する可能性があるもの）を除去し、念には念を入れたフォールバックとして
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` を設定します。他の `run` ターゲットにも、
  それぞれ競合する変数に対して同様の処理が適用されます。
- `--provider`／`--model` に基づく `--model <id>` の挿入。

```bash
nexusai run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Gemini のワークスペース信頼ガードはヘッドレスモードでも適用されます。`--skip-trust`
を自分で渡す（または対話形式でディレクトリを信頼する）必要があります。ランチャーは
意図的にこのガードを回避しません。このランチャーは **ACP 登録**
（`src/lib/acp/registry.ts`、`gemini --acp`）とは別のものであり、後者は引き続き
`/dashboard/acp-agents` 用のエージェントプロトコル統合です。

---

## インストールされているAntigravity CLIを更新する

Antigravity CLIを実行するマシンで、次を使用します。

```bash
nexusai runtime update-agy
agy --version
```

このコマンドは、端末のPATHで`agy` (`agy.exe`ではWindows) を検索し、 Googleの[ネイティブ アップデータ](https://antigravity.google/docs/cli/reference#command-line-subcommands)を実行します。アップデーターは最新のリリースを選択し、その結果を端末に報告します。インストールするには、 Googleへのネットワーク アクセスと書き込み権限が必要です。ネットワークにプロキシが必要な場合は、コマンドを実行する前に端末で`HTTPS_PROXY`設定します。更新が完了したら、実行中のAntigravityセッションを再起動します。

---

## DeepSeekハーネス (`dsh`) 手動

`nexusai launch deepseek`ファイルに触れることなく 1 つのセッションに対してDeepSeekハーネスを設定します ( [LAUNCH.md](./LAUNCH.md)参照)。代わりに永続的なセットアップを使用するには、ハーネスを自分でNexusAIに向けます。 `setup-*`コマンドやそのためのダッシュボード カードはありません。

DeepSeekハーネスは、 DeepSeekメッセージAPI ( Anthropicメッセージ形式) と通信し、 `<base>/v1/messages`にポストします。 NexusAIそのルートを提供します。

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the NexusAI root
export DEEPSEEK_API_KEY=<your NexusAI key>
dsh web
```

- **ベースURL。**上記のように、 `/v1`なしでNexusAIルートを使用します。 ハーネスは`/v1/messages`を追加します。 正確な最終`/v1`セグメントを再利用するため、 `http://127.0.0.1:20128/v1`同じURLを与えます。 他のパス接頭辞はすべて`/v1/messages`の前に残ります。 `http://host/api` `/api/v1/messages`に投稿します。 値は、資格情報、クエリ、またはフラグメントのないHTTP(S) URLである必要があります。
- **読まれるところ。**ハーネスは、 `dsh`を開始する環境または`$DSH_HOME/.env`からその変数を読み取ります。プロジェクト ディレクトリ内の`.env`は意図的に無視されます。
- **鍵。** `DEEPSEEK_API_KEY` 、 `anthropic-version`とともに`x-api-key`として送信されます。 NexusAIそのペアをAPIキーとして受け入れるため、そこにNexusAIキーを置きます。
- **モデルリスト。**ハーネスは、公式のDeepSeekオリジンでのみ`/models`を要求します。 NexusAIを介してモデルはリストされないため、 `$DSH_HOME/profiles/<profile>/cordis.patch.yml`の`llm-deepseek`エントリで必要なモデルを宣言し、保持するフィールドを再記述します。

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

  `models`を置き換えると、リスト全体が置き換えられます。モデル ID は変更されずにNexusAIになります。

- **セッションID。**ハーネスはセッション ID を`x-deepseek-harness-session-id`で送信します。 NexusAIそのヘッダーを読み取らないため、セッションによるアカウントの固定は会話の最初のメッセージにフォールバックします。

---

## 実環境スモークスイープ（オプトイン）

決定論的な起動プランの回帰テストは CI で実行されます（`tests/unit/cli/run-command.test.ts`、
`tests/unit/cli/run-execution.test.ts`）。実際の NexusAI サーバーに対して実際のバイナリを検証するために、
オプトイン形式のテストハーネスが `tests/integration/upstream-cli-smoke.int.test.ts` に用意されています。
これは自動的には実行されません（`RUN_CLI_SMOKE=1` が設定されていない限り、すべてのサブテストがスキップされます）。
認証情報は値ではなく環境変数名で渡され、記録される出力からキー形式の文字列が編集除去されます。
また、バイナリがインストールされていないターゲットはスキップされ、失敗は単純な真偽値ではなく
認証 / アップストリーム / 設定に分類されます。

```bash
RUN_CLI_SMOKE=1 \
NEXUSAI_SMOKE_BASE_URL="http://localhost:20128" \
NEXUSAI_SMOKE_MODEL="<provider/model>" \
NEXUSAI_SMOKE_API_KEY_ENV="NEXUSAI_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

オプション: `NEXUSAI_SMOKE_TARGETS="codex,opencode,qwen,omp"`スイープを制限します。 `NEXUSAI_SMOKE_TIMEOUT_MS` 、ターゲットごとの 120 秒のタイムアウトをオーバーライドします。

---

## 切断、再接続、またはアンインストール

`nexusai config disconnect <tool>` Claudeコード (`claude`) またはCodex (`codex`) からNexusAI取り出します。 NexusAIより前のバックアップが存在する場合、そこに設定されていた値が戻されます。 `~/.codex/auth.json`のCodex `OPENAI_API_KEY`は例外です。削除されるだけで復元されることはありません。そのため、キーを持っている場合は自分で元に戻してください。 `nexusai config reconnect <tool>`ツールの接続中に作成された最新のバックアップからNexusAI設定をコピーして戻します。どちらもNexusAI停止した状態でも動作します。ツール自体のファイルを編集し、 `<DATA_DIR>/backups/<tool>/`内のバックアップを再利用します。 [NexusAI自体に到達できない場合」](../architecture/RESILIENCE_GUIDE.md#when-nexusai-itself-is-unreachable)を参照してください。

Claudeコードは、その`env.ANTHROPIC_BASE_URL` NexusAIのポート上のローカルホスト アドレスである場合、またはURL NexusAIそこに書き込まれた場合、 NexusAIに接続されているものとしてカウントされます。ダッシュボードの適用と`nexusai config set claude` 、 `<DATA_DIR>/cli-tools/claude-gateway-urls.json`に書き込む各URLを記録します。他のURLは独自のプロバイダーであり、 `disconnect`が復元し、 `reconnect`が置き換えます。ダッシュボード カードでも同じテストが使用されます。 `settings.json`に手動で入力したリモートまたはトンネルURL 、 NexusAIから適用するとカウントされます。

`nexusai uninstall`グローバル npm パッケージを削除し、データ ディレクトリを保持します。 `nexusai uninstall --full` 、クライアント構成のバックアップをデータ ディレクトリからコピーした後、データ ディレクトリも消去します。 「[アンインストール ガイド」](./UNINSTALL.md)を参照してください。

## 関連項目

- [Claude Code の設定](./CLAUDE-CODE-CONFIGURATION.md) — Claude Code の詳細ガイド
- [Codex CLI の設定](./CODEX-CLI-CONFIGURATION.md) — 初回のみ必要な `[model_providers.nexusai]` の基本セットアップ
- [リモートモード](./REMOTE-MODE.md) — コンテキスト、スコープ付きアクセストークン、リモートサーバーの操作
- [CLI ツールリファレンス](../reference/CLI-TOOLS.md) — サポートされるツールとダッシュボードページの完全な一覧
- [セットアップガイド](./SETUP_GUIDE.md) — インストール方法と初回起動時のオンボーディング
- [セッション アフィニティ](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account)— `sessionAffinityTtlMs` 、 Qoderを含む任意のプロバイダーのセッションごとに 1 つのアカウントを保持します。デフォルトの`0`ではオフのままです
- [アンインストール ガイド](./UNINSTALL.md)—クライアント構成を元に戻し、 NexusAIを削除する
