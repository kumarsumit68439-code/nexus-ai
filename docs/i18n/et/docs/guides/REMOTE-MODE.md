# Remote Mode (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Käivita `nexusai` CLI oma sülearvutis, samal ajal kui NexusAI ise töötab kusagil mujal
(VPS-is, koduserveris või mõnes teises sinu Tailneti masinas). Logid ühe korra sisse käsuga
`nexusai connect` ning seejärel sihib **iga** CLI-käsk seda kaugserverit
— samad käsud, sama väljund, kuid need käivitatakse kaugserveri suhtes.

Teist tööriista pole vaja installida: kaugkasutusrežiim kasutab tavalist `nexusai` CLI-d
koos piiratud õigustega **juurdepääsutõenditega**.

```bash
npm install -g nexusai                 # tavaline CLI
nexusai connect 192.168.0.15           # logi sisse (parool → piiratud õigustega tõend)
nexusai models list                    # ← loetleb nüüd KAUGSERVERI mudelid
nexusai configure codex                # ← loob kaugkataloogi põhjal kohaliku Codexi profiili
```

---

## Kuidas see töötab

```
sinu sülearvuti                          NexusAI'i kaugserver (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ nexusai CLI      │  POST /api/cli/connect  (parool → tõend)           │
│  kontekst: vps     │ ───────────────►  │ väljastab piiratud õigustega   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ juurdepääsutõendi; iga haldus-  │
│ kirjutab seadistus-│ ◄───────────────  │ marsruut kontrollib tõendi     │
│ failid KOHALIKULT  │                   │ õigustaset                     │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontekstid** salvestavad igaüks ühe serveri (`~/.nexusai/config.json`, `chmod 600`).
  `nexusai contexts use <name>` vahetab aktiivset serverit; `default` on kohalik.
- **Juurdepääsutõendid** (`oma_live_…`) lubavad kasutada halduskäske. Need
  erinevad inferentsi API-võtmetest (`sk-…`, mida kasutatakse marsruudil `/v1/chat/completions`).
- Serveri poolel salvestatakse ainult tõendi SHA-256 räsi. Lihttekstina kuvatakse seda
  loomisel **ainult üks kord**.

---

## Ühendamine

### Haldusparooliga (bootstrap)

```bash
nexusai connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Paroolivoog loob an** admin** vaikimisi token (teil on parool, nii et teil on juba täielik kontroll). Allakäik `--scope`:

```bash
nexusai connect 192.168.0.15 --scope write
```

Valikud: `--port <p>` (kui hostil seda pole), `--name <ctx>` (konteksti nimi), `--scope read|write|admin`. Täisväärtust URL austatakse sellisel kujul, nagu see on: `nexusai connect https://omni.example.com`.

Kui serveris on armatuurlaua kahefaktoriline autentimine lubatud (Settings → Security), keeldutakse ainult parooli andmisest: CLI küsib seejärel autentimisrakendusest koodi (või taastekoodi). Andke see mitteinteraktiivseks kasutamiseks ette `--totp <code>`.

Paroolivoog järgib armatuurlaua sisselogimispoliitikat. Kui OIDC on ainus sisselogimistee või ainult pääsukoodiga sisselogimine on sisse lülitatud, keeldutakse `nexusai connect` koos `403` samamoodi nagu armatuurlaua parooli sisselogimine; ainult parooli režiimis töötab see ikkagi hostist endast. Kasutage selle asemel eelnevalt loodud märki (järgmine jaotis).

### Eelgenereeritud märgiga

Looge armatuurlaual (või `nexusai tokens create` abil) ulatusega token ja kleepige see — parooli pole vaja:

```bash
nexusai connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI kinnitab selle `GET /api/cli/whoami` kaudu ja salvestab selle aktiivse kontekstina.

---

## Õigustasemed

Kolm hierarhilist taset (`admin ⊃ write ⊃ read`):

| Õigustase | Lubatud tegevused                                                                              |
| --------- | ---------------------------------------------------------------------------------------------- |
| `read`    | loetlemine/vaatamine — `models list`, `providers status`, `logs`, `usage`, `cost`              |
| `write`   | read **+** seadistamine/rakendamine — `setup-codex`, `keys add`, `config set`, kombinatsioonid |
| `admin`   | write **+** haldamine — `tokens` CRUD, teenusepakkujate lisamine, teenused, reeglistik, oauth  |

Server tuletab iga marsruudi nõutava õigustaseme HTTP-meetodist
(`GET`→read, muudatused→write) ning tundlike funktsioonide admin-lubatud loendist
(`/api/cli/tokens`, `/api/providers` muudatused, `/api/oauth`, `/api/services`, …).
Ebapiisava õigustasemega tõend saab vastuseks `403` koos selge teatega.

> Protsesse käivitavad marsruudid (`/api/services/*`, `/api/mcp/*`, …) jäävad
> **ainult loopback-liidese kaudu kasutatavaks** — kaugjuurdepääsutõend ei pääse neile kunagi ligi, olenemata õigustasemest.

---

## Antigravity ühendamine kauginstallatsiooniga

Antigravity kasutab Google'i esimese osapoole / omarakenduse nõusolekukuva. Google
väljastab autoriseerimiskoodi ainult siis, kui **tagasisuunamise loopback-aadress**
(`http://127.0.0.1:<port>/callback`) on **sisselogimise kinnitanud brauserist
ligipääsetav**. VPS-i kauginstallatsiooni korral asub see loopback-aadress
serveris, mitte teie arvutis, mistõttu nõusolekukuva **jääb igaveseks ootele ega
väljasta kunagi koodi** — tavapärase varuvariandi „kleebi tagasikutse URL” puhul
pole midagi kleepida. (See on Google'i-poolne piirang: sama hangumine ilmneb igas
puhverserveris, mis kasutab komplekti kuuluvat Antigravity töölauaklienti, mitte
ainult NexusAI'is.)

Juhtpaneel tuvastab selle enne, kui kinni jääte: kui avate **Providers → Antigravity →
Connect** aadressilt, mis pole localhost, asendatakse üldine teade „kopeeri tagasikutse
URL” kahe alltoodud lahendusega, milles teie host ja port on juba sisestatud.
(Ka LAN-aadress läheb arvesse — selle tagasikutse seisukohast pole `192.168.x.x`
localhost.)

Antigravity ühendamiseks NexusAI'i kauginstallatsiooniga on kaks toetatud viisi.

### Variant A — kohalik sisselogimisabiline (soovitatud)

Käivitage OAuth **oma arvutis**, kus `127.0.0.1` on ligipääsetav. Abiline
suhtleb otse Google'iga, mistõttu saab nõusolekuprotsess lõpule jõuda seal, kus
juhtpaneeli versioon seda teha ei saa.

**Kui olete juba ühendatud** (`nexusai connect <host>`), pole vaja midagi
kopeerida — abiline edastab identimisteabe teie eest sellesse installatsiooni:

```bash
# Teie KOHALIKUS arvutis (vajab Node.js-i ja brauserit):
nexusai connect 192.168.0.15        # üks kord — loob administraatori ulatusega kontekstitõendi
npx nexusai login antigravity
#   ↳ avab Google'i nõusolekukuva, püüab tagasikutse kinni kohalikus loopback-pordis,
#     vahetab selle ning POSTib identimisteabe aktiivsesse konteksti:
#
#   Antigravity on ühendatud aadressil http://192.168.0.15:20128 (ühendus abc123).
#   Midagi pole vaja kleepida — võite selle terminali sulgeda.
```

Saatmine toimub automaatselt alati, kui aktiivne kontekst osutab teisele
masinale. Selle saab kummaski suunas sundida suvandiga `--push` / `--no-push` või
suunata kindlasse konteksti suvandiga `--context <name>`.

**Kui teie arvuti ei pääse VPS-ile ligi** (tulemüüriga blokeeritud, SSH puudub,
arvuti on võrgust eraldatud), töötab abiline ikkagi — see _vajab_ ainult Google'it.
Kasutage suvandit `--no-push` või laske saatmisel lihtsalt nurjuda: juba lõpule
viidud autoriseerimise hülgamise asemel kuvatakse varuvariandina identimisteabe
plokk.

```bash
npx nexusai login antigravity --no-push
#   nexusai-cred-v1.eyJ2IjoxLCJ...
```

Seejärel avage **kaugserveri** juhtpaneelil **Providers → Antigravity → Connect** ja
kleepige `nexusai-cred-v1.…` plokk väljale **Step 2** (see aktsepteerib nii
tagasikutse URL-i kui ka identimisteabe plokki). NexusAI dekodeerib selle, käivitab
serveris Cloud Code'i kasutuselevõtu ja salvestab ühenduse püsivalt.

> Plokk sisaldab värskendustõendit — käsitlege seda nagu parooli. Saatmise korral
> edastatakse see üks kord teie konteksti autenditud ühenduse kaudu; kleepimise korral
> teie juhtpaneeli ühenduse kaudu. Mõlemal juhul talletatakse see krüptitult ning
> õnnestunud saatmise korral ei kuvata seda kunagi teie terminalis.

Suvandid: `--no-browser` (URL-i kuvamine automaatse avamise asemel), `--port <n>`
(loopback-pordi fikseerimine), `--timeout <ms>`, `--push` / `--no-push` (automaatse
edastamise alistamine), `--context <name>` (kindla konteksti sihtimine).

### Variant B — SSH kohaliku pordiedastuse tunnel

Kui teil on VPS-ile SSH-ligipääs, edastage juhtpaneeli port nii, et
loopback-tagasikutse jõuaks tunneli kaudu tagasi serverisse:

```bash
# Teie KOHALIKUS arvutis:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# seejärel avage oma KOHALIKUS brauseris http://localhost:20128 ja ühendage Antigravity
# tavapäraselt — ümbersuunamine aadressile 127.0.0.1:20128/callback jõuab nüüd SSH kaudu VPS-i.
```

Kuna pääsete juhtpaneelile ligi aadressil `localhost:20128`, viiakse Google'i
nõusolekuprotsess lõpule ja tagasikutse edastatakse sama tunneli kaudu serverisse —
identimisteabe plokki pole vaja. Hoidke tunnel avatuna, kuni ühendus kuvatakse
aktiivsena.

Erinevalt allpool kirjeldatud fikseeritud loopback-aadressiga pakkujatest piisab
siin **ühest pordiedastusest**: Antigravity tagasikutse kasutab juhtpaneeli enda
porti, seega pole vaja tunnelida teist pakkujapõhist porti.

> Täielikult ilma kasutajaliideseta alternatiivina (ilma abilise ja tunnelita) saate
> seadistada **enda** Google OAuth-i veebirakenduse identimisteabe ja avaliku baas-URL-i;
> vaadake pakkuja OAuth-i keskkonnamuutujaid. Kumbki ülaltoodud variant ei vaja
> Google'is lisaseadistust.

---

## Codex / Grok ühendamine kauginstalli abil (fikseeritud silmuse pakkujad)

Codex, xAI (`xai-oauth`) ja Grok CLI (`grok-cli`) registreerivad a** fikseeritud** loopback `redirect_uri` nende ülesvoolu OAuth rakendusega. NexusAI ei saa seda muuta — pakkuja saadab brauseri alati tagasi samale kõvakodeeritud aadressile:

| Pakkuja     | Parandatud tagasihelistamine, kuhu teenusepakkuja ümber suunab |
| ----------- | -------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                          |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                              |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                              |

`localhost` seal tähendab** brauserit töötav masin** , samas kui NexusAIPKCE tagasihelistamisserver kuulab** serveri oma** loopback. Avage armatuurlaud LAN -aadressil (nt `http://192.168.0.15:20128` ja need kaks ei kohtu kunagi: autoriseerimiskood saadetakse teie sülearvuti `localhost:1455`, kus midagi ei kuula ja teenusepakkuja ebaõnnestub sisselogimisel, ilma et tekiks viga.

Armatuurlaud tuvastab selle enne hüpikakna avamist ja näitab tunneli käsku selle asemel, et lasta sisselogimisel vaikselt nurjuda (#8046).

### Parandage — edasi** mõlemad** sadamad

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Vaja on kahte edastamist ja ainult ühe edastamine ebaõnnestub:

- **`20128`** (armatuurlaua port) muudab lähtekoha tõeliseks kohalikuks hostiks, mistõttu NexusAI käivitab üldse PKCE tagasihelistamisserveri — a LAN päritolu ei jõua kunagi sellesse haru.
- **`1455`** (teenusepakkuja fikseeritud tagasihelistamisport) on see, kuhu brauser tagasi saadetakse; see peab läbima serveri loopbacki.

Vahetage `1455` `56121`/`56122` vastu, kui ühendate xAI või Grok CLI, ja `20128` oma tegeliku armatuurlaua pordi vastu. Hoidke tunnel avatuna, kuni ühendus kuvatakse aktiivsena.

> **Kas SSH pole juurdepääsu?** Codex ja Grok CLI aktsepteerivad ka kleebitud märgi — the** Kleepige API võti** /** Importige auth.json** ühendamise dialoogi vahekaart. Sellel teel pole tagasihelistamist, seega töötab see mis tahes päritolust. Codex aktsepteerib lisaks palja juurdepääsu luba või `~/.codex/auth.json` seansi blobi. Läbipaistmatu Codex isiklik juurdepääsuluba (`at-...`) läheb sisse** Juurdepääsuluba** sakk. Kontot kontrollitakse enne märgi salvestamist. Tokenil on piiratud kasutusiga ja seda tuleks pöörata, isegi kui väljastaja ei paku aegumist. Kohaliku ühenduse kustutamine ei tühista ülesvoolu luba. Tühista see https://chatgpt.com/admin/access-tokens. is See on ühilduvus usaldusväärse privaatse juurutamise ametliku mandaadiga, mitte kinnitusega. Spetsiaalsel juurdepääsulubade lehel kirjeldatakse praegu ettevõtte ja ettevõtte tööruume; üldised Codex autentimisdokumendid kirjeldavad endiselt Enterprise'i.

---

## Tokenite haldamine

```bash
nexusai tokens create --name "laptop" --scope write [--expires 30]
#   ↳ kuvab saladuse ÜKS kord — kopeeri see kohe
nexusai tokens list                 # maskeeritud: id, nimi, scope, eesliide, staatus, aegumine
nexusai tokens revoke <id|prefix>   # tühista kohe
nexusai tokens scopes               # selgitab kolme scope-ulatust
```

`tokens`-käsud nõuavad **admin**-mandaati. Tokeneid saab hallata ka armatuurlaual jaotises **Seaded → Juurdepääsutokenid** (loo, tühista, kopeeri üks kord).

Tokenit ei saa kunagi väljastada suurema õiguse ulatusega, kui selle looja omab. `admin`-tokeni saab luua ainult operaator: armatuurlaua seanss, kohalik CLI serveril endal või `nexusai connect` parooliga. Masinmandaadid (`admin`-juurdepääsutoken või API-võti `manage`/`admin`-ulatusega) saavad väljastada ainult `write`- ja `read`-tokeneid. Kui nad küsivad `--scope admin`, tagastatakse `403`. Sisselogimise väljalülitamine ei ava tokenite väljastamist: mis tahes ulatusega juurdepääsutoken on mandaat, mida alati autenditud marsruudid aktsepteerivad, seega saab anonüümne kutse igas ulatuses vastuseks `401`.

---

## Kodeerimis-CLI seadistamine kaugkataloogist

`nexusai configure` loeb **aktiivse serveri** reaalajas mudelikataloogi ja kirjutab konfiguratsiooni **sinu** masinasse.

```bash
nexusai configure codex
#   Pakkujad: glm, kmc, ollamacloud, opencode-go, …
#   Pakkuja: glm
#   Mudeli ID: glm/glm-5.2
#   ✔ Kirjutatud ~/.codex/glm52.config.toml
#   Kasutamine:  codex --profile glm52

# mitteinteraktiivne
nexusai configure codex --provider glm --model glm/glm-5.2 --name glm52

# hoia sageli kasutatav mudel interaktiivse valiku ülaosas
nexusai configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Valija hoiab kohalikus failis `model-preferences.json` ainult mudeli ID-sid (mitte kunagi URL-e ega mandaate), piiritletuna konteksti ja CLI sihtkoha järgi. Lemmikud kuvatakse enne viimaseid valikuid. Kasuta `--unfavorite`, et eemaldada valitud mudel selle konteksti/sihtkoha loendist.

Kirjutatud profiil viitab järeldusvõtmele keskkonnamuutuja `NEXUSAI_API_KEY` kaudu. Saladust ei kirjutata kunagi kettale. Ühekordse Codexi baasseadistuse (`[model_providers.nexusai]` plokk) kohta vt [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI käivitamine kaugserveri vastu (konfiguratsiooni ei kirjutata)

`nexusai run <target>` arvestab samuti aktiivset konteksti: kaugserveri baas-URL ja konteksti mandaat süstitakse ainult käivitatavasse protsessi.

```bash
nexusai connect 192.168.0.15
nexusai run claude   --model openai/gpt-5.4          # Claude Code → kaugserver
nexusai run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
nexusai run opencode --model glm/glm-5.2 -- run "reply OK"

# Eelvaata täpselt, mis käivitataks (ainult keskkonnamuutujate nimed, mitte väärtused):
nexusai run codex --dry-run --json
```

Sihtkohad: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (ainus allikas: `bin/cli/cli-manifest.mjs`). Qwen ja Gemini töötavad ajutises isoleeritud kodukataloogis, mis eemaldatakse väljumisel, nii et käivitamine ei puuduta kunagi sinu isiklikku tööriistade konfiguratsiooni ega lekkida sellesse.

### CLI-spetsiifilised seadistuskäsud

Igal toetatud CLI-l on kaugteadlik seadistuskäsk (kõik arvestavad aktiivset konteksti või `--remote <url> --api-key <key>`):

| CLI         | Käsk                       | Mida see kirjutab                                                                                                                                                                                             |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `nexusai setup-codex`    | `~/.codex/<name>.config.toml` profiilid (mudeli kaupa)                                                                                                                                                        |
| Claude Code | `nexusai setup-claude`   | `~/.claude/profiles/<name>/settings.json` (mudeli kaupa)                                                                                                                                                      |
| OpenCode    | `nexusai setup-opencode` | `~/.config/opencode/opencode.json`: pakkuja `nexusai` openai-ga ühilduva API-ga ja kõigi kataloogi mudelitega (käivita `opencode -m nexusai/<model>`)                                                     |
| Cline       | `nexusai setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI režiim) + prindib VS Code laienduse seaded kleepimiseks (OpenAI-ga ühilduv, Base URL **ilma** `/v1`-ta)                                                       |
| Kilo Code   | `nexusai setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` seaded: OpenAI-ga ühilduv, Base URL **koos** `/v1`-ga                                                                                            |
| Continue    | `nexusai setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI): `provider: openai`, `apiBase` **koos** `/v1`-ga, võti `${{ secrets.NEXUSAI_API_KEY }}` kaudu                                                      |
| Cursor      | `nexusai setup-cursor`   | prindib rakenduse sammud (Settings → Models → Override OpenAI Base URL **koos** `/v1`-ga + võti + mudel). Cursori konfiguratsioon on läbipaistmatu SQLite-andmebaas, seega kehtib see ainult vestluspaneelile |
| Roo Code    | `nexusai setup-roo`      | kirjutab Roo importfaili JSON-vormingus (`~/.nexusai/roo-settings.json`) + seab `roo-cline.autoImportSettingsPath` + prindib kasutajaliidese sammud (OpenAI-ga ühilduv, Base URL **koos** `/v1`-ga)         |
| Crush       | `nexusai setup-crush`    | `~/.config/crush/crush.json`: pakkuja `openai-compat`, `base_url` **koos** `/v1`-ga, võti `$NEXUSAI_API_KEY` kaudu                                                                                          |
| Zed         | `nexusai setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.nexusai`, `api_url` **koos** `/v1`-ga, Zed loeb võtme `$NEXUSAI_API_KEY`-st (ei kirjutata kunagi)                                       |
| Goose       | `nexusai setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **ilma** `/v1`-ta + `GOOSE_MODEL`) + env-retsept                                                                                       |
| Aider       | `nexusai setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **ilma** `/v1`-ta + `model: openai/<id>`) + env-retsept (`aider --message --yes`)                                                                                      |
| Qwen Code   | `nexusai setup-qwen`     | `~/.qwen/settings.json`, V4 kirje `modelProviders.openai` + `NEXUSAI_API_KEY` failis `~/.qwen/.env`                                                                                                         |

```bash
# OpenCode (openai-ga ühilduv pakkuja, kõik kataloogi mudelid, kaug-VPS)
nexusai setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
nexusai setup-opencode --only glm,kimi        # jäta alles ainult sobivad mudelid
opencode -m nexusai/glm/glm-5.2 "..."          # ekspordi enne NEXUSAI_API_KEY
```

> OpenCodel on ka rikkalikum **plugini** integratsioon: `nexusai setup opencode`
> (nüüd kaugteadlik `--remote` kaudu) paigaldab paketi `@nexusai/opencode-plugin`.
> `setup-opencode` on kergem openai-ga ühilduv alternatiiv. API-võtit viidatakse
> `{env:NEXUSAI_API_KEY}` kaudu ega kirjutata seda kunagi kettale.
>
> OpenCode v2 puhul kasuta selle asemel paketti `@nexusai/opencode-plugin-v2`: sama kataloog,
> aga teine laadimislepe. See loeb võtme OpenCode enda mandaatide hoidlast, kui integratsioon on
> ühendatud, seega kaugväravale pole `opencode.json`-is üldse vaja võtit.

---

## Kontekstide haldamine (serverite vahetamine)

**Kontekst** on salvestatud server (baseUrl + mandaat + ulatus). `nexusai connect` loob selle ja muudab aktiivseks; sellest alates on iga käsk suunatud sellele. Hallake ja vahetage nende vahel käsuga `nexusai contexts`:

```bash
nexusai contexts list            # kõik kontekstid; aktiivne on märgitud ●
nexusai contexts current         # aktiivne server, autentimise staatus, ulatus
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote NexusAI (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Vaheta servereid** — iga järgnev käsk järgib aktiivset konteksti:

```bash
nexusai contexts use vps         # → kõik käsud tabavad nüüd kauget VPS-i
nexusai tokens list              #   (käivitub VPS-i vastu)

nexusai contexts use default     # → tagasi localhosti
nexusai tokens list              #   (käivitub kohaliku serveri vastu)
```

**Lisa kontekst käsitsi** (`connect` asemel), kontrolli või nimeta ümber:

```bash
nexusai contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
nexusai contexts show staging    # ühe konteksti täielikud detailid
nexusai contexts rename staging stg
```

**Eemalda kontekst** — küsib kinnitust; `--yes` möödub sellest (vajalik skriptide / mitteinteraktiivsete kestade jaoks, mis muidu keelduvad ohutult):

```bash
nexusai contexts remove stg --yes
```

> `default` (localhost) ei saa eemaldada. Aktiivse konteksti eemaldamine taastab `default` konteksti. Nõuanne: konteksti eemaldamine kustutab ainult **kohaliku** salvestatud mandaadi — juurdepääsu lõplikuks tapmiseks tühista token serveris käsuga `nexusai tokens revoke <id>`.

**Ekspordi / impordi** kontekste (nt nende liigutamiseks masinate vahel). Ekspordid jätavad vaikimisi mandaadid välja, sealhulgas faili varu poolt salvestatud mandaadid. Kasuta `--include-secrets` selgesõnaliselt, kui on vaja kaasaskantavat mandaate sisaldavat varukoopiat:

```bash
nexusai contexts export --out contexts.json     # redigeeritud; vaikimisi sihtkoht: stdout
nexusai contexts export --include-secrets --out private-contexts.json
nexusai contexts import contexts.json            # kirjutab üle; --merge olemasolevate säilitamiseks
nexusai contexts migrate --yes                  # liiguta vanad lihtteksti tokenid võtmehoidjasse
```

`--include-secrets` lahendab võtmehoidja viited enne eksportimist ja ebaõnnestub, kui mõnda viidatud mandaati ei saa lugeda. `--no-secrets` on alati ülimuslik. Ekspordifailid kirjutatakse aatomiliselt režiimiga `0600`. Käsitlege selgesõnalist saladusi sisaldavat eksporti kui salajast materjali. Peata süsteemides, kus puudub kasutatav OS-i võtmehoidja, langeb CLI tagasi `config.json` failile režiimiga `0600` ja prindib ühekordse hoiatuse; vaikimisi eksport jääb selles režiimis redigeerituks.

---

## Kiire täielik kontroll

Kopeeritav ja kleebitav töövoog kaugseadistuse nullist kontrollimiseks — ühenduse loomine, piiratud
ulatusega tokeni väljastamine, käsu suunamine, tagasi vahetamine ja eemaldamine. Asendage
`192.168.0.15` oma serveri hostinime/IP-ga (Tailscale, LAN või avalik
`https://…` URL).

```bash
# 1. Loo ühendus (parool → administraatori token, salvestatakse kontekstina, mis muutub aktiivseks)
nexusai connect 192.168.0.15                 # või: --key oma_live_xxxx  (paroolita)
nexusai contexts current                     # kuvab kaugserveri ja ulatuse

# 2. Kasuta seda — halduskäsud käivitatakse nüüd kaugserveri suhtes
nexusai tokens create --name laptop --scope read   # väljasta kitsama ulatusega token
nexusai tokens list                                 # kaugserverist saadud maskitud loend

# 3. Vaheta edasi-tagasi
nexusai contexts use default                 # → kohalik
nexusai contexts use 192-168-0-15            # → taas kaugserver (nimi pärineb käsust `contexts list`)

# 4. Eemalda seadistus. MÄRKUS: `contexts remove` kustutab ainult KOHALIKU mandaadi —
#    see EI tühista tokenit serveris. Vajaduse korral tühista see esmalt serveris,
#    et juurdepääs tegelikult lõpetada.
nexusai tokens revoke <id|prefix>            # lõpetab juurdepääsu serveris
nexusai contexts remove 192-168-0-15 --yes   # eemalda kohalik kontekst (isegi kui aktiivne → võetakse kasutusele default), kinnitust küsimata
```

> `--yes` muudab käsu `contexts remove` mitteinteraktiivseks (nõutav skriptides/CI-s; ilma
> selleta keeldub mitteinteraktiivne kest turvaliselt, selle asemel et ootele jääda). **Aktiivse**
> konteksti eemaldamisel võetakse automaatselt kasutusele `default`.

---

## Turvamärkused

- Tokeni avateksti kuvatakse üks kord; püsivalt salvestatakse ainult SHA-256 räsi (nagu API võtmete puhul).
- `nexusai connect` kasutab sama jõuründekatsete blokeerimist ja auditilogimist nagu sisselogimine.
- Eelista transpordiks HTTPS-i või Tailneti; protokollita host kasutab vaikimisi `http://`-i
  LAN-i/Tailscale'i mugavuse huvides — TLS-i kasutamiseks edasta täielik `https://…` URL.
- Eelistatud kohalik kontekstifail on `~/.nexusai/config.json` (`chmod 600`),
  mis sisaldab ainult välja `credentialRef`; token ise salvestatakse operatsioonisüsteemi
  võtmehoidlasse (`keytar`) ja seda ei väljastata kunagi logidesse. Ilma toimiva
  natiivse võtmehoidlata ekraanita installid kasutavad selgesõnaliselt sama `0600`
  faili varuvariandina ja väljastavad ühe korra hoiatuse. Pärast võtmehoidla
  taustsüsteemi installimist kasuta käsku `nexusai contexts migrate --yes`.

---

## API lõpp-punktid (viide)

| Meetod | Marsruut              | Autentimine              | Ulatus                         |
| ------ | --------------------- | ------------------------ | ------------------------------ |
| POST   | `/api/cli/connect`    | parool; 2FA, kui lubatud | — (avalik, parooliga kaitstud) |
| GET    | `/api/cli/whoami`     | juurdepääsutoken         | read                           |
| GET    | `/api/cli/tokens`     | juurdepääsutoken         | admin                          |
| POST   | `/api/cli/tokens`     | juurdepääsutoken         | admin                          |
| DELETE | `/api/cli/tokens/:id` | juurdepääsutoken         | admin                          |

Täielikud skeemid leiate failist [openapi.yaml](../openapi.yaml).
