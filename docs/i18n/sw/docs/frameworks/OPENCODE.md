# OpenCode Integration (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇸 [es](../../../es/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/OPENCODE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇳🇴 [no](../../../no/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **Hali:** Inapatikana kwa ujumla.** Hadhira:** Waendeshaji huweka waya OpenCode hadi uwekaji wa NexusAI.** Chanzo cha ukweli (config schema):** `src/shared/services/opencodeConfig.ts`** Vifurushi vya npm vinavyopendekezwa:** `@nexusai/opencode-plugin/` (OpenCode v1, iliyosakinishwa na `nexusai setup opencode`) na `@nexusai/opencode-plugin-v2/` (OpenCode v2 ). Kifurushi cha zamani `@nexusai/opencode-provider/` ni** imeachwa** (tazama Njia ya 2).

[OpenCode](https://opencode.ai) ni mteja wa CLI/desktop AI. Inasoma katalogi ya mtoaji wake kutoka `~/.config/opencode/opencode.json` (au `opencode.jsonc`) na kufuata schema iliyo `https://opencode.ai/config.json`. NexusAI inajiweka wazi kwa OpenCode kama mmoja wa watoa huduma hao — kila ombi hupitia `/v1` ya kawaida ya OpenAI-sambamba ya uso wa NexusAI, kwa hivyo OpenCode inanufaika kiotomatiki kutoka kwa uelekezaji wa Combo Kiotomatiki, vivunja saketi, sera muhimu, uangalizi, n.k.

Ukurasa huu unaandika njia mbili za usanidi tuli hapa chini; zote mbili hutoa usanidi sawa. Kwa orodha ya modeli inayofuata orodha yako ya moja kwa moja, tumia programu-jalizi badala yake: `nexusai setup opencode` husakinisha `@nexusai/opencode-plugin` (OpenCode v1), na `@nexusai/opencode-plugin-v2` inalenga OpenCode v2 (angalia [viunganishi vya CLI](../guides/CLI-INTEGRATIONS.md) na [mwongozo wa programu-jalizi wa OpenCode v2](../guides/OPENCODE-V2-PLUGIN.md) ).

---

## Njia ya 1 — CLI jenereta (hakuna usakinishaji wa npm)

Imependekezwa kwa watumiaji wa mwisho. Inasafirishwa kwa NexusAI. Anaandika `opencode.json` mahali.

```bash
# After installing NexusAI (npm i -g nexusai or local clone)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

Nyuma ya pazia CLI huita `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`), kwa hivyo `opencode.json` iliyopo huweka watoa huduma wake wengine na maoni. Ingizo la NexusAI ni added/replaced atomi.

Faili inayosababisha (orodha ya muundo chaguomsingi):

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

## Njia ya 2 — npm kifurushi `@nexusai/opencode-provider` (imeacha kutumika)

> **Imeacha kutumika.** Kifurushi huandika orodha tuli ya kielelezo ambacho huteleza nyuma ya katalogi yako ya moja kwa moja NexusAI. README yake inapendekeza kuhamia `@nexusai/opencode-plugin` (au `@nexusai/opencode-plugin-v2` kwenye OpenCode v2). API hapa chini inatunzwa kwa hati zilizopo pekee.

Inatumika wakati wa kuandika usanidi kutoka kwa Node/TS ( mabomba ya CI, monorepos, mtiririko wa kisakinishi maalum).

```bash
npm install --save-dev @nexusai/opencode-provider
```

```ts
import { writeFileSync } from "node:fs";
import { buildNexusAIOpenCodeConfig } from "@nexusai/opencode-provider";

const config = buildNexusAIOpenCodeConfig({
  baseURL: "http://localhost:20128",
  apiKey: process.env.NEXUSAI_API_KEY ?? "sk_nexusai",
  // Optional: override the model catalog exposed to OpenCode
  models: ["auto", "claude-opus-4-7", "gpt-5.5"],
  modelLabels: { auto: "Auto-Combo" },
});

writeFileSync("opencode.json", JSON.stringify(config, null, 2));
```

Kwa muunganisho usioharibu dhidi ya faili iliyopo, nakili `mergeOpenCodeConfigText()` kutoka `opencodeConfig.ts` au piga simu jenereta CLI.

Tazama [kifurushi README](../../@nexusai/opencode-provider/README.md) kwa API kamili.

---

## Kile ambacho mazingira ya utekelezaji hufanya hasa

Njia zote mbili huzalisha `provider.nexusai.npm: "@ai-sdk/openai-compatible"` ileile. Wakati wa utekelezaji, OpenCode hupakia `@ai-sdk/openai-compatible` (ambayo tayari ni utegemezi wa mpito wa OpenCode) na kuisanidi kwa `baseURL` + `apiKey`. Kuanzia hapo:

```
Kiolesura cha OpenCode/wakala
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (kiolesura cha OpenAI cha NexusAI)
         → kishughulikiaji cha NexusAI /v1/chat/completions     (open-sse/handlers/chatCore.ts)
            → uelekezaji wa combo / Auto-Combo / kitekelezaji
               → mtoa huduma wa juu
```

Programu-jalizi haigusi kamwe HTTP. Hutoa usanidi pekee.

---

## Chaguo-msingi za katalogi ya modeli

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

Unaweza kubatilisha kupitia `models: [...]`. Nyongeza zinazopendekezwa:

- `"auto"` — huonyesha [Auto-Combo](../routing/AUTO-COMBO.md) ya NexusAI, kipanga-njia kisichohitaji usanidi. Huiruhusu OpenCode kuchagua "modeli bora zaidi inayopatikana" bila wewe kuweka katalogi moja kwa moja kwenye msimbo.
- `"<combo-name>"` — mchanganyiko wowote uliofafanua kwenye dashibodi; NexusAI huutatua kwa uwazi.

---

## Usawazishaji wa URL

Kisaidizi kinakubali miundo yote miwili na hutoa `/v1` moja pekee:

| Ingizo                         | Tokeo (`options.baseURL`)   |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

Uondoaji huu wa nakala ni **hitilafu ya kawaida zaidi** inayoonekana katika usanidi wa zamani. Ikiwa una `opencode.json` ya kabla ya v3.8.0 inayoelekeza kwenye `/v1/v1/...`, endesha tena kizalishaji au uite `createNexusAIProvider` tena.

---

## Hali za uthibitishaji

| Mpangilio wa NexusAI                                        | Thamani inayopendekezwa ya `apiKey`                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `REQUIRE_API_KEY=false` (chaguo-msingi kwa matumizi ya ndani) | `sk_nexusai` (kishikilia nafasi halisi)                                |
| `REQUIRE_API_KEY=true`                                        | Ufunguo halisi wa API wa kila mtumiaji kutoka Dashibodi → Funguo za API. |

Kwa viteja vya mtindo wa Anthropic vinavyotuma `x-api-key` + `anthropic-version`, `extractApiKey` ya NexusAI pia hukubali ufunguo kutoka `x-api-key`. OpenCode hutumia kiolesura cha OpenAI, kwa hivyo daima itatuma `Authorization: Bearer ${apiKey}` — hakuna hali maalum ya Anthropic inayotumika hapa.

---

## Utatuzi wa matatizo

| Dalili                                                         | Sababu                                                                                                   | Suluhisho                                                                                                              |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `404` kwa kila ombi lenye URL iliyo na `/v1/v1/`               | Usanidi uliopitwa na wakati kutoka programu-jalizi ya kabla ya v3.8 ulioweka kiambishi `/v1` mara mbili. | Zalisha upya kupitia Njia ya 1 au 2.                                                                                   |
| `401 Invalid API key`                                          | NexusAI ina `REQUIRE_API_KEY=true` na ufunguo hautambuliki.                                            | Unda ufunguo kwenye dashibodi, au weka `REQUIRE_API_KEY=false` (kwa matumizi ya ndani pekee) na utumie `sk_nexusai`. |
| Orodha ya modeli ni tupu katika kiolesura cha OpenCode         | Modeli zote 4 za chaguo-msingi zimefichwa katika mwonekano wa mtoa huduma wa NexusAI.                  | Pitisha `models: ["auto", ...]` ili kuonyesha zile ulizowasha.                                                         |
| Hitilafu ya OpenCode 500 yenye `cannot read property 'models'` | OpenCode ya zamani (< 0.1.x) haikukubali `models` zilizowekwa ndani ya usanidi.                          | Sasisha OpenCode hadi toleo linalofuata skema ya v1 (`opencode.ai/config.json`).                                       |

---

## Tazama pia

- [API rejeleo](../reference/API_REFERENCE.md) — kamili NexusAI REST uso
- [Mchanganyiko otomatiki](../routing/AUTO-COMBO.md) — maana ya `model: "auto"`
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (inapendekezwa)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (imeacha kutumika)
- Chanzo: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
