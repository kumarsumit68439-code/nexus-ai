# Remote Mode (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Kjør `nexusai`-CLI-en på den bærbare datamaskinen din mens NexusAI kjører et annet sted
(en VPS, en hjemmeserver eller en annen maskin på Tailnet-nettverket ditt). Du logger inn én gang med
`nexusai connect`, og fra da av rettes **alle** CLI-kommandoer mot den eksterne
serveren — samme kommandoer, samme utdata, bare kjørt mot den eksterne serveren.

Det finnes ikke noe ekstra verktøy som må installeres: ekstern modus bruker den vanlige `nexusai`-CLI-en
sammen med omfangsbegrensede **tilgangstokener**.

```bash
npm install -g nexusai                 # den vanlige CLI-en
nexusai connect 192.168.0.15           # logg inn (passord → omfangsbegrenset token)
nexusai models list                    # ← viser nå modellene på den EKSTERNE serveren
nexusai configure codex                # ← skriver en lokal Codex-profil fra den eksterne katalogen
```

---

## Slik fungerer det

```
den bærbare datamaskinen din             ekstern NexusAI (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ nexusai-CLI      │  POST /api/cli/connect  (passord → token)          │
│  kontekst: vps     │ ───────────────►  │ utsteder et omfangsbegrenset   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ alle administrasjonsruter,     │
│ skriver oppsett    │ ◄───────────────  │ kontrollert mot tokenomfanget  │
│ LOKALT             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Kontekster** lagrer én server hver (`~/.nexusai/config.json`, `chmod 600`).
  `nexusai contexts use <name>` bytter den aktive serveren; `default` er lokal.
- **Tilgangstokener** (`oma_live_…`) autoriserer administrasjonskommandoer. De er
  forskjellige fra API-nøkler for inferens (`sk-…`, som brukes for `/v1/chat/completions`).
- Bare SHA-256-hashen av et token lagres på serversiden. Klarteksten vises
  **én gang**, ved opprettelse.

---

## Kobler til

### Med administrasjonspassordet (bootstrap)

```bash
nexusai connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Passordflyten gir en** admin** token som standard (du har passordet, slik at du allerede har full kontroll). Downscope med `--scope`:

```bash
nexusai connect 192.168.0.15 --scope write
```

Alternativer: `--port <p>` (når verten ikke har noen), `--name <ctx>` (kontekstnavn), `--scope read|write|admin`. En full URL æres som den er: `nexusai connect https://omni.example.com`.

Når serveren har aktivert dashbord-tofaktorautentisering (Settings → Security), blir bare passordet nektet: CLI ber deretter om koden fra autentiseringsappen (eller en gjenopprettingskode). Send den foran med `--totp <code>` for ikke-interaktiv bruk.

Passordflyten følger dashbordets påloggingspolicy. Når OIDC er den eneste påloggingsstien, eller pålogging med kun passord er på, nektes `nexusai connect` med `403` på samme måte som en dashboard-passordpålogging er; i tilgangsnøkkelmodus fungerer det fortsatt fra verten selv. Bruk et forhåndsgenerert token i stedet (neste seksjon).

### Med en forhåndsgenerert token

Generer et scoped token i dashbordet (eller med `nexusai tokens create`) og lim det inn — uten passord:

```bash
nexusai connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI validerer den via `GET /api/cli/whoami` og lagrer den som den aktive konteksten.

---

## Omfang

Tre hierarkiske nivåer (`admin ⊃ write ⊃ read`):

| Omfang  | Kan gjøre                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------- |
| `read`  | vise/inspisere — `models list`, `providers status`, `logs`, `usage`, `cost`                    |
| `write` | read **+** konfigurere/bruke — `setup-codex`, `keys add`, `config set`, kombinasjoner          |
| `admin` | write **+** administrere — CRUD for `tokens`, legge til leverandører, tjenester, policy, oauth |

Serveren utleder hvilket omfang hver rute krever fra HTTP-metoden
(`GET`→read, endringer→write), i tillegg til en admin-tillatelsesliste for sensitive områder
(`/api/cli/tokens`, endringer av `/api/providers`, `/api/oauth`, `/api/services`, …).
Et token med utilstrekkelig omfang får `403` med en tydelig melding.

> Ruter som starter prosesser (`/api/services/*`, `/api/mcp/*`, …), forblir
> **begrenset til loopback** — et eksternt token kan aldri nå dem, uansett omfang.

---

## Koble til Antigravity på en ekstern installasjon

Antigravity bruker Googles samtykkeskjerm for førstepartsapper/innebygde apper. Google
utsteder bare autorisasjonskoden når **loopback-viderekoblingen**
(`http://127.0.0.1:<port>/callback`) er **tilgjengelig fra nettleseren som
godkjenner påloggingen**. På en ekstern VPS-installasjon befinner denne loopback-adressen
seg på serveren, ikke på maskinen din, så samtykkeskjermen **henger for alltid og
sender aldri ut noen kode** — den vanlige reserveløsningen med å «lime inn callback-URL-en»
har ingenting å lime inn. (Dette er en begrensning hos Google: den samme hengingen
oppstår i enhver proxy som bruker den medfølgende Antigravity-skrivebordsklienten,
ikke bare NexusAI.)

Dashbordet oppdager dette før du blir sittende fast: Hvis du åpner **Providers → Antigravity →
Connect** fra en adresse som ikke er localhost, erstattes den generelle meldingen om å
«kopiere callback-URL-en» med de to løsningene nedenfor, hver med verten og porten din
allerede fylt ut. (En LAN-adresse teller — `192.168.x.x` er ikke localhost når det
gjelder denne callback-en.)

Det finnes to støttede måter å koble Antigravity til en ekstern NexusAI på.

### Alternativ A — lokal påloggingshjelper (anbefalt)

Kjør OAuth på **din egen datamaskin**, der `127.0.0.1` er tilgjengelig. Hjelperen
kommuniserer direkte med Google, slik at samtykket fullføres der dashbordversjonen
ikke kan gjøre det.

**Hvis du allerede er tilkoblet** (`nexusai connect <host>`), trenger du ikke
kopiere noe — hjelperen leverer legitimasjonen til denne installasjonen for deg:

```bash
# På din LOKALE maskin (krever Node.js + en nettleser):
nexusai connect 192.168.0.15        # én gang — oppretter et konteksttoken med administratortilgang
npx nexusai login antigravity
#   ↳ åpner Google-samtykket, fanger opp callback-en på en lokal loopback-port,
#     utveksler den og POST-er legitimasjonen til den aktive konteksten:
#
#   Antigravity koblet til på http://192.168.0.15:20128 (tilkobling abc123).
#   Ingenting å lime inn — du kan lukke denne terminalen.
```

Overføringen skjer automatisk når den aktive konteksten peker mot en annen
maskin. Fremtving dette i begge retninger med `--push` / `--no-push`, eller velg en
bestemt kontekst med `--context <name>`.

**Hvis maskinen din ikke kan nå VPS-en** (brannmur, ingen SSH, fysisk isolert arbeidsplass),
fungerer hjelperen likevel — den _trenger_ bare Google. Bruk `--no-push`, eller la
overføringen mislykkes: Da skriver den ut datablokken i stedet for å forkaste en
autorisasjon du allerede har fullført.

```bash
npx nexusai login antigravity --no-push
#   nexusai-cred-v1.eyJ2IjoxLCJ...
```

Deretter går du til det **eksterne** dashbordet: **Providers → Antigravity → Connect**, og limer
inn `nexusai-cred-v1.…`-datablokken i feltet **Step 2** (det godtar enten en
callback-URL eller en legitimasjonsblokk). NexusAI dekoder den, kjører Cloud Code-
oppsettet på serversiden og lagrer tilkoblingen.

> Datablokken inneholder et oppdateringstoken — behandle den som et passord. Ved automatisk
> overføring sendes den én gang via kontekstens autentiserte tilkobling; ved innliming
> sendes den via dashbordtilkoblingen. Uansett lagres den kryptert, og en
> vellykket overføring skriver den aldri ut i terminalen.

Flagg: `--no-browser` (skriv ut URL-en i stedet for å åpne den automatisk), `--port <n>`
(lås loopback-porten), `--timeout <ms>`, `--push` / `--no-push` (overstyr den
automatiske leveringen), `--context <name>` (velg en bestemt kontekst).

### Alternativ B — lokal SSH-videresendingstunnel

Hvis du har SSH-tilgang til VPS-en, videresender du dashbordporten slik at
loopback-callback-en sendes tilbake til serveren gjennom tunnelen:

```bash
# På din LOKALE maskin:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# åpne deretter http://localhost:20128 i din LOKALE nettleser og koble til Antigravity
# på vanlig måte — viderekoblingen til 127.0.0.1:20128/callback når nå VPS-en via SSH.
```

Fordi du åpner dashbordet som `localhost:20128`, fullføres Google-samtykket,
og callback-en leveres til serveren gjennom den samme tunnelen — ingen datablokk
er nødvendig. Hold tunnelen åpen til tilkoblingen vises som aktiv.

I motsetning til leverandørene med fast loopback nedenfor er **én videresending nok**
her: Antigravity-callback-en bruker selve dashbordporten, så det finnes ingen
sekundær leverandørspesifikk port som må legges i tunnel.

> Et fullstendig headless-alternativ (ingen hjelper, ingen tunnel) er å konfigurere
> **din egen** Google OAuth-weblegitimasjon + en offentlig base-URL; se leverandørens
> OAuth-miljøvariabler. De to alternativene ovenfor krever ikke noe ekstra Google-oppsett.

---

## Koble til Codex / Grok på en ekstern installasjon (tilbydere med fast loopback)

Codex, xAI (`xai-oauth`) og Grok CLI (`grok-cli`) registrerer en** fikset** loopback `redirect_uri` med deres oppstrøms OAuth app. NexusAI kan ikke endre det — leverandøren sender alltid nettleseren tilbake til den samme hardkodede adressen:

| Leverandør  | Fast tilbakeringing leverandøren omdirigerer til |
| ----------- | ------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`            |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                |

`localhost` det betyr** maskinen som kjører nettleseren** , mens NexusAIPKCE tilbakeringingsserver lytter på** serverens** loopback. Åpne dashbordet på en LAN adresse som `http://192.168.0.15:20128` og de to møtes aldri: autorisasjonskoden leveres til din egen bærbare pcs `localhost:1455`, der ingenting lytter, og leverandøren mislykkes med påloggingen uten å se en feil.

Dashbordet oppdager dette før du åpner popup-vinduet og viser tunnelkommandoen i stedet for å la påloggingen feile stille (#8046).

### Fiks — fremover** både** havner

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

To videresendinger kreves, og videresending mislykkes fortsatt:

- **`20128`** (dashbordporten) gjør originalen true-localhost, som er det som får NexusAI til å starte PKCE tilbakeringingsserveren i det hele tatt — en LAN opprinnelse når aldri den grenen.
- **`1455`** (leverandørens faste tilbakeringingsport) er der nettleseren sendes tilbake til; den må gå gjennom til serverens loopback.

Bytt ut `1455` for `56121`/`56122` når du kobler til xAI eller Grok CLI, og `20128` for din faktiske dashbordport. Hold tunnelen åpen til forbindelsen vises som aktiv.

> **Ingen SSH -tilgang?** Codex og Grok CLI godtar også en limt token — the** Lim inn API nøkkel** /** Importer auth.json** fanen i koblingsdialogen. Den banen har ingen tilbakeringing, så den fungerer fra hvilken som helst opprinnelse. Codex godtar i tillegg et token for bare tilgang eller en `~/.codex/auth.json` session blob. Et ugjennomsiktig Codex personlig tilgangstoken (`at-...`) går i** Tilgangstoken** fanen. Kontoen sjekkes før tokenet lagres. Tokenet har en begrenset levetid og bør roteres, selv når utstederen ikke tilbyr noen utløpsdato. Sletting av den lokale tilkoblingen opphever ikke oppstrømstokenet. Tilbakekall det på https://chatgpt.com/admin/access-tokens. Dette er kompatibilitet med en offisiell legitimasjon for en pålitelig privat distribusjon, ikke en godkjenning. Den dedikerte siden med tilgangstoken beskriver for øyeblikket Business og Enterprise arbeidsområder; de generiske Codex autentiseringsdokumentene beskriver fortsatt Enterprise.

---

## Administrere tokens

```bash
nexusai tokens create --name "laptop" --scope write [--expires 30]
#   ↳ skriver ut hemmeligheten ÉN gang — kopier den nå
nexusai tokens list                 # maskert: id, navn, scope, prefiks, status, utløp
nexusai tokens revoke <id|prefix>   # trekk tilbake umiddelbart
nexusai tokens scopes               # forklarer de tre scopene
```

`tokens`-kommandoer krever en **admin**-legitimasjon. Du kan også administrere tokens i dashboardet under **Innstillinger → Tilgangstokens** (opprett, trekk tilbake, kopier én gang).

Et token kan aldri utstedes med mer privilegium enn det opprettende er innehaver av. Et `admin`-token kan bare opprettes av operatøren: dashboard-økten, den lokale CLI-en på selve serveren, eller `nexusai connect` med passordet. Maskinlegitimasjoner (et `admin`-tilgangstoken, eller en API-nøkkel med scopet `manage`/`admin`) kan bare utstede `write`- og `read`-tokens. Hvis de ber om `--scope admin`, returneres `403`. Å deaktivere innlogging åpner ikke for utstedelse: et tilgangstoken med hvilket som helst scope er en legitimasjon de alltid autentiserte rutene godtar, så et anonymt kall får `401` på alle scopes.

---

## Konfigurere et kodeverktøy for CLI fra den eksterne katalogen

`nexusai configure` leser den **aktive serverens** modellkatalog i sanntid og skriver en konfigurasjon på **din** maskin.

```bash
nexusai configure codex
#   Leverandører: glm, kmc, ollamacloud, opencode-go, …
#   Leverandør: glm
#   Modell-id: glm/glm-5.2
#   ✔ Skrev ~/.codex/glm52.config.toml
#   Bruk den:  codex --profile glm52

# ikke-interaktivt
nexusai configure codex --provider glm --model glm/glm-5.2 --name glm52

# hold en ofte brukt modell øverst i den interaktive velgeren
nexusai configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Velgeren lagrer bare modell-ID-er (aldri URL-er eller legitimasjoner) i den lokale filen `model-preferences.json`, avgrenset per kontekst og CLI-mål. Favoritter vises før nylige valg. Bruk `--unfavorite` for å fjerne en valgt modell fra listen for den konteksten og målet.

Den skrevne profilen refererer til inferensnøkkelen via miljøvariabelen `NEXUSAI_API_KEY`. Hemmeligheten skrives aldri til disk. For det engangsoppsettet av Codex-basen (blokken `[model_providers.nexusai]`), se [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Starte et CLI mot eksternt (ingen konfigurasjon skrevet)

`nexusai run <target>` respekterer også den aktive konteksten: base-URL-en til den eksterne serveren og kontekstens legitimasjon injiseres bare i den startede prosessen.

```bash
nexusai connect 192.168.0.15
nexusai run claude   --model openai/gpt-5.4          # Claude Code → eksternt
nexusai run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
nexusai run opencode --model glm/glm-5.2 -- run "reply OK"

# Forhåndsvis nøyaktig hva som ville blitt startet (kun miljønavn, aldri verdier):
nexusai run codex --dry-run --json
```

Mål: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (eneste kilde: `bin/cli/cli-manifest.mjs`). Qwen og Gemini kjører med et midlertidig isolert hjem som fjernes ved avslutning, slik at oppstarten aldri berører eller lekker inn i din personlige verktøykonfigurasjon.

### Oppsettskommandoer per CLI

Hvert støttede CLI har en eksternt bevisst oppsettskommando (alle respekterer den aktive konteksten, eller `--remote <url> --api-key <key>`):

| CLI         | Kommando                   | Hva den skriver                                                                                                                                                                                        |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Codex       | `nexusai setup-codex`    | `~/.codex/<name>.config.toml`-profiler (per modell)                                                                                                                                                    |
| Claude Code | `nexusai setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per modell)                                                                                                                                                 |
| OpenCode    | `nexusai setup-opencode` | `~/.config/opencode/opencode.json`: leverandøren `nexusai` med openai-kompatibelt API og alle katalogmodellene (kjør `opencode -m nexusai/<model>`)                                                |
| Cline       | `nexusai setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI-modus) + skriver ut innstillingene for VS Code-utvidelsen å lime inn (OpenAI-kompatibel, Base URL **uten** `/v1`)                                      |
| Kilo Code   | `nexusai setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code-innstillinger `kilocode.*`: OpenAI-kompatibel, Base URL **med** `/v1`                                                                                  |
| Continue    | `nexusai setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI): `provider: openai`, `apiBase` **med** `/v1`, nøkkel via `${{ secrets.NEXUSAI_API_KEY }}`                                                   |
| Cursor      | `nexusai setup-cursor`   | skriver ut stegene i appen (Settings → Models → Override OpenAI Base URL **med** `/v1` + nøkkel + modell). Cursors konfigurasjon er en ugjennomsiktig SQLite-database, så den gjelder bare chatpanelet |
| Roo Code    | `nexusai setup-roo`      | skriver en Roo-importfil i JSON (`~/.nexusai/roo-settings.json`) + setter `roo-cline.autoImportSettingsPath` + skriver ut UI-stegene (OpenAI-kompatibel, Base URL **med** `/v1`)                     |
| Crush       | `nexusai setup-crush`    | `~/.config/crush/crush.json`: leverandøren `openai-compat`, `base_url` **med** `/v1`, nøkkel via `$NEXUSAI_API_KEY`                                                                                  |
| Zed         | `nexusai setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.nexusai`, `api_url` **med** `/v1`, nøkkelen leses av Zed fra `$NEXUSAI_API_KEY` (skrives aldri)                                  |
| Goose       | `nexusai setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **uten** `/v1` + `GOOSE_MODEL`) + env-oppskrift                                                                                 |
| Aider       | `nexusai setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **uten** `/v1` + `model: openai/<id>`) + env-oppskrift (`aider --message --yes`)                                                                                |
| Qwen Code   | `nexusai setup-qwen`     | `~/.qwen/settings.json`, V4-oppføringen `modelProviders.openai` + `NEXUSAI_API_KEY` i `~/.qwen/.env`                                                                                                 |

```bash
# OpenCode (openai-kompatibel leverandør, alle katalogmodellene, ekstern VPS)
nexusai setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
nexusai setup-opencode --only glm,kimi        # behold bare matchende modeller
opencode -m nexusai/glm/glm-5.2 "..."          # eksporter NEXUSAI_API_KEY først
```

> OpenCode har også en rikere **plugin**-integrasjon: `nexusai setup opencode`
> (nå eksternt bevisst via `--remote`) installerer `@nexusai/opencode-plugin`.
> `setup-opencode` er det lettvekts openai-kompatible alternativet. API-nøkkelen
> refereres via `{env:NEXUSAI_API_KEY}`, og den skrives aldri til disk.
>
> På OpenCode v2 bruker du i stedet `@nexusai/opencode-plugin-v2`: samme katalog,
> men en annen lasterkontrakt. Den leser nøkkelen fra OpenCodes egen legitimasjonslagring
> når integrasjonen er koblet til, så en ekstern gateway trenger ingen nøkkel i `opencode.json` i det hele tatt.

---

## Administrere kontekster (bytte mellom servere)

En **kontekst** er en lagret server (baseUrl + legitimasjon + omfang). `nexusai connect`
oppretter en og gjør den aktiv; fra da av vil hver kommando rette seg mot den. Administrer og
bytt mellom dem med `nexusai contexts`:

```bash
nexusai contexts list            # alle kontekster; den aktive er merket ●
nexusai contexts current         # den aktive serveren, autentiseringsstatus, omfang
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote NexusAI (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Bytt servere** — hver påfølgende kommando følger den aktive konteksten:

```bash
nexusai contexts use vps         # → alle kommandoer treffer nå den eksterne VPS-en
nexusai tokens list              #   (kjører mot VPS-en)

nexusai contexts use default     # → tilbake til localhost
nexusai tokens list              #   (kjører mot den lokale serveren)
```

**Legg til en kontekst manuelt** (i stedet for `connect`), inspiser, eller gi nytt navn:

```bash
nexusai contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
nexusai contexts show staging    # fullstendige detaljer for én kontekst
nexusai contexts rename staging stg
```

**Fjern en kontekst** — ber om bekreftelse; bruk `--yes` for å hoppe over
(nødvendig for skript / ikke-interaktive skall, som ellers trygt vil avvise):

```bash
nexusai contexts remove stg --yes
```

> `default` (localhost) kan ikke fjernes. Fjerning av den aktive konteksten faller tilbake
> til `default`. Tips: fjerning av en kontekst sletter kun den **lokalt** lagrede legitimasjonen —
> tilbakekall tokenet på serveren med `nexusai tokens revoke <id>` for å faktisk avslutte tilgangen.

**Eksporter / importer** kontekster (f.eks. for å flytte dem mellom maskiner). Eksport utelater
legitimasjon som standard, inkludert legitimasjon lagret av fil-fallback. Bruk
`--include-secrets` eksplisitt når en bærbar sikkerhetskopi som inneholder legitimasjon er nødvendig:

```bash
nexusai contexts export --out contexts.json     # redigert; standard destinasjon: stdout
nexusai contexts export --include-secrets --out private-contexts.json
nexusai contexts import contexts.json            # overskriv; --merge for å beholde eksisterende
nexusai contexts migrate --yes                  # flytt eldre klartekst-tokens til nøkkelring
```

`--include-secrets` løser opp nøkkelringreferanser før eksport og mislykkes hvis en
referert legitimasjon ikke kan leses. `--no-secrets` har alltid forrang.
Eksportfiler skrives atomisk med modus `0600`. Behandle en eksplisitt
hemmelighetsbærende eksport som hemmelig materiale. På hodeløse systemer uten en brukbar OS-nøkkelring,
faller CLI tilbake til `config.json` med modus `0600` og skriver ut en
engangsadvarsel; en standard eksport forblir redigert i denne modusen.

---

## Rask ende-til-ende-kontroll

En livssyklus som kan kopieres og limes inn for å verifisere et eksternt oppsett fra bunnen av — koble til, opprett et
token med begrenset omfang, rut en kommando, bytt tilbake og rydd opp. Erstatt
`192.168.0.15` med serverens vertsnavn/IP-adresse (Tailscale, LAN eller en offentlig
`https://…`-URL).

```bash
# 1. Koble til (passord → admin-token, lagret som en kontekst som blir aktiv)
nexusai connect 192.168.0.15                 # eller: --key oma_live_xxxx  (uten passord)
nexusai contexts current                     # viser den eksterne serveren + omfang

# 2. Bruk den — administrasjonskommandoer kjøres nå mot den eksterne serveren
nexusai tokens create --name laptop --scope read   # opprett et token med snevrere omfang
nexusai tokens list                                 # maskert liste fra den eksterne serveren

# 3. Bytt frem og tilbake
nexusai contexts use default                 # → lokal
nexusai contexts use 192-168-0-15            # → ekstern igjen (navn fra `contexts list`)

# 4. Rydd opp. MERK: `contexts remove` sletter bare den LOKALE påloggingsinformasjonen —
#    den tilbakekaller IKKE tokenet på serveren. Tilbakekall det først på serversiden hvis du
#    faktisk vil oppheve tilgangen.
nexusai tokens revoke <id|prefix>            # opphever tilgangen på serveren
nexusai contexts remove 192-168-0-15 --yes   # fjern den lokale konteksten (selv om den er aktiv → går tilbake til default), uten spørsmål
```

> `--yes` gjør `contexts remove` ikke-interaktiv (påkrevd i skript/CI; uten
> dette avviser et ikke-interaktivt skall handlingen på en trygg måte i stedet for å bli hengende). Hvis den
> **aktive** konteksten fjernes, brukes `default` automatisk i stedet.

---

## Sikkerhetsmerknader

- Tokenet vises i klartekst én gang; bare SHA-256-hashen lagres permanent (på samme måte som API-nøkler).
- `nexusai connect` gjenbruker sperren mot brute-force-angrep ved innlogging samt revisjonsloggingen.
- Bruk helst HTTPS eller et Tailnet til transporten. En ren vertsadresse bruker som standard `http://`
  for å gjøre bruk på LAN/Tailscale enklere — oppgi en fullstendig `https://…`-URL for TLS.
- Den foretrukne lokale kontekstfilen er `~/.nexusai/config.json` (`chmod 600`)
  og inneholder bare en `credentialRef`; selve tokenet lagres i operativsystemets
  nøkkelring (`keytar`) og skrives aldri ut i logger. Hodeløse installasjoner uten en
  fungerende innebygd nøkkelring bruker den samme `0600`-filen som en eksplisitt reserveløsning og
  viser en advarsel én gang. Bruk `nexusai contexts migrate --yes` etter at du har installert en
  nøkkelringbackend.

---

## API-endepunkter (referanse)

| Metode | Rute                  | Autentisering              | Omfang                          |
| ------ | --------------------- | -------------------------- | ------------------------------- |
| POST   | `/api/cli/connect`    | passord; 2FA hvis aktivert | — (offentlig, passordbeskyttet) |
| GET    | `/api/cli/whoami`     | tilgangstoken              | read                            |
| GET    | `/api/cli/tokens`     | tilgangstoken              | admin                           |
| POST   | `/api/cli/tokens`     | tilgangstoken              | admin                           |
| DELETE | `/api/cli/tokens/:id` | tilgangstoken              | admin                           |

Se [openapi.yaml](../openapi.yaml) for fullstendige skjemaer.
