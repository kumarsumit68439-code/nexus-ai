# Remote Mode (العربية)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

شغّل واجهة سطر الأوامر `nexusai` على حاسوبك المحمول بينما يعمل NexusAI نفسه في مكان آخر
(خادم VPS، أو خادم منزلي، أو جهاز آخر على شبكة Tailnet الخاصة بك). تسجّل الدخول مرة واحدة باستخدام
`nexusai connect`، ومنذ ذلك الحين يستهدف **كل** أمر في واجهة سطر الأوامر ذلك الخادم البعيد
— الأوامر نفسها والمخرجات نفسها، لكن التنفيذ يتم على الخادم البعيد.

لا توجد أداة ثانية لتثبيتها: الوضع البعيد هو واجهة سطر الأوامر العادية `nexusai`
بالإضافة إلى **رموز وصول** محددة النطاق.

```bash
npm install -g nexusai                 # واجهة سطر الأوامر العادية
nexusai connect 192.168.0.15           # تسجيل الدخول (كلمة المرور ← رمز محدد النطاق)
nexusai models list                    # ← يسرد الآن نماذج الخادم البعيد
nexusai configure codex                # ← ينشئ ملف تعريف Codex محليًا من الكتالوج البعيد
```

---

## آلية العمل

```
حاسوبك المحمول                           NexusAI البعيد (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ واجهة nexusai    │  POST /api/cli/connect  (كلمة المرور ← رمز)       │
│  السياق: vps       │ ───────────────►  │ يُصدر رمز وصول محدد النطاق    │
│  baseUrl، الرمز    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ كل مسارات الإدارة، مع التحقق  │
│ يكتب الإعدادات     │ ◄───────────────  │ من نطاق الرمز لكل مسار        │
│ محليًا             │                   └───────────────────────────────┘
└────────────────────┘
```

- تخزّن **السياقات** خادمًا واحدًا لكل منها (`~/.nexusai/config.json`، `chmod 600`).
  يبدّل `nexusai contexts use <name>` الخادم النشط؛ ويكون `default` محليًا.
- تخوّل **رموز الوصول** (`oma_live_…`) تنفيذ أوامر الإدارة. وهي
  تختلف عن مفاتيح API الخاصة بالاستدلال (`sk-…`، المستخدمة مع `/v1/chat/completions`).
- لا يُخزّن على الخادم سوى تجزئة SHA-256 للرمز. ويُعرض النص الصريح
  **مرة واحدة فقط** عند الإنشاء.

---

## الاتصال

### باستخدام كلمة مرور الإدارة (bootstrap)

```bash
nexusai connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

تدفق كلمة المرور النعناع** مسؤل** الرمز المميز بشكل افتراضي (أنت تحمل كلمة المرور، بحيث يكون لديك بالفعل التحكم الكامل). Downscope مع `--scope`:

```bash
nexusai connect 192.168.0.15 --scope write
```

الخيارات: `--port <p>` (عندما لا يكون لدى المضيف أي شيء)، `--name <ctx>` (اسم السياق)، `--scope read|write|admin`. يتم تكريم URL الكامل كما هو: `nexusai connect https://omni.example.com`.

عندما يتم تمكين المصادقة الثنائية للوحة المعلومات (إعدادات → Security)، يتم رفض كلمة المرور وحدها: ثم يطلب CLI الرمز من تطبيق المصادقة (أو رمز الاسترداد). قم بتمريرها مقدمًا باستخدام `--totp <code>` للاستخدام غير التفاعلي.

يتبع تدفق كلمة المرور سياسة تسجيل الدخول الخاصة بلوحة المعلومات. عندما يكون OIDC هو مسار تسجيل الدخول الوحيد، أو عندما يكون تسجيل الدخول باستخدام مفتاح المرور فقط قيد التشغيل، يتم رفض `nexusai connect` باستخدام `403` بنفس طريقة تسجيل الدخول بكلمة مرور لوحة المعلومات؛ وفي وضع مفتاح المرور فقط، يظل يعمل من المضيف نفسه. استخدم رمزًا مميزًا تم إنشاؤه مسبقًا بدلاً من ذلك (القسم التالي).

### مع رمز مميز تم إنشاؤه مسبقًا

أنشئ رمزًا مميزًا محدد النطاق في لوحة المعلومات (أو باستخدام `nexusai tokens create`) والصقه — دون الحاجة إلى كلمة مرور:

```bash
nexusai connect 192.168.0.15 --key oma_live_xxxxxxxx
```

يقوم CLI بالتحقق من صحته عبر `GET /api/cli/whoami` ويحفظه كسياق نشط.

---

## النطاقات

ثلاثة مستويات هرمية (`admin ⊃ write ⊃ read`):

| النطاق  | ما يمكنه فعله                                                                                   |
| ------- | ----------------------------------------------------------------------------------------------- |
| `read`  | العرض/الفحص — `models list`، و`providers status`، و`logs`، و`usage`، و`cost`                    |
| `write` | القراءة **+** التهيئة/التطبيق — `setup-codex`، و`keys add`، و`config set`، والتركيبات           |
| `admin` | الكتابة **+** الإدارة — عمليات CRUD على `tokens`، وإضافة المزوّدين، والخدمات، والسياسات، وoauth |

يستنتج الخادم النطاق الذي يتطلبه كل مسار من طريقة HTTP
(`GET`←قراءة، والتعديلات←كتابة)، بالإضافة إلى قائمة سماح للمشرف للأسطح الحساسة
(`/api/cli/tokens`، وتعديلات `/api/providers`، و`/api/oauth`، و`/api/services`، …).
يحصل الرمز ذو النطاق غير الكافي على `403` مع رسالة واضحة.

> تظل المسارات التي تُنشئ عمليات (`/api/services/*`، و`/api/mcp/*`، …)
> **مقصورة على loopback** — ولا يمكن لرمز بعيد الوصول إليها مطلقًا، بغض النظر عن نطاقه.

---

## توصيل Antigravity في تثبيت بعيد

يستخدم Antigravity شاشة موافقة firstparty/nativeapp من Google. لا تُصدر Google
رمز التفويض إلا عندما تكون **إعادة توجيه loopback**
(`http://127.0.0.1:<port>/callback`) **قابلة للوصول من المتصفح الذي
يوافق على تسجيل الدخول**. في تثبيت بعيد على VPS، يكون عنوان loopback هذا موجودًا على
الخادم، لا على جهازك، ولذلك **تظل شاشة الموافقة معلّقة إلى الأبد ولا
تُصدر أي رمز** — وبالتالي لا يتوفر أي شيء للصقه عبر خيار الرجوع المعتاد «لصق عنوان URL الخاص بردّ الاتصال».
(هذا قيد من جانب Google: يحدث التعليق نفسه في أي وكيل
يستخدم عميل سطح المكتب المضمّن في Antigravity، وليس في NexusAI وحده.)

تكتشف لوحة المعلومات ذلك قبل أن تعلق: عند فتح **Providers → Antigravity →
Connect** من عنوان غير localhost، يُستبدل إشعار «نسخ عنوان URL الخاص بردّ الاتصال»
العام بالحلّين أدناه، مع ملء المضيف والمنفذ الخاصين بك مسبقًا في كل منهما.
(يُحتسب عنوان LAN أيضًا — إذ لا يُعد `192.168.x.x` عنوان localhost فيما يتعلق
بردّ الاتصال هذا.)

توجد طريقتان مدعومتان لتوصيل Antigravity إلى NexusAI بعيد.

### الخيار A — مساعد تسجيل الدخول المحلي (موصى به)

شغّل OAuth على **جهاز الكمبيوتر الخاص بك**، حيث يمكن الوصول إلى `127.0.0.1`. يتصل المساعد
مباشرةً بـ Google، ولذلك تكتمل الموافقة في المكان الذي يتعذر فيه على نسخة لوحة المعلومات
إكمالها.

**إذا كنت متصلًا بالفعل** (`nexusai connect <host>`)، فلا يوجد شيء
لنسخه — إذ يرسل المساعد بيانات الاعتماد إلى ذلك التثبيت نيابةً عنك:

```bash
# على جهازك المحلي (يتطلب Node.js + متصفحًا):
nexusai connect 192.168.0.15        # مرة واحدة — يُصدر رمز سياق بنطاق صلاحيات المسؤول
npx nexusai login antigravity
#   ↳ يفتح شاشة موافقة Google، ويلتقط ردّ الاتصال على منفذ loopback محلي،
#     ويبادله، ثم يرسل بيانات الاعتماد عبر POST إلى السياق النشط:
#
#   تم توصيل Antigravity على http://192.168.0.15:20128 (الاتصال abc123).
#   لا شيء للصقه — يمكنك إغلاق هذه الوحدة الطرفية.
```

يحدث الإرسال تلقائيًا كلما كان السياق النشط يشير إلى جهاز آخر.
يمكنك فرضه في أي من الاتجاهين باستخدام `--push` / `--no-push`، أو استهداف سياق
محدد باستخدام `--context <name>`.

**إذا تعذر على جهازك الوصول إلى VPS** (بسبب جدار حماية، أو عدم توفر SSH، أو وجوده في بيئة معزولة)، فسيظل
المساعد يعمل — فهو لا _يحتاج_ إلا إلى Google. استخدم `--no-push`، أو اترك
الإرسال يفشل فحسب: إذ سيعود إلى طباعة الكتلة بدلًا من التخلص من
تفويض أكملته بالفعل.

```bash
npx nexusai login antigravity --no-push
#   nexusai-cred-v1.eyJ2IjoxLCJ...
```

بعد ذلك، في لوحة المعلومات **البعيدة**: **Providers → Antigravity → Connect**، والصق
كتلة `nexusai-cred-v1.…` في حقل **الخطوة 2** (يقبل إما
عنوان URL لردّ الاتصال أو كتلة بيانات اعتماد). يفك NexusAI ترميزها، ويشغّل عملية تهيئة Cloud Code
على جانب الخادم، ويحفظ الاتصال.

> تحتوي الكتلة على رمز تحديث — تعامل معها ككلمة مرور. في مسار الإرسال،
> تُرسل مرة واحدة عبر اتصال السياق الموثّق؛ وفي مسار اللصق، عبر
> اتصال لوحة المعلومات. وفي كلتا الحالتين تُخزّن مشفّرة أثناء السكون، ولا تؤدي
> عملية الإرسال الناجحة مطلقًا إلى طباعتها في وحدتك الطرفية.

الخيارات: `--no-browser` (طباعة عنوان URL بدلًا من فتحه تلقائيًا)، و`--port <n>`
(تثبيت منفذ loopback)، و`--timeout <ms>`، و`--push` / `--no-push` (تجاوز
التسليم التلقائي)، و`--context <name>` (استهداف سياق محدد).

### الخيار B — نفق إعادة توجيه محلي عبر SSH

إذا كان لديك وصول إلى VPS عبر SSH، فأعِد توجيه منفذ لوحة المعلومات بحيث يعود
ردّ اتصال loopback إلى الخادم عبر النفق:

```bash
# على جهازك المحلي:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# ثم افتح http://localhost:20128 في متصفحك المحلي، ووصّل Antigravity
# بالطريقة المعتادة — إذ تصل الآن إعادة التوجيه 127.0.0.1:20128/callback إلى VPS عبر SSH.
```

لأنك تصل إلى لوحة المعلومات عبر `localhost:20128`، تكتمل موافقة Google
ويُسلَّم ردّ الاتصال إلى الخادم عبر النفق نفسه —
ولا حاجة إلى كتلة. أبقِ النفق مفتوحًا حتى يظهر الاتصال على أنه نشط.

على خلاف مزوّدي loopback الثابت أدناه، **تكفي عملية إعادة توجيه واحدة** هنا:
إذ يستخدم ردّ اتصال Antigravity منفذ لوحة المعلومات نفسه، ولذلك لا يوجد منفذ ثانٍ
خاص بالمزوّد يتعين تمريره عبر النفق.

> يتوفر بديل يعمل بالكامل دون واجهة رسومية (لا مساعد ولا نفق)، وهو إعداد بيانات اعتماد الويب
> **الخاصة بك** لـ Google OAuth مع عنوان URL أساسي عام؛ راجع متغيرات بيئة OAuth
> الخاصة بالمزوّد. لا يتطلب الخياران أعلاه أي إعداد إضافي في Google.

---

## توصيل Codex / Grok بالتثبيت عن بعد (موفري الاسترجاع الثابت)

Codex و xAI (`xai-oauth`) و Grok CLI (`grok-cli`) سجل أ** مُثَبَّت** الاسترجاع `redirect_uri` مع تطبيق OAuth المنبع الخاص بهم. لا يمكن لـ NexusAI تغييره — يقوم الموفر دائمًا بإرسال المتصفح مرة أخرى إلى نفس العنوان المشفر:

| مزود        | تم إصلاح رد الاتصال الذي يعيد الموفر التوجيه إليه |
| ----------- | ------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`             |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                 |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                 |

`localhost` هناك يعني** الجهاز الذي يقوم بتشغيل المتصفح** ، بينما يستمع خادم رد الاتصال PKCE الخاص بـ NexusAI إلى** الخادم** الاسترجاع. افتح لوحة المعلومات على عنوان LAN مثل `http://192.168.0.15:20128` ولن يلتقيا أبدًا: يتم تسليم رمز التفويض إلى `localhost:1455` الكمبيوتر المحمول الخاص بك، حيث لا يوجد شيء يستمع، ويفشل الموفر في تسجيل الدخول دون ظهور خطأ.

تكتشف لوحة المعلومات ذلك قبل فتح النافذة المنبثقة وتعرض أمر النفق بدلاً من ترك تسجيل الدخول يفشل بصمت (#8046).

### إصلاح — إلى الأمام** كلاهما** الموانئ

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

مطلوب عمليتي توجيه، ولا تزال عملية إعادة توجيه واحدة فقط فاشلة:

- **`20128`** (منفذ لوحة المعلومات) يجعل الأصل مضيفًا محليًا حقيقيًا، وهو ما يجعل NexusAI يبدأ خادم رد الاتصال PKCE على الإطلاق — ولا يصل أصل LAN أبدًا إلى هذا الفرع.
- **`1455`** (منفذ رد الاتصال الثابت الخاص بالموفر) هو المكان الذي يتم إرسال المتصفح إليه مرة أخرى؛ يجب أن يمر عبر النفق إلى استرجاع الخادم.

قم بتبديل `1455` بـ `56121`/`56122` عند توصيل xAI أو Grok CLI، و `20128` بمنفذ لوحة المعلومات الفعلي. أبقِ النفق مفتوحًا حتى يظهر الاتصال نشطًا.

> **لا الوصول إلى SSH ؟** يقبل Codex و Grok CLI أيضًا الرمز المميز الملصق — the** لصق مفتاح API** /** استيراد auth.json** علامة التبويب في مربع حوار الاتصال. لا يحتوي هذا المسار على رد اتصال استرجاعي، لذا فهو يعمل من أي أصل. يقبل Codex بالإضافة إلى ذلك رمز الوصول المجرد أو blob لجلسة `~/.codex/auth.json`. يتم إدخال رمز الوصول الشخصي Codex غير الشفاف (`at-...`) في ملف** رمز الوصول** فاتورة غير مدفوعة. يتم فحص الحساب قبل حفظ الرمز المميز. يتمتع الرمز المميز بعمر محدود ويجب تدويره، حتى عندما لا يعرض المُصدر أي انتهاء صلاحية. لا يؤدي حذف الاتصال المحلي إلى إلغاء الرمز المميز للمنبع. قم بإلغائه على https://chatgpt.com/admin/access-tokens. وهذا توافق مع بيانات الاعتماد الرسمية للنشر الخاص الموثوق به، وليس تأييدًا. تصف صفحة رمز الوصول المخصصة حاليًا مساحات عمل Business وEnterprise؛ لا تزال مستندات مصادقة Codex العامة تصف Enterprise.

---

## إدارة الرموز

```bash
nexusai tokens create --name "laptop" --scope write [--expires 30]
#   ↳ يطبع السر مرة واحدة فقط، فانسخه الآن
nexusai tokens list                 # مُقنّعة: المعرّف والاسم والنطاق والبادئة والحالة والانتهاء
nexusai tokens revoke <id|prefix>   # إلغاء فوري
nexusai tokens scopes               # شرح النطاقات الثلاثة
```

تتطلب أوامر `tokens` بيانات اعتماد من نوع **admin**. ويمكنك أيضًا إدارة الرموز في
لوحة التحكم ضمن **Settings ← Access Tokens** (الإنشاء، والإلغاء، والنسخ مرة واحدة).

لا يمكن سكّ رمز بصلاحيات أعلى مما يملكه منشئه. ولا يُنشئ رمز `admin` إلا المشغّل: أي جلسة لوحة التحكم، أو CLI المحلية على الخادم نفسه، أو `nexusai connect` مع كلمة المرور. وتستطيع بيانات الاعتماد الآلية (رمز وصول `admin`، أو مفتاح API بنطاق `manage`/`admin`) سكّ رموز `write` و`read` فقط، فإذا طلبت `--scope admin` تُعيد `403`. وتعطيل تسجيل الدخول لا يفتح باب السكّ: فرمز الوصول بأي نطاق هو بيانات اعتماد تقبلها المسارات المصادَقة دائمًا، فيتلقى الاستدعاء المجهول الخطأ `401` مهما كان النطاق.

---

## إعداد CLI للبرمجة من كتالوج البعيد

يقرأ `nexusai configure` كتالوج النماذج الحي للخادم **النشط**، ويكتب إعدادًا على **جهازك** أنت.

```bash
nexusai configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# غير تفاعلي
nexusai configure codex --provider glm --model glm/glm-5.2 --name glm52

# أبقِ نموذجًا كثير الاستخدام في أعلى منتقي التفاعل
nexusai configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

يحتفظ المنتقي بمعرّفات النماذج فقط (دون عناوين URL أو بيانات اعتماد) في الملف المحلي
`model-preferences.json`، مُحدَّدةً بالسياق وهدف CLI. وتظهر المفضلات قبل الاختيارات الأخيرة، ويزيل `--unfavorite` النموذج المختار من قائمة ذلك السياق/الهدف.

يشير الملف الشخصي المكتوب إلى مفتاح الاستدلال عبر متغير البيئة (`NEXUSAI_API_KEY`)، فلا يُكتب السر على القرص أبدًا. أما الإعداد الأساسي لمرة واحدة في Codex (كتلة `[model_providers.nexusai]`) فانظر [دليل إعداد Codex CLI](./CODEX-CLI-CONFIGURATION.md).

### تشغيل CLI مقابل الخادم البعيد (دون كتابة إعداد)

يحترم `nexusai run <target>` السياق النشط أيضًا: يُحقن عنوان URL الأساسي للخادم البعيد وبيانات اعتماد السياق في العملية المُشغَّلة فقط.

```bash
nexusai connect 192.168.0.15
nexusai run claude   --model openai/gpt-5.4          # Claude Code ← البعيد
nexusai run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
nexusai run opencode --model glm/glm-5.2 -- run "reply OK"

# معاينة ما سيُشغَّل بالضبط (أسماء مفاتيح البيئة فقط، لا قيمها):
nexusai run codex --dry-run --json
```

الأهداف: `claude` و`codex` و`aider` و`goose` و`opencode` و`qwen` و`gemini`
(المصدر الوحيد: `bin/cli/cli-manifest.mjs`). ويعمل Qwen وGemini بمجلد منزل معزول ومؤقت يُحذف عند الخروج، فلا يمسّ التشغيل إعدادات أدواتك الشخصية ولا يتسرب إليها.

### أوامر الإعداد لكل CLI

كل CLI مدعومة لها أمر إعداد يدرك الخادم البعيد (وكلها تحترم السياق النشط، أو `--remote <url> --api-key <key>`):

| CLI         | Command                    | What it writes                                                                                                                                                              |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `nexusai setup-codex`    | ملفات تعريف `~/.codex/<name>.config.toml` (لكل نموذج)                                                                                                                       |
| Claude Code | `nexusai setup-claude`   | `~/.claude/profiles/<name>/settings.json` (لكل نموذج)                                                                                                                       |
| OpenCode    | `nexusai setup-opencode` | `~/.config/opencode/opencode.json`: مزوّد `nexusai` المتوافق مع openai مع كل نماذج الكتالوج (شغّل `opencode -m nexusai/<model>`)                                        |
| Cline       | `nexusai setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (وضع CLI) + يطبع إعدادات امتداد VS Code لتلصقها (متوافق مع OpenAI، وعنوان Base URL **دون** `/v1`)                                |
| Kilo Code   | `nexusai setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + إعدادات `kilocode.*` لـ VS Code، متوافقة مع OpenAI، وعنوان Base URL **مع** `/v1`                                                    |
| Continue    | `nexusai setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI الأمر `cn`): `provider: openai`، و`apiBase` **مع** `/v1`، والمفتاح عبر `${{ secrets.NEXUSAI_API_KEY }}`                |
| Cursor      | `nexusai setup-cursor`   | يطبع خطوات داخل التطبيق (Settings ← Models ← Override OpenAI Base URL **مع** `/v1` + المفتاح + النموذج). إعداد Cursor قاعدة SQLite مُعتمة، ونافذة الدردشة فقط               |
| Roo Code    | `nexusai setup-roo`      | يكتب ملف JSON لاستيراد Roo (`~/.nexusai/roo-settings.json`) ويضبط `roo-cline.autoImportSettingsPath` ويطبع خطوات الواجهة (متوافق مع OpenAI، وعنوان Base URL **مع** `/v1`) |
| Crush       | `nexusai setup-crush`    | `~/.config/crush/crush.json`: مزوّد `openai-compat`، و`base_url` **مع** `/v1`، والمفتاح عبر `$NEXUSAI_API_KEY`                                                            |
| Zed         | `nexusai setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.nexusai`، و`api_url` **مع** `/v1`، ويقرأ Zed المفتاح من `$NEXUSAI_API_KEY` (ولا يُكتب أبدًا)          |
| Goose       | `nexusai setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **دون** `/v1` + `GOOSE_MODEL`) + وصفة بيئة (env recipe)                                              |
| Aider       | `nexusai setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **دون** `/v1` + `model: openai/<id>`) + وصفة بيئة (`aider --message --yes`)                                                          |
| Qwen Code   | `nexusai setup-qwen`     | إدخال `modelProviders.openai` بالإصدار V4 في `~/.qwen/settings.json` + `NEXUSAI_API_KEY` في `~/.qwen/.env`                                                                |

```bash
# OpenCode (مزوّد متوافق مع openai، كل نماذج الكتالوج، VPS بعيد)
nexusai setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
nexusai setup-opencode --only glm,kimi        # أبقِ النماذج المطابقة فقط
opencode -m nexusai/glm/glm-5.2 "..."          # صدّر NEXUSAI_API_KEY أولًا
```

> يتوفر لدى OpenCode أيضًا تكامل **إضافة** أغنى: إذ يثبّت `nexusai setup opencode`
> (الذي صار يدرك الخادم البعيد عبر `--remote`) الحزمة `@nexusai/opencode-plugin`.
> و`setup-opencode` بديل أخف يتوافق مع openai. ويُشار إلى مفتاح API عبر
> `{env:NEXUSAI_API_KEY}` ولا يُكتب على القرص أبدًا.
>
> على OpenCode v2 استخدم `@nexusai/opencode-plugin-v2` بدلًا منه: الكتالوج نفسه، لكن
> عقد المحمّل مختلف. فهو يقرأ المفتاح من مخزن بيانات الاعتماد الخاص بـ OpenCode عندما يكون
> التكامل متصلًا، لذلك لا يحتاج الخادم البعيد إلى أي مفتاح في `opencode.json`.

---

## إدارة السياقات (التبديل بين الخوادم)

**السياق** هو خادم محفوظ (baseUrl + credential + scope). ينشئ `nexusai connect` سياقًا ويجعله نشطًا؛ ومنذ ذلك الحين تستهدف كل الأوامر هذا السياق. قم بإدارتها والتبديل بينها باستخدام `nexusai contexts`:

```bash
nexusai contexts list            # جميع السياقات؛ يتم تمييز السياق النشط بـ ●
nexusai contexts current         # الخادم النشط، حالة المصادقة، النطاق
```

```text
  | الاسم   | عنوان URL الأساسي         | المصادقة | النطاق | الوصف
● | vps     | http://100.67.86.91:20128 | token | admin | NexusAI عن بعد (…)
  | default | http://localhost:20128    | ✗     |       |
```

**تبديل الخوادم** — يتبع كل أمر لاحق السياق النشط:

```bash
nexusai contexts use vps         # → جميع الأوامر تستهدف الآن الخادم الافتراضي الخاص (VPS) البعيد
nexusai tokens list              #   (يعمل على الخادم الافتراضي الخاص (VPS))

nexusai contexts use default     # → العودة إلى localhost
nexusai tokens list              #   (يعمل على الخادم المحلي)
```

**إضافة سياق يدويًا** (بدلاً من `connect`)، أو فحصه، أو إعادة تسميته:

```bash
nexusai contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "صندوق الاختبار"
nexusai contexts show staging    # التفاصيل الكاملة لسياق واحد
nexusai contexts rename staging stg
```

**إزالة سياق** — يطلب تأكيدًا؛ مرر `--yes` لتخطيه (مطلوب للنصوص البرمجية / الصدف غير التفاعلية، والتي ترفض بأمان بخلاف ذلك):

```bash
nexusai contexts remove stg --yes
```

> لا يمكن إزالة `default` (localhost). تؤدي إزالة السياق النشط إلى العودة إلى `default`. نصيحة: إزالة سياق تؤدي فقط إلى حذف بيانات الاعتماد المحفوظة **محليًا** — قم بإلغاء الرمز المميز على الخادم باستخدام `nexusai tokens revoke <id>` لإنهاء الوصول فعليًا.

**تصدير / استيراد** السياقات (على سبيل المثال لنقلها بين الأجهزة). تستبعد عمليات التصدير بيانات الاعتماد افتراضيًا، بما في ذلك بيانات الاعتماد المخزنة بواسطة آلية الرجوع للملف. استخدم `--include-secrets` بشكل صريح عندما تكون هناك حاجة لنسخة احتياطية محمولة تحتوي على بيانات اعتماد:

```bash
nexusai contexts export --out contexts.json     # منقح؛ الوجهة الافتراضية: stdout
nexusai contexts export --include-secrets --out private-contexts.json
nexusai contexts import contexts.json            # الكتابة فوق؛ --merge للاحتفاظ بالموجود
nexusai contexts migrate --yes                  # نقل الرموز المميزة القديمة ذات النص العادي إلى سلسلة المفاتيح
```

يقوم `--include-secrets` بحل مراجع سلسلة المفاتيح قبل التصدير ويفشل إذا تعذر قراءة أي بيانات اعتماد مشار إليها. يأخذ `--no-secrets` الأسبقية دائمًا. تتم كتابة ملفات التصدير بشكل ذري بوضع `0600`. تعامل مع التصدير الصريح الذي يحتوي على أسرار كمادة سرية. على الأنظمة التي لا تحتوي على واجهة رسومية (headless systems) وبدون سلسلة مفاتيح نظام تشغيل قابلة للاستخدام، يعود CLI إلى `config.json` بوضع `0600` ويطبع تحذيرًا لمرة واحدة؛ ويبقى التصدير الافتراضي منقحًا في هذا الوضع.

---

## فحص سريع شامل

دورة حياة قابلة للنسخ واللصق للتحقق من إعداد بعيد من البداية — الاتصال، وإصدار
رمز مميز مقيّد النطاق، وتوجيه أمر، والعودة، ثم التفكيك. استبدل
`192.168.0.15` بمضيف خادمك/IP الخاص به (Tailscale أو LAN أو عنوان URL عام
يبدأ بـ `https://…`).

```bash
# 1. الاتصال (كلمة المرور ← رمز مميز بصلاحية admin، يُحفظ كسياق ويصبح نشطًا)
nexusai connect 192.168.0.15                 # أو: --key oma_live_xxxx  (من دون كلمة مرور)
nexusai contexts current                     # يعرض الخادم البعيد + النطاق

# 2. استخدامه — تُنفَّذ أوامر الإدارة الآن على الخادم البعيد
nexusai tokens create --name laptop --scope read   # إصدار رمز مميز ذي نطاق أضيق
nexusai tokens list                                 # قائمة مقنّعة من الخادم البعيد

# 3. التبديل ذهابًا وإيابًا
nexusai contexts use default                 # → محلي
nexusai contexts use 192-168-0-15            # → بعيد مجددًا (الاسم من `contexts list`)

# 4. التفكيك. ملاحظة: لا يحذف `contexts remove` سوى بيانات الاعتماد المحلية —
#    ولا يلغي الرمز المميز على الخادم. ألغِه على الخادم أولًا إذا كنت
#    تريد إنهاء الوصول فعليًا.
nexusai tokens revoke <id|prefix>            # ينهي الوصول على الخادم
nexusai contexts remove 192-168-0-15 --yes   # حذف السياق المحلي (حتى إن كان نشطًا ← يرجع إلى default)، من دون مطالبة
```

> يجعل `--yes` الأمر `contexts remove` غير تفاعلي (وهو مطلوب في البرامج النصية/CI؛ ومن دونه
> يرفض الصدَف غير التفاعلي العملية بأمان بدلًا من التعليق). تؤدي إزالة السياق
> **النشط** إلى الرجوع إلى `default` تلقائيًا.

---

## ملاحظات الأمان

- يُعرض النص الصريح للرمز المميز مرة واحدة؛ ولا يُحفَظ إلا تجزئة SHA-256 (كما هو الحال مع مفاتيح API).
- يعيد `nexusai connect` استخدام آلية قفل محاولات تسجيل الدخول بالقوة الغاشمة، بالإضافة إلى تسجيل أحداث التدقيق.
- يُفضَّل استخدام HTTPS أو Tailnet للنقل؛ ويكون المضيف المجرّد مضبوطًا افتراضيًا على `http://`
  لتسهيل الاستخدام ضمن LAN/Tailscale — مرّر عنوان URL كاملًا يبدأ بـ `https://…` لاستخدام TLS.
- ملف السياق المحلي المفضّل هو `~/.nexusai/config.json` (`chmod 600`)،
  ولا يحتوي إلا على `credentialRef`؛ أما الرمز المميز نفسه فيُخزَّن في سلسلة مفاتيح نظام التشغيل
  (`keytar`) ولا يُطبع مطلقًا في السجلات. تستخدم عمليات التثبيت دون واجهة رسومية التي لا تتوفر لها
  سلسلة مفاتيح أصلية عاملة ملف `0600` نفسه كخيار احتياطي صريح،
  وتُصدر تحذيرًا مرة واحدة. استخدم `nexusai contexts migrate --yes` بعد تثبيت
  واجهة خلفية لسلسلة المفاتيح.

---

## نقاط نهاية API (مرجع)

| الطريقة | المسار                | المصادقة                          | النطاق                   |
| ------- | --------------------- | --------------------------------- | ------------------------ |
| POST    | `/api/cli/connect`    | كلمة المرور؛ و2FA إذا كان مفعّلًا | — (عام، محمي بكلمة مرور) |
| GET     | `/api/cli/whoami`     | رمز وصول                          | قراءة                    |
| GET     | `/api/cli/tokens`     | رمز وصول                          | إدارة                    |
| POST    | `/api/cli/tokens`     | رمز وصول                          | إدارة                    |
| DELETE  | `/api/cli/tokens/:id` | رمز وصول                          | إدارة                    |

راجع [openapi.yaml](../openapi.yaml) للاطلاع على المخططات الكاملة.
