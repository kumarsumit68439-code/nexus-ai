# 🐳 Docker Guide — NexusAI (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Kompletny przewodnik dotyczący wdrażania za pomocą Dockera. Aby szybko rozpocząć, zobacz [sekcję README dotyczącą Dockera](../README.md#-docker).

## Spis treści

- [Szybki bieg](#quick-run)
- [Z plikiem środowiska](#with-environment-file)
- [Docker Utwórz](#docker-compose)
- [Dostępne profile](#available-profiles)
- [Hartowanie kontenerów](#container-hardening)
- [Konfigurowanie narzędzi CLI hosta, gdy NexusAI działa w Docker](#configuring-host-cli-tools-when-nexusai-runs-in-docker)
- [Redis Sidecar](#redis-sidecar)
- [Produkcja Komponuj](#production-compose)
- [Etapy pliku Docker](#dockerfile-stages)
- [Krytyczne zmienne środowiskowe](#critical-environment-variables)
- [Docker Komponuj za pomocą Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare Szybki tunel](#cloudflare-quick-tunnel)
- [Tagi obrazów](#image-tags)
- [Aktualizacje panelu w Docker](#dashboard-updates-in-docker)
- [Dostępność: domyślnie SQLite to pojedyncza replika](#availability-default-sqlite-is-single-replica)
- [błędy regionalne Gemini wewnątrz Docker](#gemini-regional-errors-inside-docker)
- [Ważne uwagi](#important-notes)

---

## Szybki bieg

> **Self-host w jednym poleceniu?** Zobacz [Przewodnik po Self-Hoście](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (opublikowany obraz + Redis, tylko pętla zwrotna, bez wyboru profilu). Poniższe Szybkie uruchomienie to ścieżka z jednym kontenerem dla użytkowników, którzy już korzystają Redis gdzie indziej.

```bash
docker run -d \
  --name nexusai \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v nexusai-data:/app/data \
  kumarsumit68439-code/nexusai:latest
```

## Z plikiem środowiska

```bash
# Copy and edit .env first
cp .env.example .env

docker run -d \
  --name nexusai \
  --restart unless-stopped \
  --stop-timeout 40 \
  --env-file .env \
  -p 20128:20128 \
  -v nexusai-data:/app/data \
  kumarsumit68439-code/nexusai:latest
```

## Docker Compose

```bash
# Profil podstawowy (bez narzędzi CLI)
docker compose --profile base up -d

# Profil CLI (wbudowane Claude Code, Codex i OpenClaw)
docker compose --profile cli up -d

# Profil hosta (przeznaczony głównie dla systemu Linux; montuje pliki binarne CLI hosta tylko do odczytu)
docker compose --profile host up -d

# Profil webowy (Chromium/Playwright dla dostawców korzystających z sesji internetowych)
docker compose --profile web up -d

# Połączenie profilu CLI z kontenerem pomocniczym CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## Dostępne profile

NexusAI udostępnia profile Compose dla głównych wariantów wdrożenia. Wybierz profil odpowiadający Twojemu środowisku.

| Profil            | Usługa           | Kiedy używać                                                                                                                                                                     | Polecenie                                    |
| ----------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (domyślny) | `nexusai-base` | Serwer bez interfejsu graficznego / minimalne środowisko uruchomieniowe, bez dołączonych narzędzi CLI dostawców                                                                  | `docker compose --profile base up -d`        |
| `cli`             | `nexusai-cli`  | Przepływy pracy agentów wywołujące `nexusai providers/setup/doctor` oraz dołączone narzędzia CLI (Codex, Claude Code, Droid, OpenClaw)                                         | `docker compose --profile cli up -d`         |
| `host`            | `nexusai-host` | Hosty z systemem Linux, które chcą uzyskać dostęp podobny do `network_mode` do narzędzi CLI hosta przez montowanie `~/.local/bin`, `~/.codex`, `~/.claude` itd. tylko do odczytu | `docker compose --profile host up -d`        |
| `cliproxyapi`     | `cliproxyapi`    | Uruchamia kontener pomocniczy [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) na porcie `8317` w celu pośredniczenia w dostępie do nadrzędnych narzędzi CLI          | `docker compose --profile cliproxyapi up -d` |
| `web`             | `nexusai-web`  | Dostawcy korzystający z sesji internetowych, którzy wymagają przeglądarki: `gemini-web`, `claude-web`, `claude-turnstile` (buduje `runner-web`, Chromium w zestawie)             | `docker compose --profile web up -d`         |

> Można łączyć wiele profili: `docker compose --profile cli --profile cliproxyapi up -d`.

## Hartowanie kontenerów

Usługi aplikacji `base`, `web`, `cli` i `host` w `docker-compose.yml` korzystają `cap_drop: [ALL]` i opcji zabezpieczeń `no-new-privileges:true`. Obraz działa jako `node` użytkownika innego niż root i nasłuchuje na wysokich portach, więc nie potrzebuje możliwości Linux. Opcja zabezpieczeń uniemożliwia procesom uzyskiwanie uprawnień poprzez pliki binarne setuid.

Tylko profil `cli` montuje gniazdo Docker dla auto-updatera. Zobacz [Właz ewakuacyjny: skonfiguruj własne CLIs kontenera](#escape-hatch-configure-the-containers-own-clis-use-sparingly) pod kątem konsekwencji związanych z bezpieczeństwem.

Domyślnie główny system plików pozostaje zapisywalny. Profil `cli` zapisuje konfigurację CLI i pamięć podręczną w katalogu domowym kontenera, profil `web` przechowuje stan sesji Chromium, a środowisko wykonawcze Next.js może zapisywać pamięć podręczną poza `/app/data`.

Aby wypróbować główny system plików tylko do odczytu z profilem `base`, zapisz go jako `docker-compose.override.yml` obok `docker-compose.yml`. Funkcja Utwórz automatycznie odczyta zastąpienie.

```yaml
services:
  nexusai-base:
    read_only: true
    tmpfs:
      - /tmp
```

```bash
docker compose --profile base up -d
```

Istniejący uchwyt `/app/data` pozostaje zapisywalny. Przed użyciem tego zastąpienia w środowisku produkcyjnym przetestuj obciążenie, ponieważ może być konieczne zapisanie w innych ścieżkach.

## Konfigurowanie narzędzi CLI hosta, gdy NexusAI działa w Dockerze

`nexusai setup-codex`, `setup-claude`, `config set <tool>` oraz przycisk
**Zapisz konfigurację** w panelu zapisują pliki takie jak `~/.codex/*.config.toml`. Ścieżki te
mają znaczenie wyłącznie na maszynie, na której faktycznie działa CLI. Uruchomienie
tych poleceń wewnątrz kontenera powoduje zapis w katalogu domowym kontenera (`/home/node` —
obraz działa jako `USER node`), z którego żadne CLI hosta nigdy ich nie odczyta i którego
zawartość zostanie usunięta w chwili ponownego utworzenia kontenera.

NexusAI wykrywa tę sytuację i zamiast zgłaszać sukces, z którego nie można skorzystać,
odmawia zapisu oraz wyświetla instrukcje: CLI kończy działanie z kodem `2`, a API odpowiada
kodem `422` z `containerEphemeralTarget: true`.

### Zalecane: uruchom CLI na hoście, a NexusAI w Dockerze

Kontener udostępnia API, natomiast CLI konfiguruje narzędzia na hoście.

```bash
docker compose --profile base up -d

npm install -g nexusai
nexusai connect http://localhost:20128   # skieruj CLI do kontenera
nexusai setup-codex                      # zapisuje właściwy katalog ~/.codex na hoście
```

To właściwy wybór, gdy Codex, Claude Code, Cursor lub podobne narzędzia działają na
laptopie — a jest to typowa konfiguracja.

### Alternatywa: zamontuj katalogi konfiguracyjne hosta (`host` profile)

Jeśli chcesz, aby sam kontener zapisywał konfigurację hosta, zamontuj w nim odpowiednie
katalogi i ustaw `CLI_CONFIG_HOME` na katalog główny montowania. Profil `host`
już to robi:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

To właśnie montowanie typu bind sprawia, że ścieżce można zaufać: NexusAI odczytuje
`/proc/self/mountinfo` i zezwala na zapis do zamontowanych ścieżek (oraz do katalogów,
których katalogi podrzędne są punktami montowania — dokładnie tak jak `/host-home`
powyżej), nadal odmawiając zapisu do niezamontowanych ścieżek.

### Obejście: skonfiguruj narzędzia CLI samego kontenera (używaj oszczędnie)

Jeśli narzędzia CLI rzeczywiście znajdują się wewnątrz kontenera (profil `cli`), zapis
jest zamierzony. Przekaż `--allow-container-write` do dowolnego polecenia `setup-*`
albo ustaw `NEXUSAI_ALLOW_CONTAINER_CONFIG_WRITE=true` dla serwera. Zapis zostanie
wykonany wraz z ostrzeżeniem, że nie przetrwa usunięcia kontenera.

> **Ostrzeżenie dotyczące bezpieczeństwa — profil `cli` i montowanie `docker.sock`.**
> Profil `cli` montuje `/var/run/docker.sock`, aby automatyczny aktualizator wewnątrz
> kontenera mógł ponownie utworzyć stos za pośrednictwem demona hosta
> (`src/lib/system/autoUpdate.ts` sprawdza obecność tego gniazda i pomija
> ścieżkę Dockera, gdy go nie ma). To gniazdo stanowi **granicę zaufania zapewniającą
> uprawnienia root na hoście**: wszystko, co może uzyskać do niego dostęp, steruje demonem
> Dockera na hoście jako root — może tworzyć, sprawdzać, zatrzymywać i usuwać dowolne
> kontenery na hoście. Konsekwencje:
>
> 1. **Nigdy nie udostępniaj portu profilu `cli` w sieci.** Opublikuj
>    go na `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`)
>    — profil `cli` dostępny z sieci LAN sprawia, że dowolna luka RCE na poziomie
>    panelu prowadzi do pełnego przejęcia hosta.
> 2. **Nie montuj żadnych dodatkowych katalogów hosta w profilu `cli`.**
>    Gniazdo Dockera wraz z jakimkolwiek dodatkowym montowaniem zapewnia kontenerowi
>    pełny dostęp do odczytu i zapisu systemu plików oraz konfiguracji hosta. Jeśli
>    narzędzie musi mieć dostęp do projektu, uruchom je lokalnie za pomocą pliku binarnego
>    CLI — nie montuj projektu w kontenerze `cli`.
>
> Jeśli nie potrzebujesz automatycznej aktualizacji z wnętrza kontenera, pozostaw profil
> `cli` wyłączony (`COMPOSE_PROFILES=core,redis` lub krócej). Pozostałe profile nie
> montują gniazda Dockera.
>
> Powiązany model zagrożeń dotyczący MITM opisano w pliku
> `docs/security/MITM-TPROXY-DECRYPT.md` (git; nie jest kompilowany do `/docs`),
> a łańcuch pochodzenia plików binarnych
> `codex`/`claude-code`/`droid`/`openclaw` — w pliku `docs/security/SUPPLY_CHAIN.md`.

## Sidecar Redis

NexusAI korzysta z Redis jako zaplecza rozproszonego ogranicznika częstotliwości żądań i współdzielonej pamięci podręcznej. Usługa `redis` jest **zawsze zdefiniowana** w pliku `docker-compose.yml` (nie jest ograniczona żadnym profilem) i uruchamia się wraz z każdym innym profilem.

| Szczegół                   | Wartość                                   |
| -------------------------- | ----------------------------------------- |
| Obraz                      | `redis:7-alpine`                          |
| Nazwa kontenera            | `nexusai-redis`                         |
| Port wewnętrzny            | `6379`                                    |
| Port hosta (nadpisywalny)  | `REDIS_PORT` (domyślnie `6379`)           |
| Adres hosta (nadpisywalny) | `REDIS_BIND_HOST` (domyślnie `127.0.0.1`) |
| Wolumin                    | `nexusai-redis-data` → `/data`          |
| Kontrola stanu             | `redis-cli ping` (interwał 10 s)          |

Powiązane zmienne środowiskowe:

- `REDIS_URL` — ciąg połączenia przekazywany do aplikacji (domyślnie `redis://redis:6379`).
- `REDIS_PORT` — mapowanie portu kontenera Redis po stronie hosta.
- `REDIS_BIND_HOST` — interfejs hosta, na którym publikowany jest port. Domyślnie `127.0.0.1`.

> **Dlaczego domyślnie używany jest interfejs loopback:** sidecar działa bez `requirepass`, a kontenery
> aplikacji komunikują się z nim przez sieć compose (`redis:6379`) — opublikowany port służy
> wyłącznie narzędziom działającym po stronie hosta (`redis-cli`, lokalne `npm run dev`). Publikowanie na
> `0.0.0.0` udostępniłoby nieuwierzytelnioną usługę Redis każdemu hostowi w sieci LAN. Jeśli ustawisz
> `REDIS_BIND_HOST=0.0.0.0`, dodaj również `--requirepass` do pola `command:` usługi.

**Wyłączanie Redis** nie jest zalecane (ogranicznik częstotliwości żądań przełączy się na awaryjny tryb działający w pamięci). Jeśli jest to konieczne, usuń lub zakomentuj blok usługi `redis:` w pliku `docker-compose.yml` albo przeskaluj ją do zera:

```bash
docker compose up -d --scale redis=0
```

## Produkcja Komponuj

Aby uzyskać izolowaną migawkę produkcyjną działającą razem z deweloperem, użyj `docker-compose.prod.yml`.

| Szczegół                            | Wartość                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| Plik                                | `docker-compose.prod.yml`                                                             |
| Domyślny port pulpitu nawigacyjnego | `PROD_DASHBOARD_PORT=20130` (mapowany do wewnętrznego `${DASHBOARD_PORT:-20128}`)     |
| Domyślny port API                   | `PROD_API_PORT=20131`                                                                 |
| Obraz                               | `nexusai:prod` (zbudowany z celu `runner-cli` )                                     |
| pojemnik Redis                      | `nexusai-redis-prod` (`redis:8.8.5`, dedykowany wolumin `redis-prod-data` )         |
| Ilość danych                        | `nexusai-prod-data` (nazwany, utrwalony podczas przebudowy)                         |
| Kontrole stanu                      | `node healthcheck.mjs` + `redis-cli ping`, z `depends_on` bramkowanym na Redis health |

Jak używać:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

Stos prod działa równolegle z kompilacją deweloperską (różne nazwy kontenerów, porty i woluminy), dzięki czemu możesz wykonywać iteracje lokalnie, gdy produkcja nie działa.

## Etapy pliku Docker

Repozytorium dostarcza wieloetapowy plik Dockerfile (`Dockerfile`). Eksponowane są cztery etapy; wybierz odpowiedni `target` dla swojego przypadku użycia.

| Scena         | Obraz bazowy          | Zamiar                                                                                                                                                                                                                                                                                                                                   |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Instaluje deps (`npm ci --legacy-peer-deps`) i uruchamia `npm run build` ( domyślnie Turbopack — patrz Zasoby kompilacji poniżej)                                                                                                                                                                                                        |
| `runner-base` | `node:26-trixie-slim` | Środowisko produkcyjne z niezależnym wyjściem Next.js.** Brak dostawcy CLIs w pakiecie.**                                                                                                                                                                                                                                                |
| `runner-cli`  | `runner-base`         | Dodaje `git`, `docker.io`, `docker-compose` i globalne CLIs: `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Wybierz tę opcję w przypadku przepływów pracy agenta.**                                                                                                                                                |
| `runner-web`  | `runner-base`         | Dodaje Playwright + przeglądarkę Chromium (`--with-deps`) dla dostawców sesji internetowych: `gemini-web`, `claude-web`, `claude-turnstile`.** Wybierz tę opcję, jeśli korzystasz z usług tych dostawców** — zwykły obraz kończy się niepowodzeniem w momencie żądania bez niego (patrz uwaga dotycząca `-web` w sekcji Kanały wydania). |

Zbuduj konkretny cel ręcznie:

```bash
docker build --target runner-base -t nexusai:base .
docker build --target runner-cli  -t nexusai:cli  .
docker build --target runner-web  -t nexusai:web  .
```

### Zasoby czasu kompilacji

Trzy argumenty kompilacji kontrolują koszty etapu `builder`. Są przeznaczone wyłącznie do czasu kompilacji. — `NEXUSAI_MEMORY_MB` (poniżej) to oddzielne pokrętło służące do uruchamiania.

| Zbuduj argument             | Domyślny | Efekt                                                                                                       |
| --------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `NEXUSAI_USE_TURBOPACK`   | `0`      | `0` buduje się z pakietem internetowym: niższa pamięć szczytowa, wolniejsza. `1` decyduje się na Turbopack. |
| `NEXUSAI_BUILD_MEMORY_MB` | `6144`   | Sufit sterty V8 (`--max-old-space-size`) dla spawnowanego `next build`.                                     |
| `NEXUSAI_BUILD_WORKERS`   | `2`      | Pasze `CIRCLE_NODE_TOTAL`; Następnie wyprowadzamy `workers = N - 1` do zbierania danych stron.              |

`NEXUSAI_BUILD_WORKERS` to ten, który podnosi się na dużego konstruktora i ten, który podejrzewa, gdy ograniczona kompilacja umrze** Po** `✓ Compiled successfully`. Każdy proces roboczy danych strony jest własnym procesem, podobnie jak sam nadrzędny `next build` ; reprodukcja VPS na żywo (problem #7518) zmierzyła szczyt RSS każdego procesu przy ~ 4,5 GB niezależnie od flagi sterty `NODE_OPTIONS` (Turbopack kompiluje się w pamięci native/Rust poza stertą V8). Wartość domyślna `2` (→ 1 proces roboczy, łącznie 2 procesy) jest dostosowana do 16 GB / 4 vCPU hostowanych elementów uruchamiających GitHub, z których korzysta potok publikowania. W `8` (→ 7 pracowników) temu biegaczowi zabrakło pamięci i zestawowi kompilacji nie udało się wykonać kroku z `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 pracowników) nadal nie pasowało, gdy RSS na proces mierzono bezpośrednio, a nie wywnioskowano. `tests/unit/docker-build-memory-budget.test.ts` wykonuje arytmetykę na podstawie zmierzonej wartości i kończy się niepowodzeniem, jeśli któreś z pokręteł przekracza prowadnicę.

Turbopack kompiluje się w natywnej pamięci Rusta, która żyje** poza** stertę V8, więc `NEXUSAI_BUILD_MEMORY_MB` jej nie ogranicza. Na hoście z limitem pamięci kompilacja jest następnie SIGKILLed przez zabójcę OOM bez żadnego tekstu błędu. — po prostu zatrzymuje się w połowie `Creating an optimized production build`, co brzmi raczej jak zawieszenie, a nie brak pamięci. Dlatego właśnie `Dockerfile` domyślnie wybiera webpack (`NEXUSAI_USE_TURBOPACK=0`), w przeciwieństwie do `npm run dev` / `npm run build`, gdzie Turbopack jest domyślnym kodem: gołe `docker build .` bez argumentów kompilacji (które uruchamiają Railway i inne hosty uruchamiane jednym kliknięciem) nie może po cichu umierać w kreatorze z ograniczoną pamięcią. Opublikowane obrazy już jawnie przekazują `NEXUSAI_USE_TURBOPACK=0` w `docker-publish.yml`. W kreatorze z dużą ilością RAM wybierz Turbopack, aby przyspieszyć kompilację:

```bash
docker build --target runner-base \
  --build-arg NEXUSAI_USE_TURBOPACK=1 \
  -t nexusai:base .
```

`webpackBuildWorker` jest włączone, więc `next build` uruchamia rodzica** I** proces roboczy i każdy honoruje `NEXUSAI_BUILD_MEMORY_MB` osobno. Zwymiaruj sufit kontenera powyżej mniej więcej dwukrotnie większej wartości, a nie raz.

Zmierzone na tym drzewie (`--target runner-base`, `NEXUSAI_BUILD_MEMORY_MB=6144`):

| Pakieter           | Sufit kontenerowy | Wynik                                            |
| ------------------ | ----------------- | ------------------------------------------------ |
| Turbopack          | 8 GiB / 16 GiB    | OOM-zabity w obu przypadkach, po cichu           |
| pakiet internetowy | 8 GiB             | pracownik budowlany SIGKILLed                    |
| pakiet internetowy | 12 GiB            | udało się, osiągnęło szczyt na poziomie 11,1 GiB |

### Domyślne ustawienia środowiska wykonawczego

Wartości domyślne eksportowane przez `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `NEXUSAI_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `NEXUSAI_MIGRATIONS_DIR=/app/migrations`.

Zachowanie pamięci w Docker:

- Obraz ustawia `NEXUSAI_MEMORY_MB=1024` i wyprowadza z niego `NODE_OPTIONS=--max-old-space-size=1024`.
- Właściwy proces serwera jest uruchamiany przez samodzielny program uruchamiający, który odczytuje `NEXUSAI_MEMORY_MB` i dołącza `--max-old-space-size=<NEXUSAI_MEMORY_MB>`.
- Węzeł wykorzystuje ostatnią powtórzoną wartość `--max-old-space-size`, więc ustawienie `NEXUSAI_MEMORY_MB` kontroluje efektywny limit sterty Docker.
- Ponieważ obraz zawsze to ustawia, kalibracja RAM programu uruchamiającego nigdy nie ma zastosowania w przypadku Docker. Podnieś go jawnie dla obciążenia (tabela poniżej). `2048` jest wciąż za mały dla agenta kodującego `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Runtime RAM dla agentów kodujących

Wartość domyślna 1 GiB Docker to podłoga dashboard/light-chat, a nie wielkość produkcyjna. Długie treści `POST /v1/responses` (setki wiadomości, dziesiątki narzędzi) zachowują podczas kompresji wiele wykresów w pamięci. Dwa nakładające się żądania ~ 3 MiB / ~ 750 tys. tokenów przerwały V8 w pewnym momencie** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`), a także uderzył 16 GiB cgroup OOM. Zobacz [#7849](https://github.com/kumarsumit68439-code/nexus-ai/issues/7849).

Rozmiar** cgroup `--memory` nad stertą** Bufory natywne —, SQLite i pośrednie kompresje znajdują się poza V8.

| Obciążenie pracą                         | `NEXUSAI_MEMORY_MB`   | Kontener/grupa c          | Notatki                                                                                             |
| ---------------------------------------- | ----------------------- | ------------------------- | --------------------------------------------------------------------------------------------------- |
| Pulpit nawigacyjny, jeden lekki czat     | `1024` (domyślny obraz) | ≥2 GiB                    |                                                                                                     |
| Jeden agent kodujący (Claude/Codex/Grok) | `8192`                  | ≥10 GiB                   | Typowa jednosesyjna `/v1/responses`                                                                 |
| Dwa jednoczesne długie `/v1/responses`   | `10240`–`12288`         | ≥12–16 GiB                | Zmierzono przerwanie pracy V8 na ~ 12 GiB                                                           |
| Trzy równoczesne długie konteksty +      | nie w jednym procesie   | serializować / więcej RAM | Domyślny wstęp do wagi ciężkiej to 1 w locie; podniesienie go bez RAM ponownie wprowadza przerwanie |

`nexusai serve` na gołym metalu kalibruje ~ 35% RAM (zaciśnięty `[512, 4096]`), gdy `NEXUSAI_MEMORY_MB` jest** nieoprawny** . Docker zawsze ustawia `1024`, więc kalibracja nigdy nie przebiega na oficjalnym obrazie.

```bash
docker run -d --name nexusai --restart unless-stopped --stop-timeout 40 \
  -e NEXUSAI_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v nexusai-data:/app/data kumarsumit68439-code/nexusai:latest
```

## Krytyczne zmienne środowiskowe

Oprócz wartości domyślnych udokumentowanych w pliku [ENVIRONMENT.md](../reference/ENVIRONMENT.md), podczas uruchamiania w środowisku Docker najważniejsze są następujące zmienne:

| Zmienna                       | Przeznaczenie                                                                                                                                                                                                                                                               | Wartość domyślna               |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `NEXUSAI_WS_BRIDGE_SECRET`  | Współdzielony sekret mostu WebSocket. **Wymagany w środowisku produkcyjnym** — ustaw silny losowy ciąg znaków.                                                                                                                                                              | nieustawiona (należy ją podać) |
| `REDIS_URL`                   | Ciąg połączenia z backendem ogranicznika częstotliwości żądań / pamięci podręcznej                                                                                                                                                                                          | `redis://redis:6379`           |
| `REDIS_PORT`                  | Port hosta dla dołączonego kontenera Redis                                                                                                                                                                                                                                  | `6379`                         |
| `REDIS_BIND_HOST`             | Interfejs hosta, na którym publikowany jest port dołączonego kontenera Redis (interfejs pętli zwrotnej, chyba że dodasz AUTH)                                                                                                                                               | `127.0.0.1`                    |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Ścieżka hosta montowana w profilu `cli` jako `/workspace/nexusai` na potrzeby procedur samodzielnej aktualizacji                                                                                                                                                          | `.` (bieżący katalog)          |
| `NEXUSAI_MEMORY_MB`         | Limit sterty środowiska Node dla autonomicznego serwera Docker; zastępuje powyższą wartość domyślną obrazu. Agenty programistyczne: `8192`+ (zobacz [pamięć RAM środowiska uruchomieniowego](#runtime-ram-for-coding-agents)).                                              | `1024`                         |
| `DASHBOARD_PORT` / `API_PORT` | Zastępuje udostępnione porty panelu (20128) i API (20129)                                                                                                                                                                                                                   | `20128` / `20129`              |
| `APP_BIND_HOST`               | Interfejs hosta, na którym docker-compose publikuje porty panelu, API i live-WS. Gdy `REQUIRE_API_KEY=false` (wartość domyślna), `0.0.0.0` udostępnia anonimowy serwer proxy `/v1` w sieci LAN — zakres rozszerzaj tylko przy `REQUIRE_API_KEY=true` lub z odwrotnym proxy. | `127.0.0.1`                    |
| `CLIPROXY_BIND_HOST`          | Interfejs hosta, na którym docker-compose publikuje kontener pomocniczy `cliproxyapi` — jego wolumin danych przechowuje dane uwierzytelniające dostawców.                                                                                                                   | `127.0.0.1`                    |
| `NEXUSAI_PLUGINS_DIR`       | Katalog odczytywany przez skaner wtyczek środowiska uruchomieniowego i używany do ich instalacji. Ustaw go, gdy wtyczki są montowane przez powiązanie: wartość domyślna zależy od `HOME`, którego obraz nie musi eksportować.                                               | `~/.nexusai/plugins`         |
| `NEXUSAI_BASE_PATH`         | Podścieżka URL, gdy aplikacja jest publikowana za odwrotnym proxy (np. `/nexusai`)                                                                                                                                                                                        | _(pusta = katalog główny)_     |
| `NEXT_PUBLIC_BASE_URL`        | Publiczne źródło przeglądarki uwzględniające podścieżkę (np. `https://host/nexusai`)                                                                                                                                                                                      | nieustawiona                   |
| `PROD_DASHBOARD_PORT`         | Port hosta dla panelu w pliku `docker-compose.prod.yml`                                                                                                                                                                                                                     | `20130`                        |
| `CLIPROXYAPI_PORT`            | Port hosta dla kontenera pomocniczego `cliproxyapi`                                                                                                                                                                                                                         | `8317`                         |

## Odwrotne proxy na ścieżce podrzędnej (Traefik / nginx)

Next.js `basePath` jest kompilowany w samodzielny pakiet. NexusAI zapisuje wypaloną wartość w pliku wartowniczym w katalogu głównym aplikacji (zapisywanym podczas `npm run build`; czytany przez `scripts/docker/ensure-docker-base-path.mjs`) i porównuje ją z `NEXUSAI_BASE_PATH` podczas uruchamiania kontenera. Kiedy się różnią i obraz został zbudowany dla katalogu głównego domeny, punkt wejścia przepisuje samodzielne manifesty, osadzone literały `basePath`/`assetPrefix` (następne 16 renderuje zasób SSR URLs z samego `assetPrefix` — patcher odzwierciedla w nim podścieżkę), wypalony zasób `/_next/static` URLs (manifesty referencyjne klienta, importy multimediów, wstępnie renderowane strony błędów) i podkładka `process.env` klienta przed `node dev/run-standalone.mjs` biegnie.

### Kompilacja tworzenia kompozycji (zalecana)

Ustaw obie zmienne w `.env`, a następnie przebuduj, aby obraz i środowisko wykonawcze były zgodne:

```bash
# .env
NEXUSAI_BASE_PATH=/nexusai
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/nexusai
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` przekazuje `NEXUSAI_BASE_PATH` jako argument kompilacji Docker i jako zmienną środowiskową środowiska wykonawczego.

### Wstępnie zbudowana podścieżka środowiska wykonawczego + obrazu głównego

Opublikowane obrazy `kumarsumit68439-code/nexusai:*` są tworzone dla katalogu głównego domeny. Nadal możesz ustawić `NEXUSAI_BASE_PATH` w czasie wykonywania; kontener łata pakiet raz podczas uruchamiania. Połącz go z pasującym źródłem publicznym:

```yaml
services:
  nexusai:
    image: kumarsumit68439-code/nexusai:latest
    environment:
      NEXUSAI_BASE_PATH: /nexusai
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/nexusai
```

Skonfiguruj odwrotne proxy, aby przesyłać dalej** pełny** ścieżka zewnętrzna (nie usuwaj przedrostka). Traefik powinien skierować `PathPrefix(`/nexusai `)` do kontenera bez `StripPrefix`, więc Next.js otrzyma `/nexusai/...` i udostępni zasoby z `/nexusai/_next/...`.

Kontrola kondycji Docker sprawdza lekki punkt końcowy cyklu życia `/healthz` poprzedzony aktywnym `NEXUSAI_BASE_PATH`. `/api/monitoring/health` pozostaje dostępny do diagnostyki human/dashboard ; aby skierować na niego kontener HEALTHCHECK (na przykład w celu głębokiego egzekwowania stanu zdrowia), ustaw `NEXUSAI_HEALTHCHECK_PATH=/api/monitoring/health`. Ta ścieżka to A** głęboko** sprawdź (podsumowanie monitorowania DB + ) — odpowiednie dla rzadkiego `HEALTHCHECK` Docker, jeśli zdecydujesz się ponownie, ale** nie** dla interwałów Kubernetes `livenessProbe`.

Dla orkiestratorów (Kubernetes, Nomad itp.):

| Sonda                     | Woleć                                                                   | Unikać                                                               |
| ------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Żywotność                 | HTTP `GET /livez` lub TCP na głównym porcie (`PORT`, domyślnie `20128`) | `/api/monitoring/health` jako żywotność                              |
| Gotowość                  | HTTP `GET /healthz`                                                     | Małe limity czasu, które traktują zajętość pętli zdarzeń jako martwą |
| Głęboka / czarna skrzynka | `/api/monitoring/health`                                                | —                                                                    |

`/healthz` raportuje cykl życia procesu (`ok` / `starting` / `stopping`). `/livez` jest aktywny tylko w procesie (200, ilekroć program obsługi może działać; nie czeka na gotowość). Obydwa w dalszym ciągu działają w tej samej pętli zdarzeń węzła co obsługa żądań, więc katalogowanie powiązane z procesorem lub kompresja mogą je opóźnić. — busy ≠ dead. Preferuj żywotność TCP jeśli przekroczono limit czasu sond HTTP. Pełne wskazówki dotyczące sondy: [Przewodnik dotyczący monitorowania — Zalecenia dotyczące sondy Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Komponuj za pomocą Caddy (HTTPS Auto-TLS)

NexusAI można bezpiecznie ujawnić za pomocą automatycznego udostępniania SSL Caddy. Upewnij się, że rekord DNS A Twojej domeny wskazuje na IP Twojego serwera.

```yaml
services:
  nexusai:
    image: kumarsumit68439-code/nexusai:latest
    container_name: nexusai
    restart: unless-stopped
    volumes:
      - nexusai-data:/app/data
    environment:
      - PORT=20128
      # Browser-facing origin for OAuth callbacks, dashboard links, and generated public URLs.
      - NEXT_PUBLIC_BASE_URL=https://your-domain.com
      # Internal server-to-server URL for scheduled jobs / self-fetches.
      - BASE_URL=http://nexusai:20128
      - AUTH_COOKIE_SECURE=true

  caddy:
    image: caddy:latest
    container_name: caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    command: caddy reverse-proxy --from https://your-domain.com --to http://nexusai:20128

volumes:
  nexusai-data:
```

Caddy ustawia standardowe nagłówki przesyłania dla kontenera nadrzędnego. NexusAI używa `NEXT_PUBLIC_BASE_URL` jako kanonicznego źródła publicznego dla wywołań zwrotnych OAuth i generowanych łączy publicznych; uwierzytelnione zapisy na pulpicie nawigacyjnym wykorzystują żądania tego samego źródła oraz ochronę CSRF związaną z sesją. Włącz `NEXUSAI_TRUST_PROXY` tylko w przypadku zaawansowanych wdrożeń, w których celowo chcesz, aby NexusAI pobierał publiczne pochodzenie z zaufanych przekazywanych nagłówków zamiast jawnej konfiguracji.

## Szybki tunel Cloudflare

Obsługa panelu dla wdrożeń Docker obejmuje uruchamiany jednym kliknięciem **szybki tunel Cloudflare** na stronie `Dashboard → Endpoints`. Pierwsze włączenie pobiera `cloudflared` tylko wtedy, gdy jest potrzebny, uruchamia tymczasowy tunel do bieżącego punktu końcowego `/v1` i wyświetla wygenerowany adres URL `https://*.trycloudflare.com/v1` bezpośrednio pod standardowym publicznym adresem URL.

Panele tuneli punktów końcowych (Cloudflare, Tailscale, ngrok) można pokazywać lub ukrywać w `Settings → Appearance` bez zmiany stanu aktywnego tunelu.

### Uwagi dotyczące tuneli

- Adresy URL szybkich tuneli są tymczasowe i zmieniają się po każdym ponownym uruchomieniu.
- Szybkie tunele nie są automatycznie przywracane po ponownym uruchomieniu NexusAI lub kontenera. W razie potrzeby włącz je ponownie z poziomu panelu.
- Instalacja zarządzana obsługuje obecnie systemy Linux, macOS i Windows na architekturach `x64` / `arm64`.
- Zarządzane szybkie tunele domyślnie używają transportu HTTP/2, aby uniknąć uciążliwych ostrzeżeń dotyczących bufora UDP protokołu QUIC w środowiskach kontenerowych z ograniczonymi zasobami. Ustaw `CLOUDFLARED_PROTOCOL=quic` lub `auto`, jeśli chcesz użyć innego transportu.
- Obrazy Docker zawierają systemowe główne certyfikaty CA i przekazują je do zarządzanego procesu `cloudflared`, co pozwala uniknąć błędów zaufania TLS podczas uruchamiania tunelu wewnątrz kontenera.
- Ustaw `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`, jeśli chcesz, aby NexusAI używał istniejącego pliku wykonywalnego zamiast pobierać nowy.

## Tagi obrazów

| Obraz                        | Etykietka | Rozmiar                | Opis                                                        |
| ---------------------------- | --------- | ---------------------- | ----------------------------------------------------------- |
| `kumarsumit68439-code/nexusai` | `latest`  | ~ 530 MB skompresowany | Najwyższy** opublikowany** stabilny SemVer (nie git `main`) |
| `kumarsumit68439-code/nexusai` | `3.8.54`  | ~ 530 MB skompresowany | Przypnij tę klasę tagu dla GitOps                           |

Te same obrazy są publikowane w trzech repozytoriach z tymi samymi skrótami dla poszczególnych architektur: `kumarsumit68439-code/nexusai` (Docker Hub, organizacja Cheaper Inference, od wersji 3.8.53), `ghcr.io/cheaper-inference/nexusai` i starsze `kumarsumit68439-code/nexusai`, które przechowuje historię ściągania i nadal otrzymuje każdą wersję. Istniejące wdrożenia `kumarsumit68439-code/nexusai` są stale aktualizowane; zmiana nazwy obrazu jest opcjonalna. Poniższy kanał przedpremierowy `:next` / `:next-web` jest opublikowany tylko dla `kumarsumit68439-code/nexusai` i GHCR.

Manifest wieloplatformowy: natywny `linux/amd64` + `linux/arm64` (Apple Silicon, AWS Graviton, Raspberry Pi). Docker automatycznie wybiera pasującą architekturę; przekaż `--platform linux/amd64` jeśli chcesz wymusić emulację AMD64 na hostach ARM.

<a id="release-channels"></a>

### Zwolnij kanały

NexusAI publikuje osobne kanały Docker dla wydań stabilnych, testowania aktywnych gałęzi wydań i kompilacji programistycznych.

| Kanał                           | Źródło                                     | Zmienność                        | Zalecane użycie                                                                                                                                               |
| ------------------------------- | ------------------------------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | wydanie Signed/versioned                   | Niezmienny                       | Wdrożenia produkcyjne, które przypinają dokładną wersję                                                                                                       |
| `:latest` / `:latest-web`       | Najwyższy** opublikowany** stabilny SemVer | Zmienny stabilny wskaźnik        | Podąża za stabilnymi wydaniami** Po** zadanie publikowania SemVer wykonuje —** nie** śledź zatwierdzenia `main` lub niepublikowane zatwierdzenia `release/v*` |
| `:next` / `:next-web`           | Bieżąca domyślna gałąź `release/v*`        | Zmienny wskaźnik wersji wstępnej | Testowanie poprawek, które wylądowały w gałęzi aktywnego wydania, ale nie są jeszcze w wydaniu stabilnym                                                      |
| `:main` / `:main-web`           | oddział `main`                             | Zmienny wskaźnik rozwoju         | Tylko testy rozwojowe i integracyjne                                                                                                                          |

#### Dostawcy sesji internetowych: obrazy `-web`

Każdy kanał powyżej pełni także funkcję tagu `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), zbudowanego ze etapu `runner-web` — tego samego obrazu plus Playwright i przeglądarka Chromium. Zwykły obraz jest dostarczany** bez** Chrom; `gemini-web`, `claude-web` i `claude-turnstile` tego potrzebują.

Awaria jest odroczona, a nie czas uruchomienia: dostawcy ci wyświetlają swoje modele i wyświetlają się na pulpicie nawigacyjnym jako połączone, a tylko pierwsze żądanie kończy się niepowodzeniem

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Jeśli korzystasz z usług tych dostawców, ściągnij tag `-web` kanału, na którym już jesteś — nic innego się nie zmieni. W przypadku instalacji npm/CLI (bez obrazu Docker ) równoważnym brakującym elementem jest plik binarny przeglądarki: uruchom `npx playwright install chromium` na hoście.

#### Korzystanie z kanału przedpremierowego

Kanał `next` jest przebudowywany przy każdym wypchnięciu do bieżącej domyślnej gałęzi `release/v*` i publikowany zarówno dla AMD64 jak i ARM64. Starsze gałęzie konserwacji nie mogą go zastąpić. Kanał udostępnia obraz do ściągnięcia dla poprawek, które zostały scalone z gałęzią aktywnego wydania przed wycięciem kolejnego stabilnego znacznika.

```bash
docker pull kumarsumit68439-code/nexusai:next
docker pull kumarsumit68439-code/nexusai:next-web
```

W przypadku Docker Compose zastąp znacznik obrazu używany przez wybrany profil, a następnie pobierz i utwórz ponownie usługę:

```yaml
services:
  nexusai:
    image: kumarsumit68439-code/nexusai:next
```

```bash
docker compose pull
docker compose up -d
```

#### Bezpieczeństwo i wycofanie

`next` to pływający kanał przedpremierowy. Może się zmienić po każdym wypchnięciu do gałęzi aktywnego wydania i tak jest** nie jest obsługiwany do użytku produkcyjnego** . Przypnij podsumowanie obrazu podczas oceniania konkretnej kompilacji:

```bash
docker pull kumarsumit68439-code/nexusai:next
docker image inspect kumarsumit68439-code/nexusai:next --format '{{index .RepoDigests 0}}'
```

Przed testowaniem wykonaj kopię zapasową woluminu danych NexusAI lub katalogu danych zamontowanego w powiązaniu. Aby cofnąć, przywróć poprzednio używaną wersję stabilną lub przeanalizuj i utwórz ponownie kontener:

```bash
docker pull kumarsumit68439-code/nexusai:<stable-version>
docker compose up -d
```

Kompilacja z gałęzi wydania nigdy nie może przenieść `latest`; tylko kwalifikująca się stabilna wersja semantyczna może promować stabilny wskaźnik. Obrazy `next` zachowują kontrolę obrazu wydania i blokowanie bramki krytycznej.

**`latest` nie jest gwarancją walutową dla gita.** Połączone poprawki w `main` lub aktywnej gałęzi `release/v*` to** nie** w `:latest` do czasu opublikowania stabilnego obrazu SemVer i zadanie publikowania promuje `:latest` (to samo podsumowanie co SemVer). Jeśli `latest` wygląda na zamrożone, podczas gdy GitHub już pokazuje poprawkę, pociągnij `:next`, aby przetestować gałąź wydania lub poczekaj na znacznik SemVer.

| Chcesz                                                             | Używać                               |
| ------------------------------------------------------------------ | ------------------------------------ |
| GitOps / produkcja, która nie może dryfować                        | Przypnij `:X.Y.Z` (lub skrót obrazu) |
| Śledź opublikowane stajnie i akceptuj odtworzenie w każdym wydaniu | `:latest`                            |
| Przetestuj niewydane zatwierdzenia `release/v*`                    | `:next` (nie produkcja)              |
| Przetestuj `main`                                                  | `:main` (nie produkcja)              |

## Aktualizacje panelu w Dockerze

Kontener uruchomiony z opublikowanego obrazu nie może zastąpić samego siebie. Gdy NexusAI wykryje, że działa wewnątrz
kontenera (brak kopii roboczej `.git`, nie jest to instalacja npm), baner aktualizacji w głównym panelu pokazuje
polecenie do uruchomienia na hoście zamiast instrukcji npm/git, wraz z przyciskiem kopiowania:

```bash
docker compose pull nexusai && docker compose up -d --force-recreate nexusai
```

Nazwa usługi pochodzi ze zmiennej `AUTO_UPDATE_SERVICE` (domyślnie `nexusai`, czyli usługa zdefiniowana w
`docker-compose.selfhost.yml`). Polecenie `pull` aktualizuje tylko ruchomy tag (`latest`, `next`); w przypadku przypiętego
tagu `:X.Y.Z` najpierw zmień tag.

### Aktualizacje jednym kliknięciem z plikiem wyzwalającym na hoście

Aby funkcja **Aktualizuj teraz** działała bez montowania `/var/run/docker.sock` (co daje kontenerowi
uprawnienia roota na hoście — zobacz powyższe ostrzeżenie dotyczące profilu `cli`), ustaw `DOCKER_UPDATE_TRIGGER_FILE` dla
usługi NexusAI i uruchom proces monitorujący na hoście:

```yaml
services:
  nexusai:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

Ścieżka musi znajdować się wewnątrz `DATA_DIR` (wartości względne są rozwiązywane względem niego); każda inna lokalizacja jest
odrzucana. Funkcja **Aktualizuj teraz** zapisuje następnie `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` do tego
pliku, zwraca odpowiedź `202`, a panel cyklicznie odpytuje `/api/system/version`, dopóki nowa wersja nie zostanie uruchomiona,
po czym przeładowuje stronę. W tym trybie NexusAI nigdy nie uruchamia powłoki ani polecenia Dockera. Tak jak w przypadku każdej operacji
aktualizacji, żądanie jest akceptowane wyłącznie od klientów z interfejsu loopback lub sieci LAN.

Katalog danych zamontowany za pomocą bind mount zapewnia hostowi stabilną ścieżkę do monitorowania. Przykładowe jednostki `systemd`
(dostosuj `/srv/nexusai` do katalogu zawierającego plik Compose oraz katalog `data/`):

```ini
# /etc/systemd/system/nexusai-update.path
[Unit]
Description=Monitorowanie żądań aktualizacji NexusAI z panelu

[Path]
PathExists=/srv/nexusai/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/nexusai-update.service
[Unit]
Description=Pobranie i ponowne utworzenie kontenera NexusAI

[Service]
Type=oneshot
WorkingDirectory=/srv/nexusai
ExecStartPre=/usr/bin/rm -f /srv/nexusai/data/update/docker-update.request
ExecStart=/bin/sh -c 'docker compose pull nexusai || (sleep 15 && docker compose pull nexusai)'
ExecStart=/usr/bin/docker compose up -d --force-recreate nexusai
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now nexusai-update.path
```

Usługa usuwa żądanie przed pobraniem obrazu, aby nieudane uruchomienie nie powodowało pętli. Bez
`DOCKER_UPDATE_TRIGGER_FILE` panel zachowuje ręczny proces wykonywania polecenia.

## Dostępność: domyślnie SQLite to pojedyncza replika

Stock Docker / Kubernetes NexusAI jest** jeden proces węzłowy + jeden zapisujący SQLite** . Wysoka dostępność jest** nieobsługiwane** na tej topologii.

| Ograniczenie                                  | Konsekwencja                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pojedynczy pisarz                             | Do** nie** uruchom wiele replik w tym samym pliku SQLite. To psuje DB.                                                                                                                                                                                                                                        |
| Odtwórz / uruchom ponownie / HEALTHCHECK kill | **Pełna awaria** SSE w locie, sesje na desce rozdzielczej i stan w pamięci. Każdy podłączony klient odpada. Nowe żądania w oknie pustego punktu końcowego otrzymują odwrotne proxy**`502 Bad Gateway: Unknown error`** , not NexusAI JSON Klienci — nie potrafią odróżnić tego od awarii dostawcy (#11015). |
| Ta sama pętla zdarzeń co `/healthz`           | Zajęty katalog lub znacznik kompresji może opóźnić sondy; krótki limit czasu, a następnie uruchamia ponownie** tylko** replika.                                                                                                                                                                               |

**Matryca sondy** (zobacz także [zalecenia dotyczące sondy Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sonda            | Cel                                                           | Nie używać                                                           |
| ---------------- | ------------------------------------------------------------- | -------------------------------------------------------------------- |
| Żywotność        | TCP na `PORT` (domyślnie `20128`) lub miękkie HTTP `/healthz` | `/api/monitoring/health`                                             |
| Gotowość         | HTTP `GET /healthz`                                           | Małe limity czasu, które traktują zajętość pętli zdarzeń jako martwą |
| Głęboko / ludzie | `/api/monitoring/health`                                      | Zautomatyzowana żywotność Kubelet                                    |

**Ulepszenia:** spodziewać się spadku każdej sesji. Jeśli możesz, pozbądź się klientów; nie ma ciągłej aktualizacji domyślnego SQLite. Komponuj `restart: unless-stopped` plus Docker `HEALTHCHECK` zastąpi także jedyny proces, gdy kontener jest niezdrowy — tym samym promieniu wybuchu.

Gotowe manifesty i wykres Helm działają w `deploy/kubernetes/` i `deploy/helm/nexusai/` — zobacz [przewodnik wdrażania Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Fragment Kubernetesa dla a** pojedyncza replika** (Wymagane jest ponowne utworzenie; nie podnoś `replicas` w stosunku do jednego pliku SQLite ):

```yaml
spec:
  replicas: 1
  strategy:
    type: Recreate
  template:
    spec:
      terminationGracePeriodSeconds: 90
      containers:
        - name: nexusai
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sleep", "15"]
          readinessProbe:
            httpGet:
              path: /healthz
              port: 20128
            periodSeconds: 5
          livenessProbe:
            tcpSocket:
              port: 20128
            periodSeconds: 20
```

`preStop` Sleep pozwala Kube upuścić punkty końcowe usługi przed SIGTERM więc** nowy** ruch przestaje uderzać w proces umierania. W locie `/v1/responses` SSE jest zużywane do `SHUTDOWN_TIMEOUT_MS` (domyślnie 30 s) poprzez umowy najmu wstępu dla wagi ciężkiej (#11015). Nowe żądania, które nadal docierają do procesu, otrzymują `503` + `Retry-After: 5`. Opcja Odtwórz lukę pustego punktu końcowego do czasu, aż wymiana będzie gotowa, pozostaje poważną awarią — czyli topologią SQLite, a nie błędną konfiguracją sondy.

Zewnętrzny Postgres / multi-writer HA to** nie** udokumentowana ścieżka zapasów. Jeśli potrzebujesz HA, zachowaj pojedynczą replikę lub uruchom topologię, którą projekt przetestował i udokumentował osobno. Praca Postgres/MySQL mieszka w [#8075](https://github.com/kumarsumit68439-code/nexus-ai/issues/8075). Do tego czasu jest to jedyny obsługiwany sposób rozmnażania** duży** pojemność `/v1/responses` to N niezależnych procesów (następna sekcja), a nie `replicas > 1` na jednym woluminie.

## Skalowanie w poziomie: N niezależnych procesów

### Własność rotacyjna tokena Codex

Kopie jednego konta Codex nie mogą niezależnie zużywać jego jednorazowego tokena odświeżającego. W instancjach, które korzystają tylko z zsynchronizowanych poświadczeń, ustaw `NEXUSAI_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Pozostaw tę opcję nieskonfigurowaną dla pojedynczego właściciela rotacji. Każdy proces nadal potrzebuje własnego `DATA_DIR`; ta opcja nie udostępnia SQLite, nie zapewnia synchronizacji tokenów ani rozproszonej blokady.

Instancja pasywna ponownie odczytuje połączenie, gdy potrzebne jest odświeżenie i przyjmuje tylko inny, niewygasły token dostępu. W przeciwnym razie odświeżanie jest wyłączone bez wygaśnięcia lub dezaktywacji połączenia lub zliczenia awarii przerywacza odświeżania. Prawdziwe błędy uwierzytelniania nadrzędnego w dalszym ciągu korzystają z normalnego rozliczania błędów, wykładniczego czasu oczekiwania i normalnego błędu klienta; dezaktywacja konta pozostaje trwała. Zsynchronizuj obrócone tokeny właściciela przed wygaśnięciem tokenów dostępu (domyślny czas proaktywnego odświeżania wynosi pięć minut) lub ponownie zaimportuj plik uwierzytelniający Codex. Importy pasywne przechowują dostarczone tokeny bez sprawdzania ich poprawności w punkcie końcowym tokenu. Ręczne odświeżanie dashboard/API zwraca `409 refresh_disabled`; nowe loginy OAuth pozostają niezmienione. Zobacz [informacje o środowisku](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Proces jednego węzła to** jedna sterta V8** . Dwa nakładające się ~ 3 MiB / ~ 750k-token-agent kodujący `POST /v1/responses` (RTK + Caveman) przerywają tę stertę w ~ 12 Gi (`FATAL ERROR: Reached heap limit`) i mogą OOM a 16 Gi cgroup. Zobacz [#7849](https://github.com/kumarsumit68439-code/nexus-ai/issues/7849). Ten pomiar to a** budżet pamięci** ostrzeżenie, a nie produkt typu hard-max dwóch równoczesnych długich `/v1/responses`. Wstęp na czat o dużej wadze jest bramkowany przez automatycznie wyprowadzany budżet bajtów spożycia (`NEXUSAI_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) o rozmiarze odpowiadającym temu samemu pułapowi V8/cgroup — zastąpienie go w górę (lub ustawienie starszego limitu liczby żądań `NEXUSAI_CHAT_MAX_HEAVY_IN_FLIGHT` ) w procesie o już ustalonym rozmiarze ponownie wprowadza przerwanie. Małe czaty, `/healthz`, `/v1/models` i MCP są** nie** w tej czapce.

### Jeden proces: więcej niż dwa długie `/v1/responses`

A** zdrowy** proces (sterta poniżej `NEXUSAI_CHAT_ADMISSION_HEAP_SHED_RATIO`, domyślnie `0.75`)** móc** uruchom więcej niż dwa równoczesne długie `POST /v1/responses` gdy budżet bajtów obejmujący cały proces (`NEXUSAI_CHAT_MAX_INFLIGHT_BYTES` / #10110) wciąż jest wolny. Obiekty na poziomie `NEXUSAI_CHAT_LARGE_BODY_BYTES` lub wyższym (domyślnie 256 KiB) pobierają tę samą dzierżawę wagi ciężkiej, co żądania wymagające dużej struktury i używają tej samej ucieczki [#10437](https://github.com/kumarsumit68439-code/nexus-ai/pull/10437) `tryAcquireHealthyHeadroom` (`NEXUSAI_CHAT_ADMISSION_HEALTHY_HEADROOM`). Dziesiątki jednoczesnych długich klientów SSE (operatorzy często potrzebują 40–50) to a** budżet pamięci** pytanie — rozmiar sterty + primary/headroom sloty + `NEXUSAI_CHAT_MAX_INFLIGHT_BYTES` — nie jest to sztywny limit produktów „max 2”. Sterta pod ciśnieniem nadal się rozładowuje z możliwością ponownej próby `503`, więc #7849 nie powraca.

Do** pomnożyć stosy** (niezależne stare przestrzenie V8)** Dzisiaj** :

| Do                                                                                                                                                | Nie                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Uruchomić** N containers/pods** , każdy ze swoim** własny** `DATA_DIR` / objętość                                                                 | Ustaw `replicas > 1` na jeden plik SQLite                                                    |
| Rozmiar duży w locie + zdrowy zapas z budżetu sterty/bajtów w locie; 1–2 to konserwatywna wartość domyślna #7849, a nie twardy produkt maksymalny | Daj jednemu procesowi 8 × RAM i nieograniczony limit liczby                                  |
| Opcjonalnie: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` dla** wspólne liczniki przydziałów**                                            | Traktuj Redis jako współdzielone SQLite — tak nie jest                                       |
| Zduplikuj klucze tajne dostawcy w każdej instancji (lub zaakceptuj podzielone na partycje pulpity nawigacyjne)                                    | Spodziewaj się jednego pulpitu nawigacyjnego / jednego dziennika połączeń między instancjami |
| Przód z dowolnym modułem równoważenia obciążenia; wystarczy przykleić się do klucza API lub sesji                                                 | Wymagaj oprogramowania pośredniego uwzględniającego rozmiar specyficznego dla dostawcy       |

Powinowactwo sesji do konta może być również współużytkowane przez Redis: ustaw `NEXUSAI_SESSION_AFFINITY_STORE=redis` i `REDIS_URL` w każdym procesie, z tym samym `REDIS_KEY_PREFIX` i dodatnim ustawieniem `sessionAffinityTtlMs`. Piny rozwiązują zahaszowane tożsamości kont użytkowania dla kwalifikującego się połączenia lokalnego każdego procesu, więc konta OAuth z pasującymi metadanymi tożsamości nie muszą mieć pasującego połączenia IDs. Znane tożsamości kont mają pierwszeństwo przed sprzecznymi lokalnymi IDs w rozpoznawaniu pinów i strzeżonej eksmisji; rekordy bez tożsamości (lub osoby dzwoniące do eksmisji bez tożsamości) zachowują starszą funkcję ID Guard. Konta bez stabilnej tożsamości użytkowania nadal wymagają dopasowania IDs. Błędy Redis lub wywołania przekraczające 100 ms wracają do lokalnego SQLite. Każdy magazyn powinowactwa Redis ogranicza zaległe operacje do 8, omija Redis natychmiast po zapełnieniu i zwalnia sloty tylko wtedy, gdy podstawowa praca zostanie ustalona, a nie w ostatecznym terminie dzwoniącego. Podczas awarii Redis nie ma wspólnej prawdy: każda instancja powraca do swojego lokalnego powinowactwa, sesje mogą być ponownie przypinane raz na instancję, a instancje mogą się różnić. Lepkość ponownie zbiega się poprzez Redis gdy się regeneruje. Limit czasu ogranicza oczekiwanie, a nie wysłane EVAL, które może wylądować po powrocie. Zapisy routingu porównują dokładną wartość zaobserwowaną w decyzji o routingu, a nie nowy odczyt czasu mutacji; zaobserwowane chybienie lub obserwacja rezerwowa SQLite jest porównywana jako brak klucza Redis. Przestarzałe piny są zastępowane w jednym CAS, więc późne polecenie nie może zastąpić ani usunąć nowszego, innego pinu. Redis odczytuje niepodzielnie zwracaną wartość i pozostały serwer TTL; dodatnie PTTL (lub brak wygaśnięcia) określa żywotność, a nie znacznik czasu JSON autora lub zegar czytelnika. Lokalne migawki odwzorowują pozostałe TTL na lokalny termin ostateczny; istniejące klucze JSON pozostają czytelne, a ich nieprzetworzone bajty są zachowywane dla CAS. Redis jest jedynym źródłem prawdy, gdy odpowiada. Potwierdzone udostępnione wstawki, dotknięcia i usunięcia usuwają wpis lokalny, nigdy go nie instaluj ani nie odświeżaj. SQLite na ścieżce Redis przechowuje tylko własne decyzje awaryjne tej instancji dotyczące błędów Redis, przekroczeń limitu czasu lub nasycenia przyjęć, jak poprzednio ograniczone TTL. Brakujący lokalny kod PIN w przypadku późniejszej awarii kosztuje jedno nowe wybranie (jedno pominięcie pamięci podręcznej), a nie błędne lub eksmitowane konto. Odrzucone wpisy zwracają wspólnego zwycięzcę i pozostałe TTL atomowo: zwykła selekcja ponownie sprawdza zmapowany lokalny termin i wykorzystuje wciąż aktualnego kwalifikującego się zwycięzcę, dotykając użycia i logowania dla tego konta bez kolejnego udostępnionego zapisu. Jeśli jest niedostępny, wybór utrzymuje lokalnego kandydata, pozostawia współdzielony kod PIN bez zmian i emituje jeden komunikat debugowania. Odrzucony CAS nie zapisuje SQLite; Błędy Redis, przekroczenia limitu czasu lub nasycenie przyjęć powodują zamiast tego zastosowanie istniejącej operacji lokalnej. Jeśli odpowiedź wysłanej mutacji nadejdzie po przekroczeniu limitu czasu (zaakceptowana, odrzucona lub wystąpiła błąd), synchroniczne dokładne porównanie i usunięcie wartości serializowanej usuwa tylko wiersz rezerwowy limitu czasu o identycznym bajcie. Pomiędzy tym porównaniem a usunięciem nie ma okresu oczekiwania; nowszy zapis awarii zostaje zachowany. Strzeżona eksmisja usuwa lokalny kod PIN uszkodzonego konta nawet przy wyłączonym Redis i czyści go ponownie po potwierdzeniu wspólnego eksmisji. Oczekujące wcześniejsze udostępnione odpowiedzi nie mogą przywrócić eksmitowanego lokalnego kodu PIN, ponieważ wspólne sukcesy nigdy nie powodują zapisu SQLite. W przypadku późniejszej awarii możliwe jest ponowne zablokowanie konta; później zaakceptowany zapis współdzielony istnieje tylko w Redis. Redis tęskni, nie sprawdzaj lokalnego stanu awaryjnego. Po wyłączeniu sterownika nowo wybrane piny zachowują tradycyjny czteropolowy kształt SQLite JSON ; tylko routing Redis dodaje zaszyfrowaną tożsamość konta. Wstępnie pobrane szpilki są ponownie sprawdzane na granicy ważności. Redis non-lease choice ponownie odczytuje sklep, ale synchroniczne planowanie najmu może nadal wykorzystywać pin eksmitowany pomiędzy pobieraniem wstępnym a planowaniem (akceptowane okno best-effort). Zatwierdzenie dzierżawy nie może przełączyć kont po trwałym roszczeniu: w przypadku odrzuconego żądania zatrzymuje żądanego kandydata tylko dla tego żądania i pozostawia wspólnego zwycięzcę nietkniętego, więc zgoda między instancjami jest ograniczona na tej ścieżce. Reszta tabeli nadal ma zastosowanie: nie dotyczy to lepkości sesji combo, natywnych pinów skrętu Codex, semaforów kont, blokad, limitów wydatków, konfiguracji ani dzienników połączeń.

Sprzęt: współbieżne długie `/v1/responses` na instancję to a** budżet pamięci** pytanie (sterta + inflight-byte / #10110). `N` niezależne `DATA_DIR` s wciąż mnożą sterty: host RAM musi pokrywać `N × cgroup`, a nie „jeden 16 Gi pod z N = 8”. Nigdy `replicas > 1` na jednym pliku SQLite.

Utwórz szkic (dwa stosy, dwa tomy — a nie `deploy.replicas: 2`):

```yaml
services:
  nexusai-a:
    image: kumarsumit68439-code/nexusai:3.8.49
    environment:
      DATA_DIR: /app/data
      NEXUSAI_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [nexusai-a-data:/app/data]
    ports: ["20128:20128"]
  nexusai-b:
    image: kumarsumit68439-code/nexusai:3.8.49
    environment:
      DATA_DIR: /app/data
      NEXUSAI_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [nexusai-b-data:/app/data]
    ports: ["20138:20128"]
volumes:
  nexusai-a-data:
  nexusai-b-data:
```

Gęstość w procesie (kompresja izolatu HTTP ) wynosi [#11023](https://github.com/kumarsumit68439-code/nexus-ai/issues/11023). Jednym logicznym klastrem we współdzielonym trwałym stanie jest [#8075](https://github.com/kumarsumit68439-code/nexus-ai/issues/8075).

## błędy regionalne Gemini wewnątrz Docker

Google AI Studio / Gemini API może zwrócić HTTP 400 za pomocą FAILED_PRECONDITION i `User location is not supported for the API use.` Pomyślne żądanie na hoście nie dowodzi, że kontener korzysta z tej samej trasy wychodzącej. Kolejność DNS, łączność IPv4/IPv6, routing VPN i skonfigurowane serwery proxy mogą się różnić. Sprawdź [obsługiwane regiony Google](https://ai.google.dev/gemini-api/docs/available-regions), a także rzeczywistą trasę połączenia; sam ten błąd nie identyfikuje złego klucza API.

### Preferuj serwer proxy specyficzny dla połączenia

Użyj [konfiguracji proxy dla połączenia](../ops/PROXY_GUIDE.md#4-level-proxy-system) NexusAI dla połączenia Gemini, którego dotyczy problem, a następnie powtórz** Połączenie testowe** i mała prośba z tym samym modelem. Dzięki temu zmiana routingu będzie ograniczona do tego połączenia. Sprawdź, czy serwer proxy jest osiągalny z kontenera i czy połączenie rzeczywiście go wybiera. Zmiana trasy nie gwarantuje kwalifikowalności regionalnej w górnym biegu rzeki.

### Porównaj sieć hostów i kontenerów

Zachowaj identyczność klucza, modelu i żądania podczas porównywania uwierzytelnionych wyników; nigdy nie wklejaj danych uwierzytelniających, haseł proxy ani pełnych nagłówków autoryzacyjnych do problemu. Najpierw sprawdź, które rodziny adresów oferuje moduł rozpoznawania OS, używając tego samego polecenia na hoście i wewnątrz kontenera:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec nexusai node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Zamień `nexusai` na uruchomioną usługę (na przykład `nexusai-web`). Te polecenia drukują rodziny adresów bez poświadczeń i adresów IP. Zwrócony `6` pokazuje tylko wynik IPv6 DNS : tak** nie** udowodnij użyteczną trasę IPv6 lub dostęp do API. Tam, gdzie jest zainstalowane `curl`, porównaj `curl -4 -I https://generativelanguage.googleapis.com` z `curl -6 -I https://generativelanguage.googleapis.com` w obu środowiskach. Odpowiedź HTTP potwierdza łączność dla tej sondy, nawet jeśli jest to nieuwierzytelniony błąd; tylko żądanie uwierzytelnionego modelu sprawdza kwalifikowalność Gemini.

### Alternatywa na poziomie hosta: działająca polityka IPv6 i programu rozpoznawania nazw

Reporter [#12762](https://github.com/kumarsumit68439-code/nexus-ai/issues/12762) przywrócił dostęp w swoim środowisku, włączając kontener IPv6 i zmieniając wybór adresu glibc. Traktuj to jako alternatywę specyficzną dla środowiska. Potwierdź działające reguły hosta IPv6, kontenera egress/routing i zapory ogniowej przed dostosowaniem preferencji mechanizmu rozpoznawania nazw. Prywatny adres ULA sam w sobie nie ustanawia publicznej łączności IPv6.

W przypadku usług już podłączonych do domyślnej sieci Compose ten fragment włącza IPv6 w tej sieci; zachowaj resztę usług, portów, wolumenów i konfiguracji:

```yaml
networks:
  default:
    enable_ipv6: true
```

W przypadku sieci nazwanej włącz ją w sieci, do której faktycznie łączy się usługa. Docker może przydzielić podsieć ULA ; wybierz wyraźną, nienakładającą się podsieć tylko wtedy, gdy wymaga tego Twoja sieć. Zobacz [opcje](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6) [sieci Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) i Utwórz sieć .

Na** obraz oparty na glibc** , `/etc/gai.conf` może zmienić wybór adresu. Bieżące repozytorium Dockerfile korzysta z Debiana; niestandardowe obrazy oparte na muslu nie korzystają z tego mechanizmu. Zgłoszona korekta zmienia etykietę ULA z `label fc00::/7 6` na `label fc00::/7 1`. Zacznij od pełnej tabeli zasad obrazu i zachowaj pozostałe wpisy: dodanie wpisu `label` lub `precedence` zastępuje domyślną tabelę, więc plik zawierający tylko zmienioną linię jest niewystarczający. [Dokumentacja konfiguracyjna glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) dokumentuje tę semantykę. Zamontuj przeglądany plik w trybie tylko do odczytu w `/etc/gai.conf` i utwórz ponownie usługę, aby go zastosować.

Zmienia to wybór adresu OS dla** cały ruch wychodzący w tym kontenerze** . Nie zmusza to każdej aplikacji do wyboru IPv6: kolejność DNS węzła i wybór połączenia również mają znaczenie. W szczególności `--dns-result-order=ipv4first` preferuje IPv4 i nie jest lekarstwem na awarię IPv4-only. Zobacz [Porządkowanie węzła DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Po każdej zmianie poziomu hosta przetestuj ponownie Gemini i innych dostawców. Aby przywrócić, usuń niestandardowy uchwyt `gai.conf`, przywróć poprzednią konfigurację sieci i utwórz ponownie service/network którego dotyczy problem, w oknie konserwacji. Odtworzenie sieci może przerwać działanie innych podłączonych do niej kontenerów; nie usuwaj trwałego woluminu danych.

## Ważne uwagi

- **Tryb WAL SQLite:** Polecenie `docker stop` powinno mieć możliwość pełnego zakończenia działania, aby NexusAI mógł zapisać najnowsze zmiany kontrolne z powrotem do `storage.sqlite`. Dołączone pliki Compose mają już ustawiony 40-sekundowy okres łagodnego zatrzymywania. Jeśli uruchamiasz obraz bezpośrednio, zachowaj opcję `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** Ustaw na `true`, jeśli rutynowe kopie zapasowe i kopie przed zapisem są zarządzane zewnętrznie. Migracje istniejącej bazy danych nadal wymagają własnej trwałej migawki bezpieczeństwa oraz zabezpieczenia przed masową migracją.
- **Trwałość danych:** Zawsze montuj wolumin w `/app/data`, aby zachować bazę danych, klucze i konfiguracje po ponownym uruchomieniu kontenera.
- **Konfiguracja portu:** Nadpisz zmienną środowiskową `PORT`, aby zmienić domyślny port `20128`.

## Zobacz także

- [Przewodnik wdrażania na maszynie wirtualnej](../ops/VM_DEPLOYMENT_GUIDE.md) — konfiguracja maszyny wirtualnej + nginx + Cloudflare
- [Przewodnik wdrażania na Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — wdrażanie na Fly.io
- [Konfiguracja środowiska](../reference/ENVIRONMENT.md) — kompletna dokumentacja pliku `.env`
