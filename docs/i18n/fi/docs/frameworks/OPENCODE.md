# OpenCode Integration (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇸 [es](../../../es/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇳🇴 [no](../../../no/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/OPENCODE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **Tila:** Yleisesti saatavilla.
> **Kohderyhmä:** Operaattorit, jotka yhdistävät OpenCoden NexusAI-asennukseen.
> **Määritysskeeman totuuden lähde:** `src/shared/services/opencodeConfig.ts`
> **Suositellut npm-paketit:** `@nexusai/opencode-plugin/` (OpenCode v1, asennetaan komennolla
> `nexusai setup opencode`) ja `@nexusai/opencode-plugin-v2/` (OpenCode v2). Vanhempi
> `@nexusai/opencode-provider/`-paketti on **vanhentunut** (katso Polku 2).

[OpenCode](https://opencode.ai) on agenttipohjainen CLI-/työpöytäkäyttöön tarkoitettu tekoälyasiakas. Se lukee palveluntarjoajaluettelonsa tiedostosta `~/.config/opencode/opencode.json` (tai `opencode.jsonc`) ja noudattaa skeemaa osoitteessa `https://opencode.ai/config.json`. NexusAI esittäytyy OpenCodelle yhtenä näistä palveluntarjoajista — jokainen pyyntö kulkee NexusAIn vakiomuotoisen OpenAI-yhteensopivan `/v1`-rajapinnan kautta, joten OpenCode hyötyy automaattisesti Auto-Combo-reitityksestä, katkaisijoista, avainkäytännöistä, havainnoinnista ja niin edelleen.

Tällä sivulla dokumentoidaan alla kuvatut kaksi staattisen määrityksen tapaa; molemmat luovat saman määrityksen. Jos haluat käytössä olevan luettelon mukaan päivittyvän malliluettelon, käytä laajennusta: `nexusai setup opencode` asentaa `@nexusai/opencode-plugin`-paketin (OpenCode v1), ja `@nexusai/opencode-plugin-v2` on tarkoitettu OpenCode v2:lle (katso [CLI-integraatiot](../guides/CLI-INTEGRATIONS.md) ja
[OpenCode v2 -laajennusopas](../guides/OPENCODE-V2-PLUGIN.md)).

---

## Polku 1 — CLI-generaattori (ei `npm install` -asennusta)

Suositeltu loppukäyttäjille. Sisältyy NexusAIen. Kirjoittaa `opencode.json`-tiedoston paikalleen.

```bash
# NexusAIn asentamisen jälkeen (npm i -g nexusai tai paikallinen klooni)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

CLI kutsuu taustalla funktiota `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`), joten olemassa oleva `opencode.json` säilyttää muut palveluntarjoajansa ja kommenttinsa. NexusAI-merkintä lisätään tai korvataan atomisesti.

Tuloksena syntyvä tiedosto (oletusmalliluettelo):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "nexusai": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "NexusAI",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "<your-key>",
      },
      "models": {
        "claude-opus-4-5-thinking": { "name": "claude-opus-4-5-thinking" },
        "claude-sonnet-4-5-thinking": { "name": "claude-sonnet-4-5-thinking" },
        "gemini-3.1-pro-high": { "name": "gemini-3.1-pro-high" },
        "gemini-3-flash": { "name": "gemini-3-flash" },
      },
    },
  },
}
```

---

## Polku 2 — npm-paketti `@nexusai/opencode-provider` (vanhentunut)

> **Vanhentunut.** Paketti kirjoittaa staattisen malliluettelon, joka jää jälkeen käytössä olevasta
> NexusAI-luettelostasi. Sen README suosittelee siirtymistä pakettiin
> `@nexusai/opencode-plugin` (tai pakettiin `@nexusai/opencode-plugin-v2` OpenCode v2:ssa). Alla oleva
> API säilytetään vain olemassa olevia skriptejä varten.

Käytä tätä, kun määrität asetuksia Node/TS:llä skriptaamalla (CI-putket, monorepot ja mukautetut asennusprosessit).

```bash
npm install --save-dev @nexusai/opencode-provider
```

```ts
import { writeFileSync } from "node:fs";
import { buildNexusAIOpenCodeConfig } from "@nexusai/opencode-provider";

const config = buildNexusAIOpenCodeConfig({
  baseURL: "http://localhost:20128",
  apiKey: process.env.NEXUSAI_API_KEY ?? "sk_nexusai",
  // Valinnainen: ohita OpenCodelle näkyvä malliluettelo
  models: ["auto", "claude-opus-4-7", "gpt-5.5"],
  modelLabels: { auto: "Auto-Combo" },
});

writeFileSync("opencode.json", JSON.stringify(config, null, 2));
```

Jos haluat tehdä tuhoamattoman yhdistämisen olemassa olevan tiedoston kanssa, toteuta `mergeOpenCodeConfigText()` uudelleen tiedostosta `opencodeConfig.ts` tai kutsu CLI-generaattoria.

Katso [paketin README](../../@nexusai/opencode-provider/README.md), jossa on täydellinen API-kuvaus.

---

## Mitä suoritusympäristö käytännössä tekee

Molemmat tavat tuottavat saman arvon `provider.nexusai.npm: "@ai-sdk/openai-compatible"`. Suorituksen aikana OpenCode lataa `@ai-sdk/openai-compatible`-paketin (joka on jo OpenCoden transitiivinen riippuvuus) ja määrittää sen `baseURL`- ja `apiKey`-arvoilla. Sen jälkeen kulku on seuraava:

```
OpenCoden käyttöliittymä/agentti
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (NexusAIn OpenAI-rajapinta)
         → NexusAIn /v1/chat/completions-käsittelijä (open-sse/handlers/chatCore.ts)
            → yhdistelmäreititys / Auto-Combo / suorittaja
               → ylemmän tason palveluntarjoaja
```

Liitännäinen ei koskaan käsittele HTTP-liikennettä. Se tuottaa ainoastaan määrityksen.

---

## Malliluettelon oletukset

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

Voit ohittaa oletukset asetuksella `models: [...]`. Suositeltuja lisäyksiä:

- `"auto"` — tuo näkyviin NexusAIn [Auto-Combo](../routing/AUTO-COMBO.md)-reitittimen, joka ei vaadi määrityksiä. Sen avulla OpenCode voi valita parhaan saatavilla olevan mallin ilman, että malliluetteloa tarvitsee määrittää kiinteästi.
- `"<combo-name>"` — mikä tahansa hallintapaneelissa määrittämäsi yhdistelmä; NexusAI selvittää sen läpinäkyvästi.

---

## URL-osoitteen normalisointi

Apufunktio hyväksyy molemmat muodot ja tuottaa täsmälleen yhden `/v1`-päätteen:

| Syöte                          | Tulos (`options.baseURL`)   |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

Tämä päällekkäisyyden poisto korjaa **yleisimmän vanhemmissa määrityksissä esiintyvän ongelman**. Jos sinulla on versiota v3.8.0 edeltävä `opencode.json`, joka osoittaa polkuun `/v1/v1/...`, suorita generaattori uudelleen tai kutsu `createNexusAIProvider`-funktiota uudelleen.

---

## Todennustilat

| NexusAI-asetus                             | Suositeltu `apiKey`-arvo                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------ |
| `REQUIRE_API_KEY=false` (paikallinen oletus) | `sk_nexusai` (kirjaimellinen paikkamerkki)                                   |
| `REQUIRE_API_KEY=true`                       | Todellinen käyttäjäkohtainen API-avain kohdasta Hallintapaneeli → API-avaimet. |

Anthropic-tyylisissä asiakasohjelmissa, jotka lähettävät otsakkeet `x-api-key` ja `anthropic-version`, NexusAIn `extractApiKey` hyväksyy myös `x-api-key`-otsakkeessa olevan avaimen. OpenCode käyttää OpenAI-rajapintaa, joten se lähettää aina otsakkeen `Authorization: Bearer ${apiKey}` — Anthropic-kohtainen erikoistapaus ei päde tässä.

---

## Vianmääritys

| Oire                                                                          | Syy                                                                                       | Korjaus                                                                                                            |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `404` jokaisessa pyynnössä, jonka URL sisältää `/v1/v1/`                      | Vanha, versiota v3.8 edeltävän lisäosan määritys, joka lisäsi `/v1`-päätteen kahdesti.    | Luo määritys uudelleen tavalla 1 tai 2.                                                                            |
| `401 Invalid API key`                                                         | NexusAIssa on `REQUIRE_API_KEY=true`, eikä avainta tunneta.                             | Luo avain hallintapaneelissa tai aseta `REQUIRE_API_KEY=false` (vain paikallisesti) ja käytä arvoa `sk_nexusai`. |
| Malliluettelo on tyhjä OpenCode-käyttöliittymässä                             | Kaikki neljä oletusmallia on piilotettu NexusAIn palveluntarjoajan näkyvyysasetuksissa. | Tuo käyttöön ottamasi mallit näkyviin antamalla `models: ["auto", ...]`.                                           |
| OpenCode palauttaa 500-virheen ja ilmoituksen `cannot read property 'models'` | Vanhempi OpenCode (< 0.1.x) ei hyväksynyt sisäkkäistä `models`-määritystä.                | Päivitä OpenCode versioon, joka noudattaa v1-skeemaa (`opencode.ai/config.json`).                                  |

---

## Katso myös

- [API-viite](../reference/API_REFERENCE.md) — NexusAIn koko REST-rajapinta
- [Auto-Combo](../routing/AUTO-COMBO.md) — mitä `model: "auto"` tarkoittaa
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (suositeltu)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (vanhentunut)
- Lähde: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
