# Remote Mode (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Paleiskite `nexusai` CLI savo nešiojamajame kompiuteryje, o pati „NexusAI“ tegul veikia kitur
(VPS, namų serveryje ar kitame jūsų „Tailnet“ įrenginyje). Vieną kartą prisijungiate naudodami
`nexusai connect`, o nuo tada **kiekviena** CLI komanda nukreipiama į tą nuotolinį
serverį — tos pačios komandos, ta pati išvestis, tik vykdoma nuotoliniame serveryje.

Nereikia diegti jokio antro įrankio: nuotolinis režimas yra įprastas `nexusai` CLI
ir aprėptimi apriboti **prieigos prieigos raktai**.

```bash
npm install -g nexusai                 # įprastas CLI
nexusai connect 192.168.0.15           # prisijungti (slaptažodis → aprėptimi apribotas prieigos raktas)
nexusai models list                    # ← dabar pateikiamas NUOTOLINIO serverio modelių sąrašas
nexusai configure codex                # ← pagal nuotolinį katalogą sukuriamas vietinis „Codex“ profilis
```

---

## Kaip tai veikia

```
jūsų nešiojamasis kompiuteris             nuotolinė „NexusAI“ (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ nexusai CLI      │  POST /api/cli/connect  (slaptažodis → prieigos raktas) │
│  kontekstas: vps   │ ───────────────►  │ išduoda aprėptimi apribotą    │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ prieigos raktą; kiekviename    │
│ konfigūracijas     │ ◄───────────────  │ valdymo maršrute tikrinama     │
│ įrašo VIETIŠKAI    │                   │ prieigos rakto aprėptis        │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontekstuose** saugomas po vieną serverį (`~/.nexusai/config.json`, `chmod 600`).
  `nexusai contexts use <name>` pakeičia aktyvų serverį; `default` yra vietinis.
- **Prieigos raktai** (`oma_live_…`) suteikia teisę vykdyti valdymo komandas. Jie
  skiriasi nuo išvedimo API raktų (`sk-…`, naudojamų su `/v1/chat/completions`).
- Serverio pusėje saugoma tik prieigos rakto SHA-256 maiša. Nešifruotas tekstas parodomas
  **vieną kartą**, sukūrimo metu.

---

## Prisijungimas

### Su valdymo slaptažodžiu (bootstrap)

```bash
nexusai connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Slaptažodžių srautas minta an** admin** prieigos raktas pagal numatytuosius nustatymus (turite slaptažodį, todėl jau turite visišką valdymą). Sumažėjimas su `--scope`:

```bash
nexusai connect 192.168.0.15 --scope write
```

Parinktys: `--port <p>` (kai priegloba neturi), `--name <ctx>` (konteksto pavadinimas), `--scope read|write|admin`. Visas URL gerbiamas toks, koks yra: `nexusai connect https://omni.example.com`.

Kai serveryje įjungtas dviejų veiksnių autentifikavimas prietaisų skydelyje (nustatymai → Security), atmetamas vien slaptažodis: tada CLI paprašys kodo iš autentifikavimo programos (arba atkūrimo kodo). Perduokite jį priekyje naudodami `--totp <code>`, kad galėtumėte naudoti neinteraktyviai.

Slaptažodžių srautas atitinka prietaisų skydelio prisijungimo politiką. Kai OIDC yra vienintelis prisijungimo kelias arba prisijungimas tik slaptažodžiu, `nexusai connect` atmetamas naudojant `403` taip pat, kaip ir prietaisų skydelio slaptažodžio prisijungimas; tik slaptažodžio režimu jis vis tiek veikia iš paties pagrindinio kompiuterio. Vietoj to naudokite iš anksto sugeneruotą prieigos raktą (kita dalis).

### Su iš anksto sugeneruotu žetonu

Sugeneruokite aprėpties prieigos raktą prietaisų skydelyje (arba naudodami `nexusai tokens create`) ir įklijuokite jį — nereikia slaptažodžio:

```bash
nexusai connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI patvirtina jį per `GET /api/cli/whoami` ir išsaugo kaip aktyvų kontekstą.

---

## Aprėptys

Trys hierarchiniai lygiai (`admin ⊃ write ⊃ read`):

| Aprėptis | Leidžiami veiksmai                                                                         |
| -------- | ------------------------------------------------------------------------------------------ |
| `read`   | pateikti sąrašą / peržiūrėti — `models list`, `providers status`, `logs`, `usage`, `cost`  |
| `write`  | skaityti **ir** konfigūruoti / taikyti — `setup-codex`, `keys add`, `config set`, deriniai |
| `admin`  | rašyti **ir** valdyti — `tokens` CRUD, pridėti teikėjus, paslaugos, politika, oauth        |

Serveris nustato kiekvienam maršrutui reikalingą aprėptį pagal HTTP metodą
(`GET`→read, keitimai→write) ir administratoriaus leidžiamų veiksmų sąrašą, skirtą jautrioms sritims
(`/api/cli/tokens`, `/api/providers` keitimai, `/api/oauth`, `/api/services`, …).
Nepakankamos aprėpties prieigos raktas gauna `403` su aiškiu pranešimu.

> Procesus paleidžiantys maršrutai (`/api/services/*`, `/api/mcp/*`, …) lieka
> pasiekiami **tik per loopback** — nuotolinis prieigos raktas niekada negali jų pasiekti, nepaisant jo aprėpties.

---

## Antigravity prijungimas nuotoliniame dieginyje

Antigravity naudoja Google pirmosios šalies / savosios programos sutikimo ekraną. Google
išduoda autorizacijos kodą tik tada, kai **vietinio ciklo peradresavimas**
(`http://127.0.0.1:<port>/callback`) yra **pasiekiamas iš naršyklės, kurioje
patvirtinamas prisijungimas**. Nuotoliniame VPS dieginyje šis vietinis ciklas veikia
serveryje, o ne jūsų kompiuteryje, todėl sutikimo ekranas **užstringa visam laikui ir
kodo nepateikia** — įprastame atsarginiame variante „įklijuokite atgalinio iškvietimo
URL“ nėra ko įklijuoti. (Tai Google pusės apribojimas: taip pat užstringa bet kuris
tarpinis serveris, naudojantis komplekte pateikiamą Antigravity darbalaukio klientą,
ne tik NexusAI.)

Prietaisų skydelis tai aptinka dar prieš jums įstringant: atidarius **Providers → Antigravity →
Connect** ne iš localhost adreso, bendrasis pranešimas „nukopijuokite atgalinio iškvietimo URL“
pakeičiamas dviem toliau nurodytais sprendimais, kuriuose jūsų prieglobos serveris ir prievadas
jau įrašyti. (LAN adresas taip pat įskaitomas — šio atgalinio iškvietimo požiūriu
`192.168.x.x` nėra localhost.)

Yra du palaikomi būdai prijungti Antigravity prie nuotolinio NexusAI.

### A variantas — vietinė prisijungimo pagalbinė priemonė (rekomenduojama)

Paleiskite OAuth **savo kompiuteryje**, kuriame `127.0.0.1` yra pasiekiamas. Pagalbinė
priemonė tiesiogiai susisiekia su Google, todėl sutikimo procesas užbaigiamas ten, kur
prietaisų skydelio versija to padaryti negali.

**Jei jau esate prisijungę** (`nexusai connect <host>`), nieko kopijuoti
nereikia — pagalbinė priemonė pati perduos prisijungimo duomenis tam dieginiui:

```bash
# Jūsų VIETINIAME kompiuteryje (reikia Node.js ir naršyklės):
nexusai connect 192.168.0.15        # vieną kartą — sukuria administratoriaus apimties konteksto prieigos raktą
npx nexusai login antigravity
#   ↳ atidaro Google sutikimo ekraną, priima atgalinį iškvietimą per vietinio ciklo prievadą,
#     atlieka keitimą ir POST užklausa nusiunčia prisijungimo duomenis į aktyvų kontekstą:
#
#   Antigravity prijungtas adresu http://192.168.0.15:20128 (ryšys abc123).
#   Nieko įklijuoti nereikia — galite užverti šį terminalą.
```

Perdavimas atliekamas automatiškai, kai aktyvus kontekstas nurodo kitą
kompiuterį. Bet kurią veikseną galite priverstinai įjungti naudodami `--push` / `--no-push`,
o konkretų kontekstą pasirinkti naudodami `--context <name>`.

**Jei jūsų kompiuteris negali pasiekti VPS** (užblokuota užkardos, nėra SSH, izoliuota
darbo vieta), pagalbinė priemonė vis tiek veiks — jai _reikalingas_ tik Google. Naudokite
`--no-push` arba tiesiog leiskite perdavimui nepavykti: tuomet, užuot atmetusi jau
užbaigtą autorizaciją, ji išves duomenų bloką.

```bash
npx nexusai login antigravity --no-push
#   nexusai-cred-v1.eyJ2IjoxLCJ...
```

Tada **nuotoliniame** prietaisų skydelyje pasirinkite **Providers → Antigravity → Connect**
ir įklijuokite `nexusai-cred-v1.…` bloką į lauką **Step 2** (jame galima įvesti
atgalinio iškvietimo URL arba prisijungimo duomenų bloką). NexusAI jį dekoduoja,
serveryje atlieka Cloud Code įvedimo procesą ir išsaugo ryšį.

> Duomenų bloke yra atnaujinimo prieigos raktas — saugokite jį kaip slaptažodį. Naudojant
> perdavimą, jis vieną kartą siunčiamas autentifikuotu jūsų konteksto ryšiu; įklijuojant —
> jūsų prietaisų skydelio ryšiu. Abiem atvejais jis saugomas užšifruotas, o sėkmingai
> perdavus niekada neišvedamas jūsų terminale.

Parinktys: `--no-browser` (išvesti URL, užuot automatiškai jį atidarius), `--port <n>`
(nustatyti vietinio ciklo prievadą), `--timeout <ms>`, `--push` / `--no-push` (nepaisyti
automatinio pristatymo nuostatos), `--context <name>` (pasirinkti konkretų kontekstą).

### B variantas — SSH vietinio persiuntimo tunelis

Jei turite SSH prieigą prie VPS, persiųskite prietaisų skydelio prievadą, kad vietinio
ciklo atgalinis iškvietimas per tunelį būtų nukreiptas atgal į serverį:

```bash
# Jūsų VIETINIAME kompiuteryje:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# tada VIETINĖJE naršyklėje atidarykite http://localhost:20128 ir įprastai prijunkite Antigravity
# — dabar 127.0.0.1:20128/callback peradresavimas per SSH pasiekia VPS.
```

Kadangi prietaisų skydelį pasiekiate adresu `localhost:20128`, Google sutikimo
procesas užbaigiamas, o atgalinis iškvietimas tuo pačiu tuneliu pristatomas į serverį —
duomenų bloko nereikia. Laikykite tunelį atvirą, kol ryšys bus rodomas kaip aktyvus.

Kitaip nei toliau nurodytiems teikėjams su fiksuotu vietiniu ciklu, čia **pakanka vieno
persiuntimo**: Antigravity atgalinis iškvietimas naudoja patį prietaisų skydelio prievadą,
todėl nereikia tuneliu persiųsti antro, konkrečiam teikėjui skirto prievado.

> Visiškai automatizuota alternatyva be grafinės sąsajos (be pagalbinės priemonės ir be
> tunelio) — sukonfigūruoti **savo** Google OAuth žiniatinklio prisijungimo duomenis ir
> viešą bazinį URL; žr. teikėjo OAuth aplinkos kintamuosius. Dviem pirmiau nurodytiems
> variantams nereikia jokios papildomos Google konfigūracijos.

---

## Codex / Grok prijungimas nuotoliniu būdu (fiksuoto ciklo teikėjai)

Codex, xAI (`xai-oauth`) ir Grok CLI (`grok-cli`) registruoja a** pataisyta** loopback `redirect_uri` su jų OAuth programa. NexusAI negali jo pakeisti — teikėjas visada siunčia naršyklę atgal tuo pačiu koduotu adresu:

| Teikėjas    | Ištaisytas atgalinis skambutis, į kurį teikėjas nukreipia |
| ----------- | --------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                     |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                         |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                         |

`localhost` ten reiškia** kompiuteryje, kuriame veikia naršyklė** , o NexusAIPKCE atgalinio skambinimo serveris klausosi** serverio** kilpa atgal. Atidarykite prietaisų skydelį LAN adresu, pvz. `http://192.168.0.15:20128`, ir jiedu niekada nesusitinka: prieigos kodas pristatomas į jūsų nešiojamojo kompiuterio `localhost:1455`, kur niekas neklauso, o paslaugų teikėjas nesugeba prisijungti, nepastebėdamas klaidos.

Prietaisų skydelis tai aptinka prieš atidarydamas iššokantįjį langą ir rodo tunelio komandą, o ne leidžia tyliai prisijungti (#8046).

### Pataisykite — į priekį** tiek** prievadai

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Reikalingi du persiuntimai, o persiųsti tik vieną vis tiek nepavyksta:

- **`20128`** (prietaisų skydelio prievadas) padaro originalą true-localhost, todėl NexusAI apskritai paleidžia PKCE atgalinio ryšio serverį, — LAN šaltinis niekada nepasiekia tos šakos.
- **`1455`** (tiekėjo fiksuotas atgalinio skambinimo prievadas) yra vieta, kur naršyklė siunčiama atgal; jis turi pereiti prie serverio atgalinio ryšio.

Pakeiskite `1455` į `56121`/`56122` kai jungiate xAI arba Grok CLI, o `20128` į tikrąjį prietaisų skydelio prievadą. Laikykite tunelį atidarytą, kol ryšys bus rodomas kaip aktyvus.

> **Nėra SSH prieigos?** Codex ir Grok CLI taip pat priima įklijuotą žetoną — the** Įklijuokite API raktą** /** Importuoti auth.json** prisijungimo dialogo lange. Šiame kelyje nėra atgalinio skambinimo, todėl jis veikia bet kurioje vietoje. Codex papildomai priima plikos prieigos prieigos raktą arba `~/.codex/auth.json` seanso blob. Nepermatomas Codex asmeninės prieigos prieigos raktas (`at-...`) patenka į** Prieigos prieigos raktas** skirtuką. Paskyra patikrinama prieš išsaugant prieigos raktą. Žetonas turi ribotą galiojimo laiką ir turėtų būti pasuktas, net jei išdavėjas nesiūlo galiojimo pabaigos. Ištrynus vietinį ryšį, prieigos raktas neatšaukiamas. Atšaukti jį https://chatgpt.com/admin/access-tokens. Tai suderinamumas su oficialiu patikimo privataus diegimo kredencialu, o ne patvirtinimu. Specialiame prieigos prieigos rakto puslapyje šiuo metu aprašomos verslo ir įmonės darbo vietos; bendrieji Codex autentifikavimo dokumentai vis dar apibūdina Enterprise.

---

## Žetonų valdymas

```bash
nexusai tokens create --name "laptop" --scope write [--expires 30]
#   ↳ paslaptį parodo VIENĄ kartą — nukopijuokite ją dabar
nexusai tokens list                 # maskuoti: id, pavadinimas, scope, priešdėlis, būsena, galiojimo pabaiga
nexusai tokens revoke <id|prefix>   # nedelsiant atšaukti
nexusai tokens scopes               # paaiškina tris scope lygius
```

`tokens` komandoms reikalingi **admin** prisijungimo duomenys. Žetonus taip pat galite valdyti valdymo skydelyje skiltyje **Nustatymai → Prieigos žetonai** (kurti, atšaukti, kopijuoti vieną kartą).

Žetono niekada negalima išduoti su didesnėmis teisėmis, nei turi jį sukūrusi tapatybė. `admin` žetoną gali sukurti tik operatorius: valdymo skydelio sesija, vietinis CLI pačiame serveryje arba `nexusai connect` su slaptažodžiu. Mašininiai prisijungimo duomenys (`admin` prieigos žetonas arba API raktas su `manage`/`admin` taikymo sritimi) gali išduoti tik `write` ir `read` žetonus. Jei jie prašo `--scope admin`, grąžinamas `403`. Prisijungimo išjungimas neatveria žetonų kūrimo: bet kurios taikymo srities prieigos žetonas yra prisijungimo duomenys, kuriuos visada autentifikuoti maršrutai priima, todėl anoniminis iškvietimas bet kurioje taikymo srityje gauna `401`.

---

## Kodavimo CLI konfigūravimas iš nuotolinio katalogo

`nexusai configure` nuskaito **aktyvaus serverio** tiesioginį modelių katalogą ir įrašo konfigūraciją **jūsų** kompiuteryje.

```bash
nexusai configure codex
#   Teikėjai: glm, kmc, ollamacloud, opencode-go, …
#   Teikėjas: glm
#   Modelio id: glm/glm-5.2
#   ✔ Įrašyta ~/.codex/glm52.config.toml
#   Naudojimas:  codex --profile glm52

# neinteraktyviai
nexusai configure codex --provider glm --model glm/glm-5.2 --name glm52

# laikykite dažnai naudojamą modelį interaktyviojo pasirinkimo viršuje
nexusai configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Pasirinkimo įrankis vietiniame faile `model-preferences.json` saugo tik modelių ID (niekada URL ar prisijungimo duomenų), apibrėžtus pagal kontekstą ir CLI tikslą. Mėgstamiausi rodomi prieš naujausius pasirinkimus. Naudokite `--unfavorite`, kad pašalintumėte pasirinktą modelį iš to konteksto / tikslo sąrašo.

Įrašytas profilis nurodo išvadų raktą per aplinkos kintamąjį `NEXUSAI_API_KEY`. Paslaptis niekada neįrašoma į diską. Vienkartinei bazinei Codex sąrankai (`[model_providers.nexusai]` blokas) žr. [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI paleidimas prieš nuotolinį serverį (konfigūracija neįrašoma)

`nexusai run <target>` taip pat atsižvelgia į aktyvų kontekstą: nuotolinio serverio bazinis URL ir konteksto prisijungimo duomenys įterpiami tik į paleidžiamą procesą.

```bash
nexusai connect 192.168.0.15
nexusai run claude   --model openai/gpt-5.4          # Claude Code → nuotolinis
nexusai run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
nexusai run opencode --model glm/glm-5.2 -- run "reply OK"

# Tiksliai peržiūrėkite, kas būtų paleista (tik aplinkos kintamųjų pavadinimai, ne reikšmės):
nexusai run codex --dry-run --json
```

Tikslai: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (vienintelis šaltinis: `bin/cli/cli-manifest.mjs`). Qwen ir Gemini paleidžiami laikinuose izoliuotuose namų kataloguose, kurie pašalinami išeinant, todėl paleidimas niekada nepaliečia jūsų asmeninės įrankių konfigūracijos ir į ją nenutekėja.

### Sąrankos komandos pagal CLI

Kiekvienas palaikomas CLI turi į nuotolinį serverį atsižvelgiančią sąrankos komandą (visos laikosi aktyvaus konteksto arba `--remote <url> --api-key <key>`):

| CLI         | Komanda                    | Ką ji įrašo                                                                                                                                                                                                      |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `nexusai setup-codex`    | `~/.codex/<name>.config.toml` profiliai (pagal modelį)                                                                                                                                                           |
| Claude Code | `nexusai setup-claude`   | `~/.claude/profiles/<name>/settings.json` (pagal modelį)                                                                                                                                                         |
| OpenCode    | `nexusai setup-opencode` | `~/.config/opencode/opencode.json`: teikėjas `nexusai` su openai suderinama API ir visais katalogo modeliais (paleiskite `opencode -m nexusai/<model>`)                                                      |
| Cline       | `nexusai setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI režimas) + atspausdina VS Code plėtinio nustatymus įklijavimui (OpenAI suderinamas, Base URL **be** `/v1`)                                                       |
| Kilo Code   | `nexusai setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` nustatymai: OpenAI suderinamas, Base URL **su** `/v1`                                                                                               |
| Continue    | `nexusai setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI): `provider: openai`, `apiBase` **su** `/v1`, raktas per `${{ secrets.NEXUSAI_API_KEY }}`                                                              |
| Cursor      | `nexusai setup-cursor`   | atspausdina programėlės veiksmus (Settings → Models → Override OpenAI Base URL **su** `/v1` + raktas + modelis). Cursor konfigūracija yra neskaidri SQLite duomenų bazė, todėl ji taikoma tik pokalbių skydeliui |
| Roo Code    | `nexusai setup-roo`      | įrašo Roo importo failą JSON formatu (`~/.nexusai/roo-settings.json`) + nustato `roo-cline.autoImportSettingsPath` + atspausdina UI veiksmus (OpenAI suderinamas, Base URL **su** `/v1`)                       |
| Crush       | `nexusai setup-crush`    | `~/.config/crush/crush.json`: teikėjas `openai-compat`, `base_url` **su** `/v1`, raktas per `$NEXUSAI_API_KEY`                                                                                                 |
| Zed         | `nexusai setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.nexusai`, `api_url` **su** `/v1`, raktą Zed nuskaito iš `$NEXUSAI_API_KEY` (niekada neįrašomas)                                            |
| Goose       | `nexusai setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **be** `/v1` + `GOOSE_MODEL`) + env receptas                                                                                              |
| Aider       | `nexusai setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **be** `/v1` + `model: openai/<id>`) + env receptas (`aider --message --yes`)                                                                                             |
| Qwen Code   | `nexusai setup-qwen`     | `~/.qwen/settings.json`, V4 įrašas `modelProviders.openai` + `NEXUSAI_API_KEY` faile `~/.qwen/.env`                                                                                                            |

```bash
# OpenCode (openai suderinamas teikėjas, visi katalogo modeliai, nuotolinis VPS)
nexusai setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
nexusai setup-opencode --only glm,kimi        # palikti tik atitinkamus modelius
opencode -m nexusai/glm/glm-5.2 "..."          # pirma eksportuokite NEXUSAI_API_KEY
```

> OpenCode taip pat turi turtingesnę **plugin** integraciją: `nexusai setup opencode`
> (dabar atsižvelgianti į nuotolinį serverį per `--remote`) įdiegia `@nexusai/opencode-plugin`.
> `setup-opencode` yra lengvesnė openai suderinama alternatyva. API raktas nurodomas
> per `{env:NEXUSAI_API_KEY}` ir niekada neįrašomas į diską.
>
> OpenCode v2 vietoj jo naudokite `@nexusai/opencode-plugin-v2`: tas pats katalogas,
> bet kitokia įkėlimo sutartis. Kai integracija prijungta, jis skaito raktą iš paties OpenCode
> prisijungimo duomenų saugyklos, todėl nuotoliniam šliuzui `opencode.json` visai nereikia rakto.

---

## Kontekstų valdymas (perjungimas tarp serverių)

**Kontekstas** yra išsaugotas serveris (`baseUrl` + kredencialai + sritis). `nexusai connect`
sukuria jį ir padaro aktyviu; nuo tada kiekviena komanda nukreipiama į jį. Valdykite ir
perjunkite juos naudodami `nexusai contexts`:

```bash
nexusai contexts list            # all contexts; the active one is marked ●
nexusai contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote NexusAI (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Perjungti serverius** – kiekviena paskesnė komanda seka aktyvųjį kontekstą:

```bash
nexusai contexts use vps         # → all commands now hit the remote VPS
nexusai tokens list              #   (runs against the VPS)

nexusai contexts use default     # → back to localhost
nexusai tokens list              #   (runs against the local server)
```

**Pridėti kontekstą rankiniu būdu** (vietoj `connect`), patikrinti arba pervadinti:

```bash
nexusai contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
nexusai contexts show staging    # full details for one context
nexusai contexts rename staging stg
```

**Pašalinti kontekstą** – prašoma patvirtinimo; perduokite `--yes`, kad praleistumėte jį
(reikalinga scenarijams / neinteraktyvioms apvalkalams, kurie kitu atveju saugiai atsisako):

```bash
nexusai contexts remove stg --yes
```

> `default` (localhost) negali būti pašalintas. Pašalinus aktyvųjį kontekstą, grįžtama
> prie `default`. Patarimas: pašalinus kontekstą, pašalinami tik **vietiniai** išsaugoti kredencialai –
> atšaukite prieigos raktą serveryje naudodami `nexusai tokens revoke <id>`, kad iš tikrųjų
> nutrauktumėte prieigą.

**Eksportuoti / importuoti** kontekstus (pvz., perkelti juos tarp mašinų). Eksportuojant
pagal numatytuosius nustatymus praleidžiami kredencialai, įskaitant kredencialus, saugomus failų atsargine kopija. Naudokite
`--include-secrets` aiškiai, kai reikalinga nešiojama atsarginė kopija su kredencialais:

```bash
nexusai contexts export --out contexts.json     # redacted; default destination: stdout
nexusai contexts export --include-secrets --out private-contexts.json
nexusai contexts import contexts.json            # overwrite; --merge to keep existing
nexusai contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` išsprendžia raktų paketo nuorodas prieš eksportuojant ir nepavyksta, jei
bet kuris nurodytas kredencialas negali būti perskaitytas. `--no-secrets` visada turi pirmenybę.
Eksporto failai rašomi atomiškai su režimu `0600`. Aiškų eksportą su slaptais duomenimis
laikykite slapta medžiaga. Sistemose be galvos, neturinčiose tinkamo OS raktų paketo, CLI
grįžta prie `config.json` su režimu `0600` ir atspausdina vienkartinį įspėjimą;
numatytasis eksportas šiame režime lieka redaguotas.

---

## Greita viso proceso patikra

Nukopijuojama komandų seka, skirta nuotolinei sąrankai patikrinti nuo pradžių: prisijungti, sukurti
apribotos taikymo srities prieigos raktą, nukreipti komandą, grįžti atgal ir viską pašalinti. Pakeiskite
`192.168.0.15` savo serverio pagrindinio kompiuterio vardu / IP adresu („Tailscale“, LAN arba viešu
`https://…` URL).

```bash
# 1. Prisijunkite (slaptažodis → administratoriaus prieigos raktas, išsaugomas kaip aktyviu tampantis kontekstas)
nexusai connect 192.168.0.15                 # arba: --key oma_live_xxxx  (be slaptažodžio)
nexusai contexts current                     # parodo nuotolinį serverį ir taikymo sritį

# 2. Naudokite jį – dabar valdymo komandos vykdomos nuotoliniame serveryje
nexusai tokens create --name laptop --scope read   # sukuria siauresnės taikymo srities prieigos raktą
nexusai tokens list                                 # užmaskuotas sąrašas iš nuotolinio serverio

# 3. Perjunkite pirmyn ir atgal
nexusai contexts use default                 # → vietinis
nexusai contexts use 192-168-0-15            # → vėl nuotolinis (pavadinimas iš `contexts list`)

# 4. Pašalinkite. PASTABA: `contexts remove` ištrina tik VIETINIUS prisijungimo duomenis –
#    ji NEATŠAUKIA prieigos rakto serveryje. Jei norite iš tikrųjų
#    panaikinti prieigą, pirmiausia atšaukite jį serveryje.
nexusai tokens revoke <id|prefix>            # panaikina prieigą serveryje
nexusai contexts remove 192-168-0-15 --yes   # pašalina vietinį kontekstą (net jei jis aktyvus → grįžtama prie default), be patvirtinimo
```

> `--yes` leidžia vykdyti `contexts remove` neinteraktyviai (būtina scenarijuose / CI; be
> jo neinteraktyvus apvalkalas saugiai atsisako vykdyti veiksmą, užuot pakibęs). Pašalinus
> **aktyvų** kontekstą, automatiškai grįžtama prie `default`.

---

## Saugumo pastabos

- Atviras prieigos rakto tekstas parodomas vieną kartą; išsaugoma tik SHA-256 maiša (kaip ir API raktų).
- `nexusai connect` pakartotinai naudoja prisijungimo apsaugą nuo bandymų parinkti slaptažodį ir audito žurnalų registravimą.
- Duomenims perduoti rekomenduojama naudoti HTTPS arba Tailnet; nurodžius tik pagrindinį kompiuterį, pagal numatytąsias nuostatas naudojama `http://`, kad būtų patogu naudoti LAN / Tailscale tinkle — norėdami naudoti TLS, perduokite visą `https://…` URL.
- Rekomenduojamas vietinio konteksto failas yra `~/.nexusai/config.json` (`chmod 600`), kuriame yra tik `credentialRef`; pats prieigos raktas saugomas OS raktinėje (`keytar`) ir niekada nespausdinamas žurnaluose. Diegimuose be grafinės sąsajos, kuriuose nėra veikiančios savosios raktinės, kaip aiškiai nurodyta atsarginė priemonė naudojamas tas pats `0600` failas ir vieną kartą pateikiamas įspėjimas. Įdiegę raktinės posistemę, naudokite `nexusai contexts migrate --yes`.

---

## API galiniai taškai (nuoroda)

| Method | Route                 | Auth                          | Scope                               |
| ------ | --------------------- | ----------------------------- | ----------------------------------- |
| POST   | `/api/cli/connect`    | slaptažodis; 2FA, jei įjungta | — (viešas, apsaugotas slaptažodžiu) |
| GET    | `/api/cli/whoami`     | prieigos žetonas              | read                                |
| GET    | `/api/cli/tokens`     | prieigos žetonas              | admin                               |
| POST   | `/api/cli/tokens`     | prieigos žetonas              | admin                               |
| DELETE | `/api/cli/tokens/:id` | prieigos žetonas              | admin                               |

Žr. [openapi.yaml](../openapi.yaml), kur pateiktos visos schemos.
