# OpenCode Integration (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇸 [es](../../../es/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/OPENCODE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/OPENCODE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **Status:** Generelt tilgjengelig.** Publikum:** Operatører kobler OpenCode til en NexusAI distribusjon.** Sannhetens kilde (konfigurasjonsskjema):** `src/shared/services/opencodeConfig.ts`** Anbefalte npm-pakker:** `@nexusai/opencode-plugin/` (OpenCode v1, installert av `nexusai setup opencode`) og `@nexusai/opencode-plugin-v2/` (OpenCode v2). Den eldre `@nexusai/opencode-provider/` -pakken er** avviklet** (se sti 2).

[OpenCode](https://opencode.ai) er en agent CLI/desktop AI klient. Den leser leverandørkatalogen fra `~/.config/opencode/opencode.json` (eller `opencode.jsonc`) og følger skjemaet på `https://opencode.ai/config.json`. NexusAI utsetter seg for OpenCode som en av disse leverandørene — hver forespørsel flyter gjennom NexusAI standard OpenAI-kompatible `/v1` overflate, så OpenCode drar automatisk nytte av Auto-Combo-ruting, strømbrytere, nøkkelpolicyer, observerbarhet, etc.

Denne siden dokumenterer de to statiske konfigurasjonsbanene nedenfor; begge genererer samme konfigurasjon. For en modellliste som følger livekatalogen din, bruk plugin-modulen i stedet: `nexusai setup opencode` installerer `@nexusai/opencode-plugin` (OpenCode v1), og `@nexusai/opencode-plugin-v2` målretter OpenCode v2 (se [CLI integrasjoner](../guides/CLI-INTEGRATIONS.md) og [OpenCode v2-pluginguiden](../guides/OPENCODE-V2-PLUGIN.md) ).

---

## Sti 1 — CLI generator (ingen npm-installasjon)

Anbefalt for sluttbrukere. Sendes med NexusAI. Skriver `opencode.json` på plass.

```bash
# After installing NexusAI (npm i -g nexusai or local clone)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

Bak kulissene kaller CLI `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`), så en eksisterende `opencode.json` beholder sine andre leverandører og kommentarer. NexusAI oppføringen er added/replaced atomisk.

Resulterende fil (standard modellkatalog):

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

## Bane 2 — npm-pakke `@nexusai/opencode-provider` (avviklet)

> **Avviklet.** Pakken skriver en statisk modellliste som driver bak din live NexusAI katalog. Dens README anbefaler å migrere til `@nexusai/opencode-plugin` (eller `@nexusai/opencode-plugin-v2` på OpenCode v2). API nedenfor beholdes kun for eksisterende skript.

Brukes ved skripting av konfigurasjonen fra Node/TS (CI rørledninger, monorepos, tilpassede installasjonsflyter).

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

For en ikke-destruktiv sammenslåing mot en eksisterende fil, repliker `mergeOpenCodeConfigText()` fra `opencodeConfig.ts` eller ring CLI generatoren.

Se [pakken README](../../@nexusai/opencode-provider/README.md) for hele API.

---

## Hva kjøretidsmiljøet faktisk gjør

Begge alternativene produserer den samme `provider.nexusai.npm: "@ai-sdk/openai-compatible"`. Under kjøring laster OpenCode inn `@ai-sdk/openai-compatible` (som allerede er en transitiv avhengighet for OpenCode) og konfigurerer den med `baseURL` + `apiKey`. Derfra:

```
OpenCode-grensesnitt/agent
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (NexusAIs OpenAI-grensesnitt)
         → NexusAIs /v1/chat/completions-håndterer  (open-sse/handlers/chatCore.ts)
            → kombinasjonsruting / Auto-Combo / eksekveringsmotor
               → oppstrømsleverandør
```

Programtillegget kommuniserer aldri via HTTP. Det genererer bare konfigurasjon.

---

## Standardverdier for modellkatalogen

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

Du kan overstyre via `models: [...]`. Anbefalte tillegg:

- `"auto"` — gjør NexusAIs [Auto-Combo](../routing/AUTO-COMBO.md), en konfigurasjonsfri ruter, tilgjengelig. Lar OpenCode velge «den beste tilgjengelige modellen» uten at du må hardkode katalogen.
- `"<combo-name>"` — enhver kombinasjon du har definert i kontrollpanelet; NexusAI løser den transparent.

---

## URL-normalisering

Hjelpefunksjonen godtar begge former og genererer nøyaktig én `/v1`:

| Inndata                        | Utdata (`options.baseURL`)  |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

Denne dedupliseringen er **den vanligste feilkilden** i eldre konfigurasjoner. Hvis du har en `opencode.json` fra før v3.8.0 som peker til `/v1/v1/...`, kjør generatoren på nytt eller kall `createNexusAIProvider` igjen.

---

## Autentiseringsmoduser

| NexusAI-innstilling                     | Anbefalt verdi for `apiKey`                                   |
| ----------------------------------------- | ------------------------------------------------------------- |
| `REQUIRE_API_KEY=false` (standard lokalt) | `sk_nexusai` (bokstavelig plassholder)                      |
| `REQUIRE_API_KEY=true`                    | En ekte API-nøkkel per bruker fra Kontrollpanel → API-nøkler. |

For Anthropic-lignende klienter som sender `x-api-key` + `anthropic-version`, godtar NexusAIs `extractApiKey` også nøkkelen fra `x-api-key`. OpenCode bruker OpenAI-grensesnittet og sender derfor alltid `Authorization: Bearer ${apiKey}` — ingen Anthropic-spesialbehandling gjelder her.

---

## Feilsøking

| Symptom                                                     | Årsak                                                                             | Løsning                                                                                                     |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `404` på alle forespørsler med URL som inneholder `/v1/v1/` | Utdatert konfigurasjon fra et programtillegg før v3.8 som la til `/v1` to ganger. | Generer på nytt via metode 1 eller 2.                                                                       |
| `401 Invalid API key`                                       | NexusAI har `REQUIRE_API_KEY=true`, og nøkkelen er ukjent.                      | Opprett nøkkelen i kontrollpanelet, eller angi `REQUIRE_API_KEY=false` (kun lokalt) og bruk `sk_nexusai`. |
| Modellisten er tom i OpenCode-grensesnittet                 | Alle de fire standardmodellene er skjult i NexusAIs leverandørsynlighet.        | Bruk `models: ["auto", ...]` for å vise modellene du har aktivert.                                          |
| OpenCode 500 med `cannot read property 'models'`            | Eldre OpenCode (< 0.1.x) godtok ikke innebygd `models`.                           | Oppgrader OpenCode til en versjon som følger v1-skjemaet (`opencode.ai/config.json`).                       |

---

## Se også

- [API referanse](../reference/API_REFERENCE.md) — full NexusAI REST overflate
- [Auto-Combo](../routing/AUTO-COMBO.md) — hva `model: "auto"` betyr
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (anbefalt)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (avviklet)
- Kilde: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
