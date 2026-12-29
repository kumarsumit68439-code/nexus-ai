# OpenCode Integration (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/OPENCODE.md) · 🇪🇹 [am](../../../am/docs/frameworks/OPENCODE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/OPENCODE.md) · 🇦🇿 [az](../../../az/docs/frameworks/OPENCODE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/OPENCODE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/OPENCODE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/OPENCODE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/OPENCODE.md) · 🇩🇰 [da](../../../da/docs/frameworks/OPENCODE.md) · 🇩🇪 [de](../../../de/docs/frameworks/OPENCODE.md) · 🇬🇷 [el](../../../el/docs/frameworks/OPENCODE.md) · 🇪🇸 [es](../../../es/docs/frameworks/OPENCODE.md) · 🇪🇪 [et](../../../et/docs/frameworks/OPENCODE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/OPENCODE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/OPENCODE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/OPENCODE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/OPENCODE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/OPENCODE.md) · 🇮🇱 [he](../../../he/docs/frameworks/OPENCODE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/OPENCODE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/OPENCODE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/OPENCODE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/OPENCODE.md) · 🇮🇩 [id](../../../id/docs/frameworks/OPENCODE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/OPENCODE.md) · 🇮🇹 [it](../../../it/docs/frameworks/OPENCODE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/OPENCODE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/OPENCODE.md) · 🇰🇭 [km](../../../km/docs/frameworks/OPENCODE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/OPENCODE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/OPENCODE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/OPENCODE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/OPENCODE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/OPENCODE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/OPENCODE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/OPENCODE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/OPENCODE.md) · 🇲🇲 [my](../../../my/docs/frameworks/OPENCODE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/OPENCODE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/OPENCODE.md) · 🇳🇴 [no](../../../no/docs/frameworks/OPENCODE.md) · 🇮🇳 [or](../../../or/docs/frameworks/OPENCODE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/OPENCODE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/OPENCODE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/OPENCODE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/OPENCODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/OPENCODE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/OPENCODE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/OPENCODE.md) · 🇱🇰 [si](../../../si/docs/frameworks/OPENCODE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/OPENCODE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/OPENCODE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/OPENCODE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/OPENCODE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/OPENCODE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/OPENCODE.md) · 🇮🇳 [te](../../../te/docs/frameworks/OPENCODE.md) · 🇹🇭 [th](../../../th/docs/frameworks/OPENCODE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/OPENCODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/OPENCODE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/OPENCODE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/OPENCODE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/OPENCODE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/OPENCODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/OPENCODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/OPENCODE.md)

---

> **وضعیت:** به طور کلی در دسترس است.** مخاطب:** اپراتورها OpenCode به یک استقرار NexusAI متصل می کنند.** منبع حقیقت (شما پیکربندی):** `src/shared/services/opencodeConfig.ts`** بسته های npm توصیه شده:** `@nexusai/opencode-plugin/` (OpenCode v1، نصب شده توسط `nexusai setup opencode`) و `@nexusai/opencode-plugin-v2/` (OpenCode v2). بسته `@nexusai/opencode-provider/` قدیمی تر است** منسوخ شده است** (مسیر 2 را ببینید).

[OpenCode](https://opencode.ai) یک مشتری CLI/desktop AI است. کاتالوگ ارائه دهنده خود را از `~/.config/opencode/opencode.json` (یا `opencode.jsonc`) می خواند و طرح را در `https://opencode.ai/config.json` دنبال می کند. NexusAI خود را در معرض OpenCode به عنوان یکی از آن ارائه دهندگان — قرار می دهد، هر درخواستی از طریق سطح `/v1` استاندارد سازگار با OpenAI NexusAI جریان می یابد، بنابراین OpenCode به طور خودکار از مسیریابی Auto-Combo، قطع کننده های مدار، سیاست های کلیدی، قابلیت مشاهده و غیره سود می برد.

این صفحه دو مسیر static-config زیر را مستند می کند. هر دو یک پیکربندی را ایجاد می کنند. برای لیست مدلی که کاتالوگ زنده شما را دنبال می کند، به جای آن از این افزونه استفاده کنید: `nexusai setup opencode` `@nexusai/opencode-plugin` (OpenCode v1) را نصب می کند و `@nexusai/opencode-plugin-v2` OpenCode v2 را هدف قرار می دهد (به [ادغام CLI](../guides/CLI-INTEGRATIONS.md) و [راهنمای افزونه OpenCode v2](../guides/OPENCODE-V2-PLUGIN.md) مراجعه کنید).

---

## مسیر 1 ژنراتور — CLI (بدون نصب npm)

برای کاربران نهایی توصیه می شود. کشتی با NexusAI. `opencode.json` را در جای خود می نویسد.

```bash
# After installing NexusAI (npm i -g nexusai or local clone)
nexusai config opencode \
  --base-url http://localhost:20128 \
  --api-key "$NEXUSAI_API_KEY"
```

در پشت صحنه، CLI `mergeOpenCodeConfigText()` (`src/shared/services/opencodeConfig.ts:104`) می نامد، بنابراین یک `opencode.json` موجود دیگر ارائه دهندگان و نظرات خود را نگه می دارد. ورودی NexusAI از نظر اتمی added/replaced است.

فایل نتیجه (کاتالوگ مدل پیش فرض):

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

## Path 2 — npm بسته `@nexusai/opencode-provider` (منسوخ شده)

> **منسوخ شده است.** این بسته یک لیست مدل ثابت می نویسد که پشت کاتالوگ NexusAI زنده شما حرکت می کند. README آن مهاجرت به `@nexusai/opencode-plugin` (یا `@nexusai/opencode-plugin-v2` در OpenCode v2) را توصیه میکند. API زیر فقط برای اسکریپت های موجود نگهداری می شود.

هنگام تنظیم اسکریپت پیکربندی از Node/TS ( خطوط لوله CI ، monorepos، جریان های نصب سفارشی) استفاده می شود.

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

برای ادغام غیر مخرب در برابر یک فایل موجود، `mergeOpenCodeConfigText()` از `opencodeConfig.ts` کپی کنید یا با ژنراتور CLI تماس بگیرید.

برای مشاهده کامل API به [بسته README](../../@nexusai/opencode-provider/README.md) مراجعه کنید.

---

## محیط اجرا واقعاً چه کاری انجام میدهد

هر دو مسیر مقدار یکسان `provider.nexusai.npm: "@ai-sdk/openai-compatible"` را تولید میکنند. در زمان اجرا، OpenCode بستهٔ `@ai-sdk/openai-compatible` (که از قبل یکی از وابستگیهای انتقالی OpenCode است) را بارگذاری و آن را با `baseURL` و `apiKey` پیکربندی میکند. از آنجا:

```
رابط کاربری/عامل OpenCode
   → @ai-sdk/openai-compatible
      → HTTP POST {baseURL}/chat/completions          (سطح OpenAI متعلق به NexusAI)
         → کنترلکنندهٔ NexusAI /v1/chat/completions     (open-sse/handlers/chatCore.ts)
            → مسیریابی ترکیبی / Auto-Combo / اجراکننده
               → ارائهدهندهٔ بالادستی
```

افزونه هرگز مستقیماً با HTTP سروکار ندارد. فقط پیکربندی تولید میکند.

---

## پیشفرضهای کاتالوگ مدل

```ts
export const NEXUSAI_DEFAULT_OPENCODE_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;
```

میتوانید با استفاده از `models: [...]` آن را بازنویسی کنید. موارد پیشنهادی برای افزودن:

- `"auto"` — مسیریاب بدون نیاز به پیکربندی [Auto-Combo](../routing/AUTO-COMBO.md) متعلق به NexusAI را در دسترس قرار میدهد. به OpenCode اجازه میدهد بدون کدنویسی ثابت کاتالوگ، «بهترین مدل موجود» را انتخاب کند.
- `"<combo-name>"` — هر ترکیبی که در داشبورد تعریف کردهاید؛ NexusAI آن را بهصورت شفاف تفکیک و پردازش میکند.

---

## نرمالسازی URL

این ابزار کمکی هر دو شکل را میپذیرد و دقیقاً یک `/v1` تولید میکند:

| ورودی                          | خروجی (`options.baseURL`)   |
| ------------------------------ | --------------------------- |
| `http://localhost:20128`       | `http://localhost:20128/v1` |
| `http://localhost:20128/`      | `http://localhost:20128/v1` |
| `http://localhost:20128/v1`    | `http://localhost:20128/v1` |
| `http://localhost:20128/v1///` | `http://localhost:20128/v1` |

این حذف موارد تکراری، **رایجترین خرابی** مشاهدهشده در پیکربندیهای قدیمی است. اگر یک `opencode.json` مربوط به قبل از v3.8.0 دارید که به `/v1/v1/...` اشاره میکند، مولد را دوباره اجرا کنید یا بار دیگر `createNexusAIProvider` را فراخوانی کنید.

---

## حالتهای احراز هویت

| تنظیم NexusAI                            | مقدار پیشنهادی `apiKey`                                    |
| ------------------------------------------ | ---------------------------------------------------------- |
| `REQUIRE_API_KEY=false` (پیشفرض برای محلی) | `sk_nexusai` (مقدار جاینگهدار تحتاللفظی)                 |
| `REQUIRE_API_KEY=true`                     | یک کلید API واقعی و مختص هر کاربر از Dashboard → API Keys. |

برای کلاینتهای سبک Anthropic که `x-api-key` و `anthropic-version` را ارسال میکنند، `extractApiKey` متعلق به NexusAI کلید موجود در `x-api-key` را نیز میپذیرد. OpenCode از رابط OpenAI استفاده میکند، بنابراین همیشه `Authorization: Bearer ${apiKey}` را ارسال خواهد کرد — هیچ حالت خاصی برای Anthropic در اینجا اعمال نمیشود.

---

## عیبیابی

| نشانه                                                   | علت                                                                      | راهحل                                                                                                                   |
| ------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| خطای `404` در هر درخواست با URL حاوی `/v1/v1/`          | پیکربندی قدیمی افزونه پیش از v3.8 که `/v1` را دو بار اضافه میکرد.        | از طریق مسیر 1 یا 2 دوباره تولید کنید.                                                                                  |
| `401 Invalid API key`                                   | در NexusAI مقدار `REQUIRE_API_KEY=true` است و کلید شناخته نمیشود.      | کلید را در داشبورد ایجاد کنید، یا فقط برای محیط محلی `REQUIRE_API_KEY=false` را تنظیم و از `sk_nexusai` استفاده کنید. |
| فهرست مدلها در رابط کاربری OpenCode خالی است            | هر 4 مدل پیشفرض در قابلیت مشاهده ارائهدهنده NexusAI مخفی هستند.        | برای نمایش مدلهایی که فعال کردهاید، `models: ["auto", ...]` را ارسال کنید.                                              |
| خطای 500 در OpenCode با `cannot read property 'models'` | نسخههای قدیمیتر OpenCode (< 0.1.x) فیلد درونخطی `models` را نمیپذیرفتند. | OpenCode را به نسخهای ارتقا دهید که از طرحواره v1 (`opencode.ai/config.json`) پیروی میکند.                              |

---

## همچنین ببینید

- [API مرجع](../reference/API_REFERENCE.md) — کامل NexusAI REST سطح
- [Auto-Combo](../routing/AUTO-COMBO.md) — به چه معناست `model: "auto"`
- [`@nexusai/opencode-plugin` README](../../@nexusai/opencode-plugin/README.md) (توصیه می شود)
- [`@nexusai/opencode-plugin-v2` README](../../@nexusai/opencode-plugin-v2/README.md)
- [`@nexusai/opencode-provider` README](../../@nexusai/opencode-provider/README.md) (منسوخ)
- منبع: `src/shared/services/opencodeConfig.ts`, `src/lib/cli-helper/config-generator/opencode.ts`, `@nexusai/opencode-provider/src/index.ts`
