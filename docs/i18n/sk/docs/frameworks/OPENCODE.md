# OpenCode Integration (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇸 [es](../../../es/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/OPENCODE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇳🇴 [no](../../../no/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/OPENCODE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **Stav:** Všeobecne dostupné.** publikum:** Operátori zapájajú OpenCode do nasadenia NexusAI.** Zdroj pravdy (konfiguračná schéma):** `src/shared/services/opencodeConfig.ts`** Odporúčané balíčky npm:** `@nexusai/opencode-plugin/` (OpenCode v1, nainštalovaný `nexusai setup opencode`) a `@nexusai/opencode-plugin-v2/` (OpenCode v2). Starší balík `@nexusai/opencode-provider/` je** zastarané** (pozri Cesta 2).

[OpenCode](https://opencode.ai) je agent CLI/desktop AI klient. Číta svoj katalóg poskytovateľa z `~/.config/opencode/opencode.json` (alebo `opencode.jsonc`) a riadi sa schémou na `https://opencode.ai/config.json`. NexusAI sa vystavuje OpenCode ako jeden z týchto poskytovateľov — každá požiadavka prechádza cez štandardný povrch NexusAI `/v1` kompatibilný s OpenAI, takže OpenCode automaticky využíva smerovanie Auto-Combo, ističe, kľúčové zásady, pozorovateľnosť atď.

Táto stránka dokumentuje dve cesty static-config nižšie; obaja generujú rovnakú konfiguráciu. Pre zoznam modelov, ktorý nasleduje po vašom aktuálnom katalógu, použite namiesto toho doplnok: `nexusai setup opencode` nainštaluje `@nexusai/opencode-plugin` (OpenCode v1) a `@nexusai/opencode-plugin-v2` sa zameria na OpenCode v2 (pozrite si [integrácie CLI](../guides/CLI-INTEGRATIONS.md) a [príručku doplnku OpenCode v2](../guides/OPENCODE-V2-PLUGIN.md) ).

---

## Cesta 1 generátora — CLI (bez inštalácie npm)

Odporúčané pre koncových používateľov. Lode so NexusAI. Napíše `opencode.json` na miesto.

```bash
# After installing NexusAI (npm i -g nexusai or local clone)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

V zákulisí CLI volá `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`), takže existujúci `opencode.json` si ponecháva svojich ostatných poskytovateľov a komentáre. Vstup NexusAI je added/replaced atomicky.

Výsledný súbor (predvolený katalóg modelov):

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

## Cesta 2 — npm balík `@nexusai/opencode-provider` (zastarané)

> **Zastarané.** Balík napíše statický zoznam modelov, ktorý sa posunie za váš aktuálny katalóg NexusAI. Jeho README odporúča migráciu na `@nexusai/opencode-plugin` (alebo `@nexusai/opencode-plugin-v2` na OpenCode v2). API nižšie sa uchováva len pre existujúce skripty.

Používa sa pri skriptovaní konfigurácie z Node/TS (CI potrubia, monorepos, vlastné toky inštalátora).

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

Pre nedeštruktívne zlúčenie s existujúcim súborom replikujte `mergeOpenCodeConfigText()` zo `opencodeConfig.ts` alebo zavolajte generátor CLI.

Úplné [README nájdete v balíku](../../@nexusai/opencode-provider/README.md) API.

---

## Čo vykonávacie prostredie skutočne robí

Oba spôsoby vytvoria rovnakú hodnotu `provider.nexusai.npm: "@ai-sdk/openai-compatible"`. OpenCode počas behu načíta `@ai-sdk/openai-compatible` (už ide o tranzitívnu závislosť OpenCode) a nakonfiguruje ho pomocou `baseURL` + `apiKey`. Ďalší priebeh:

```
Používateľské rozhranie/agent OpenCode
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (rozhranie NexusAI kompatibilné s OpenAI)
         → obslužná rutina NexusAI /v1/chat/completions     (open-sse/handlers/chatCore.ts)
            → kombinované smerovanie / Auto-Combo / vykonávací mechanizmus
               → nadradený poskytovateľ
```

Doplnok nikdy nepracuje s HTTP. Iba generuje konfiguráciu.

---

## Predvolené nastavenia katalógu modelov

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

Môžete ich prepísať pomocou `models: [...]`. Odporúčané doplnky:

- `"auto"` — sprístupní [Auto-Combo](../routing/AUTO-COMBO.md) smerovač NexusAI bez potreby konfigurácie. Umožňuje OpenCode vybrať „najlepší dostupný model“ bez toho, aby ste katalóg zadávali priamo v kóde.
- `"<combo-name>"` — ľubovoľná kombinácia, ktorú ste definovali na ovládacom paneli; NexusAI ju transparentne rozpozná.

---

## Normalizácia URL

Pomocná funkcia prijíma oba tvary a vytvorí presne jeden reťazec `/v1`:

| Vstup                          | Výstup (`options.baseURL`)  |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

Táto deduplikácia je **najčastejším zdrojom problémov** v starších konfiguráciách. Ak máte súbor `opencode.json` z obdobia pred verziou v3.8.0, ktorý odkazuje na `/v1/v1/...`, znova spustite generátor alebo opäť zavolajte `createNexusAIProvider`.

---

## Režimy autentifikácie

| Nastavenie NexusAI                         | Odporúčaná hodnota `apiKey`                                   |
| -------------------------------------------- | ------------------------------------------------------------- |
| `REQUIRE_API_KEY=false` (predvolené lokálne) | `sk_nexusai` (doslovný zástupný reťazec)                    |
| `REQUIRE_API_KEY=true`                       | Skutočný používateľský kľúč API z Ovládací panel → Kľúče API. |

V prípade klientov v štýle Anthropic, ktorí odosielajú `x-api-key` + `anthropic-version`, funkcia `extractApiKey` služby NexusAI akceptuje aj kľúč z `x-api-key`. OpenCode používa rozhranie OpenAI, takže vždy odošle `Authorization: Bearer ${apiKey}` — osobitné spracovanie pre Anthropic sa tu neuplatňuje.

---

## Riešenie problémov

| Príznak                                                         | Príčina                                                                                           | Riešenie                                                                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `404` pri každej požiadavke s URL obsahujúcou `/v1/v1/`         | Zastaraná konfigurácia zo zásuvného modulu pred verziou v3.8, ktorý dvakrát pridal príponu `/v1`. | Znova ju vygenerujte pomocou postupu 1 alebo 2.                                                                  |
| `401 Invalid API key`                                           | NexusAI má nastavené `REQUIRE_API_KEY=true` a kľúč nie je známy.                                | Vytvorte kľúč na ovládacom paneli alebo nastavte `REQUIRE_API_KEY=false` (iba lokálne) a použite `sk_nexusai`. |
| Zoznam modelov v používateľskom rozhraní OpenCode je prázdny    | Všetky 4 predvolené modely sú skryté v nastavení viditeľnosti poskytovateľov NexusAI.           | Zadajte `models: ["auto", ...]`, aby sa zobrazili tie, ktoré ste povolili.                                       |
| Chyba 500 v OpenCode s hlásením `cannot read property 'models'` | Staršia verzia OpenCode (< 0.1.x) nepodporovala vložené pole `models`.                            | Aktualizujte OpenCode na verziu, ktorá používa schému v1 (`opencode.ai/config.json`).                            |

---

## Pozri tiež

- [API referenčná](../reference/API_REFERENCE.md) — plná NexusAI REST plocha
- [Auto-Combo](../routing/AUTO-COMBO.md) —, čo znamená `model: "auto"`
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (odporúčané)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (ukončená podpora)
- Zdroj: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
