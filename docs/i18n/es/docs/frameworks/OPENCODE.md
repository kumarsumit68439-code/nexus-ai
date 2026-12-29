# OpenCode Integration (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/OPENCODE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇳🇴 [no](../../../no/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/OPENCODE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **Estado:** Generalmente disponible.** Audiencia:** Operadores conectando OpenCode a una implementación NexusAI.** Fuente de la verdad (esquema de configuración):** `src/shared/services/opencodeConfig.ts`** Paquetes npm recomendados:** `@nexusai/opencode-plugin/` (OpenCode v1, instalado por `nexusai setup opencode`) y `@nexusai/opencode-plugin-v2/` (OpenCode v2). El paquete `@nexusai/opencode-provider/` más antiguo es** obsoleto** (ver Ruta 2).

[OpenCode](https://opencode.ai) es un cliente agente CLI/desktop AI. Lee su catálogo de proveedores de `~/.config/opencode/opencode.json` (o `opencode.jsonc`) y sigue el esquema en `https://opencode.ai/config.json`. NexusAI se expone a OpenCode como uno de esos proveedores — cada solicitud fluye a través de la superficie `/v1` estándar compatible con OpenAI de NexusAI, por lo que OpenCode se beneficia automáticamente del enrutamiento Auto-Combo, disyuntores, políticas clave, observabilidad, etc.

Esta página documenta las dos rutas de configuración estática siguientes; ambos generan la misma configuración. Para obtener una lista de modelos que siga su catálogo en vivo, use el complemento: `nexusai setup opencode` instala `@nexusai/opencode-plugin` (OpenCode v1) y `@nexusai/opencode-plugin-v2` apunta OpenCode v2 (consulte [Integraciones CLI](../guides/CLI-INTEGRATIONS.md) y la [guía del complemento OpenCode v2](../guides/OPENCODE-V2-PLUGIN.md) ).

---

## Ruta 1 generador — CLI (sin instalación de npm)

Recomendado para usuarios finales. Se envía con NexusAI. Escribe `opencode.json` en su lugar.

```bash
# After installing NexusAI (npm i -g nexusai or local clone)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

Detrás de escena, CLI llama `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`), por lo que un `opencode.json` existente conserva sus otros proveedores y comentarios. La entrada NexusAI es added/replaced atómicamente.

Archivo resultante (catálogo de modelos predeterminado):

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

## Ruta 2 — paquete npm `@nexusai/opencode-provider` (obsoleto)

> **En desuso.** El paquete escribe una lista de modelos estáticos que se ubica detrás de su catálogo NexusAI en vivo. Su README recomienda migrar a `@nexusai/opencode-plugin` (o `@nexusai/opencode-plugin-v2` en OpenCode v2). El API siguiente se conserva únicamente para los scripts existentes.

Se utiliza al crear secuencias de comandos de la configuración desde Node/TS (canalizaciones CI, monorepos, flujos de instalación personalizados).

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

Para una combinación no destructiva con un archivo existente, replique `mergeOpenCodeConfigText()` desde `opencodeConfig.ts` o llame al generador CLI.

Consulte el [paquete README](../../@nexusai/opencode-provider/README.md) para ver el API completo.

---

## Qué hace realmente el entorno de ejecución

Ambas vías generan el mismo valor `provider.nexusai.npm: "@ai-sdk/openai-compatible"`. Durante la ejecución, OpenCode carga `@ai-sdk/openai-compatible` (que ya es una dependencia transitiva de OpenCode) y lo configura con `baseURL` + `apiKey`. A partir de ahí:

```
Interfaz/agente de OpenCode
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (interfaz de NexusAI compatible con OpenAI)
         → Manejador /v1/chat/completions de NexusAI     (open-sse/handlers/chatCore.ts)
            → enrutamiento combinado / Auto-Combo / ejecutor
               → proveedor ascendente
```

El complemento nunca interactúa con HTTP. Solo genera la configuración.

---

## Valores predeterminados del catálogo de modelos

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

Puedes sobrescribirlos mediante `models: [...]`. Adiciones recomendadas:

- `"auto"` — expone [Auto-Combo](../routing/AUTO-COMBO.md) de NexusAI, el enrutador sin configuración. Permite que OpenCode elija «el mejor modelo disponible» sin que tengas que codificar de forma fija el catálogo.
- `"<combo-name>"` — cualquier combinación que hayas definido en el panel; NexusAI la resuelve de forma transparente.

---

## Normalización de URL

La función auxiliar acepta ambos formatos y genera exactamente un `/v1`:

| Entrada                        | Salida (`options.baseURL`)  |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

Esta deduplicación es **el problema más común** observado en configuraciones antiguas. Si tienes un `opencode.json` anterior a v3.8.0 que apunta a `/v1/v1/...`, vuelve a ejecutar el generador o llama de nuevo a `createNexusAIProvider`.

---

## Modos de autenticación

| Configuración de NexusAI                          | Valor recomendado de `apiKey`                               |
| --------------------------------------------------- | ----------------------------------------------------------- |
| `REQUIRE_API_KEY=false` (predeterminado localmente) | `sk_nexusai` (marcador de posición literal)               |
| `REQUIRE_API_KEY=true`                              | Una clave de API real por usuario de Panel → Claves de API. |

Para los clientes de estilo Anthropic que envían `x-api-key` + `anthropic-version`, `extractApiKey` de NexusAI también acepta la clave de `x-api-key`. OpenCode utiliza la interfaz de OpenAI, por lo que siempre enviará `Authorization: Bearer ${apiKey}`; en este caso no se aplica ningún tratamiento especial para Anthropic.

---

## Solución de problemas

| Síntoma                                                   | Causa                                                                                      | Solución                                                                                              |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `404` en cada solicitud cuya URL contiene `/v1/v1/`       | Configuración obsoleta de un complemento anterior a v3.8 que añadía `/v1` dos veces.       | Vuelve a generarla mediante la Ruta 1 o 2.                                                            |
| `401 Invalid API key`                                     | NexusAI tiene `REQUIRE_API_KEY=true` y la clave es desconocida.                          | Crea la clave en el panel o establece `REQUIRE_API_KEY=false` (solo localmente) y usa `sk_nexusai`. |
| Lista de modelos vacía en la interfaz de OpenCode         | Los 4 modelos predeterminados están ocultos en la visibilidad de proveedores de NexusAI. | Usa `models: ["auto", ...]` para mostrar los que hayas habilitado.                                    |
| Error 500 de OpenCode con `cannot read property 'models'` | Las versiones antiguas de OpenCode (< 0.1.x) no aceptaban `models` en línea.               | Actualiza OpenCode a una versión que siga el esquema v1 (`opencode.ai/config.json`).                  |

---

## Ver también

- [API referencia](../reference/API_REFERENCE.md) — completo NexusAI REST superficie
- [Auto-Combo](../routing/AUTO-COMBO.md) — que significa `model: "auto"`
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (recomendado)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (obsoleto)
- Fuente: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
