# OpenCode Integration (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇸 [es](../../../es/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/OPENCODE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇳🇴 [no](../../../no/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **Status:** Allmänt tillgänglig.** Publik:** Operatörer kopplar OpenCode till en NexusAI distribution.** Sanningens källa (konfigurationsschema):** `src/shared/services/opencodeConfig.ts`** Rekommenderade npm-paket:** `@nexusai/opencode-plugin/` (OpenCode v1, installerad av `nexusai setup opencode`) och `@nexusai/opencode-plugin-v2/` (OpenCode v2). Det äldre `@nexusai/opencode-provider/` paketet är** utfasad** (se väg 2).

[OpenCode](https://opencode.ai) är en agent för CLI/desktop AI klienten. Den läser sin leverantörskatalog från `~/.config/opencode/opencode.json` (eller `opencode.jsonc`) och följer schemat vid `https://opencode.ai/config.json`. NexusAI exponerar sig för OpenCode som en av de leverantörerna — varje begäran flödar genom NexusAI standard OpenAI-kompatibla `/v1` yta, så OpenCode drar automatiskt nytta av Auto-Combo-routing, strömbrytare, nyckelpolicyer, observerbarhet, etc.

Den här sidan dokumenterar de två statiska konfigurationsvägarna nedan; båda genererar samma konfiguration. För en modelllista som följer din livekatalog, använd plugin istället: `nexusai setup opencode` installerar `@nexusai/opencode-plugin` (OpenCode v1), och `@nexusai/opencode-plugin-v2` riktar sig mot OpenCode v2 (se [CLI integrationer](../guides/CLI-INTEGRATIONS.md) och [OpenCode v2-pluginguiden](../guides/OPENCODE-V2-PLUGIN.md) ).

---

## Sökväg 1 — CLI generator (ingen npm-installation)

Rekommenderas för slutanvändare. Skickas med NexusAI. Skriver `opencode.json` på plats.

```bash
# After installing NexusAI (npm i -g nexusai or local clone)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

Bakom kulisserna anropar CLI `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`), så en befintlig `opencode.json` behåller sina andra leverantörer och kommentarer. NexusAI posten är added/replaced atomärt.

Resultatfil (standardmodellkatalog):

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

## Sökväg 2 — npm-paket `@nexusai/opencode-provider` (utfasad)

> **Utfasad.** Paketet skriver en statisk modelllista som driver bakom din live NexusAI -katalog. Dess README rekommenderar migrering till `@nexusai/opencode-plugin` (eller `@nexusai/opencode-plugin-v2` på OpenCode v2). API nedan behålls endast för befintliga skript.

Används när du skriptar konfigurationen från Node/TS (CI pipelines, monorepos, anpassade installationsflöden).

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

För en oförstörande sammanslagning mot en befintlig fil, replikera `mergeOpenCodeConfigText()` från `opencodeConfig.ts` eller anrop CLI generatorn.

Se [paketet README](../../@nexusai/opencode-provider/README.md) för hela API.

---

## Vad körningen faktiskt gör

Båda vägarna producerar samma `provider.nexusai.npm: "@ai-sdk/openai-compatible"`. Vid körning läser OpenCode in `@ai-sdk/openai-compatible` (som redan är ett transitivt beroende till OpenCode) och konfigurerar det med `baseURL` + `apiKey`. Därefter:

```
OpenCode-gränssnitt/agent
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (NexusAIs OpenAI-gränssnitt)
         → NexusAIs hanterare för /v1/chat/completions     (open-sse/handlers/chatCore.ts)
            → kombinationsdirigering / Auto-Combo / exekverare
               → uppströmsleverantör
```

Pluginen hanterar aldrig HTTP. Den genererar endast konfiguration.

---

## Standardvärden för modellkatalogen

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

Du kan åsidosätta detta via `models: [...]`. Rekommenderade tillägg:

- `"auto"` — gör NexusAIs [Auto-Combo](../routing/AUTO-COMBO.md), en router utan konfiguration, tillgänglig. Låter OpenCode välja ”den bästa tillgängliga modellen” utan att du hårdkodar katalogen.
- `"<combo-name>"` — valfri kombination som du har definierat i instrumentpanelen; NexusAI matchar den transparent.

---

## URL-normalisering

Hjälpfunktionen accepterar båda formerna och genererar exakt en `/v1`:

| Indata                         | Utdata (`options.baseURL`)  |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

Denna deduplicering är **det vanligaste felet** i äldre konfigurationer. Om du har en `opencode.json` från före v3.8.0 som pekar på `/v1/v1/...` ska du köra generatorn igen eller anropa `createNexusAIProvider` på nytt.

---

## Autentiseringslägen

| NexusAI-inställning                     | Rekommenderat värde för `apiKey`                              |
| ----------------------------------------- | ------------------------------------------------------------- |
| `REQUIRE_API_KEY=false` (standard lokalt) | `sk_nexusai` (bokstavlig platshållare)                      |
| `REQUIRE_API_KEY=true`                    | En riktig API-nyckel per användare från Dashboard → API Keys. |

För klienter av Anthropic-typ som skickar `x-api-key` + `anthropic-version` godtar NexusAIs `extractApiKey` även nyckeln från `x-api-key`. OpenCode använder OpenAI-gränssnittet, så det skickar alltid `Authorization: Bearer ${apiKey}` — inget särskilt Anthropic-fall gäller här.

---

## Felsökning

| Symptom                                                     | Orsak                                                                                      | Åtgärd                                                                                                          |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `404` för varje begäran med en URL som innehåller `/v1/v1/` | Inaktuell konfiguration från ett plugin före v3.8 som lade till suffixet `/v1` två gånger. | Generera om via väg 1 eller 2.                                                                                  |
| `401 Invalid API key`                                       | NexusAI har `REQUIRE_API_KEY=true` och nyckeln är okänd.                                 | Skapa nyckeln i instrumentpanelen eller ange `REQUIRE_API_KEY=false` (endast lokalt) och använd `sk_nexusai`. |
| Modellistan är tom i OpenCodes användargränssnitt           | Alla fyra standardmodeller är dolda genom NexusAIs leverantörssynlighet.                 | Skicka `models: ["auto", ...]` för att visa de modeller du har aktiverat.                                       |
| OpenCode 500 med `cannot read property 'models'`            | Äldre OpenCode (< 0.1.x) godtog inte infogade `models`.                                    | Uppgradera OpenCode till en version som följer v1-schemat (`opencode.ai/config.json`).                          |

---

## Se även

- [API referens](../reference/API_REFERENCE.md) — full NexusAI REST yta
- [Auto-Combo](../routing/AUTO-COMBO.md) — vad `model: "auto"` betyder
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (rekommenderas)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (utfasad)
- Källa: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
