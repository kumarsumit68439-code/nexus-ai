# 📖 Setup Guide — NexusAI (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Referensi penyiapan lengkap untuk NexusAI. Untuk versi ringkas, lihat [Mulai Cepat di README](../README.md#-quick-start).

## Daftar Isi

- [Metode Instalasi](#install-methods)
- [Konfigurasi Alat CLI](#cli-tool-configuration)
- [Penyiapan Protokol (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Konfigurasi Batas Waktu](#timeout-configuration)
- [Mode Port Terpisah](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [Menghapus Instalasi](#uninstalling)

---

<a id="install-methods"></a>

## Metode Instalasi

### npm (disarankan)

```bash
npm install -g nexusai
nexusai
```

Dasbor terbuka di `http://localhost:20128` dan basis API URL adalah `http://localhost:20128/v1`.

> **pengguna npm:** Jika npm memperingatkan bahwa skrip instalasi diblokir (misalnya, `nexusai`, `better-sqlite3`), lihat [Memecahkan masalah — npm install-scripts Blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g nexusai@latest --allow-build=better-sqlite3 --allow-build=@swc/core
nexusai
```

> **pengguna pnpm:** flag `--allow-build` diperlukan untuk mengaktifkan skrip build asli untuk `better-sqlite3` dan `@swc/core`. Perintah `pnpm approve-builds -g` tidak didukung untuk instalasi global pada pnpm v11.

### Lengkungan Linux (AUR)

```bash
yay -S nexusai-bin
systemctl --user enable --now nexusai.service
```

[Paket AUR](https://aur.archlinux.org/packages/nexusai-bin) menginstal NexusAI dan menyediakan layanan pengguna systemd.

### Dari Sumber

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **catatan Windows :** Secara default, NexusAI menggunakan `%APPDATA%\nexusai` ketika direktori `%USERPROFILE%\.nexusai` lama tidak ada. Atur `DATA_DIR` untuk memilih lokasi direktori data yang berbeda.

> **Catatan:** `npm install` secara otomatis menghasilkan `.env` dari `.env.example` saat pertama kali dijalankan. Penginstalan berikutnya tidak akan menimpa `.env` yang sudah ada, sehingga penyesuaian tetap dipertahankan. Untuk melakukan seed ulang, hapus `.env` sebelum menjalankannya kembali.

### Docker

Lihat [Panduan Docker](./DOCKER_GUIDE.md) untuk pengaturan Docker lengkap termasuk profil Tulis dan Caddy HTTPS.

### Aplikasi Desktop (Electron)

NexusAI mengirimkan pembungkus desktop yang dibangun di atas Electron 41 + electron-builder 26.10. Skrip yang tersedia (root ruang kerja):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Rilis penginstal desktop dilampirkan pada Rilis GitHub. Untuk penyelaman mendalam Electron selengkapnya (penandatanganan, jembatan IPC, distro), lihat [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Server tanpa kepala (CI/automation)

Untuk penyiapan tanpa pengawasan (Docker, Kubernetes, CI), gunakan:

```bash
nexusai setup --non-interactive
nexusai providers test-batch
```

Dikombinasikan dengan env vars (`INITIAL_PASSWORD`, `NEXUSAI_WS_BRIDGE_SECRET`, dll.), ini memungkinkan Anda menjalankan instance NexusAI yang sepenuhnya dapat skrip.

### CLI Pilihan

| Memerintah              | Keterangan                                                           |
| ----------------------- | -------------------------------------------------------------------- |
| `nexusai`             | Mulai server (`PORT=20128`, API dan dashboard pada port yang sama)   |
| `nexusai setup`       | Orientasi CLI yang dipandu untuk kata sandi dan penyedia pertama     |
| `nexusai doctor`      | Jalankan pemeriksaan kesehatan lokal tanpa memulai server            |
| `nexusai providers`   | Temukan, daftar, validasi, dan uji penyedia dari CLI                 |
| `nexusai config`      | konfigurasi alat CLI daftar —, dapatkan, setel, validasi konfigurasi |
| `nexusai status`      | Dasbor status offline versi —, DB, alat, konfigurasi                 |
| `nexusai logs`        | Streaming log penggunaan dari API (mendukung `--follow`)             |
| `nexusai update`      | Periksa atau terapkan pembaruan NexusAI                            |
| `nexusai provider`    | Kelola koneksi penyedia — tambahkan, daftar, hapus, uji, default     |
| `nexusai --port 3000` | Setel port canonical/API ke 3000                                     |
| `nexusai --mcp`       | Mulai server MCP (stdio transport)                                   |
| `nexusai --no-open`   | Jangan membuka browser secara otomatis                               |
| `nexusai --help`      | Tunjukkan bantuan                                                    |

Penyiapan tanpa kepala dapat dibuat skripnya dengan flag atau variabel lingkungan:

```bash
nexusai setup --non-interactive --password "$NEXUSAI_PASSWORD"
nexusai setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
nexusai setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Jalankan diagnostik lokal tanpa membuka dasbor:

```bash
nexusai doctor
nexusai doctor --json
nexusai doctor --no-liveness
```

Kelola penyedia dari SSH atau skrip tanpa membuka dasbor:

```bash
nexusai providers available
nexusai providers available --search openai
nexusai providers available --category api-key
nexusai providers list
nexusai providers test <id-or-name>
nexusai providers test-all
nexusai providers validate
```

---

## Konfigurasi Alat CLI

### 1) Hubungkan Penyedia dan Buat Kunci API

1. Buka Dasbor → `Providers` dan hubungkan setidaknya satu penyedia (OAuth atau kunci API).
2. Buka Dasbor → `Endpoints` dan buat kunci API.
3. (Opsional) Buka Dasbor → `Combos` dan atur rantai fallback Anda.

### 2) Arahkan Alat Pemrograman Anda

```txt
URL Dasar: http://localhost:20128/v1
Kunci API: [salin dari halaman Endpoint]
Model:     if/qwen3.8-max-preview (atau prefiks penyedia/model apa pun)
```

Jika editor Anda tidak dapat mengirim `Authorization: Bearer ...`, gunakan URL dasar kompatibilitas yang berisi token sebagai gantinya:

```txt
URL Dasar: http://localhost:20128/api/v1/vscode/YOUR_KEY/
URL Model: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
URL Chat: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
URL Tag Ollama: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Berfungsi dengan Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode, dan SDK yang kompatibel dengan OpenAI.

#### Konfigurasi otomatis dengan `setup-*`

Alih-alih menempelkan URL dasar dan kunci secara manual, biarkan NexusAI menulis konfigurasi masing-masing alat dari katalog model aktif. Satu perintah untuk setiap alat:

```bash
nexusai setup-codex        # profil ~/.codex/<name>.config.toml
nexusai setup-claude       # ~/.claude/profiles/<name>/settings.json
nexusai setup-opencode     # ~/.config/opencode/opencode.json (kompatibel dengan OpenAI)
nexusai setup-cline        # pengaturan Cline CLI + ekstensi VS Code
nexusai setup-kilo         # Kilo Code
nexusai setup-continue     # ~/.continue/config.yaml (Continue / cn)
nexusai setup-cursor       # menampilkan langkah-langkah dalam aplikasi Cursor
nexusai setup-roo          # impor Roo Code + penunjuk autoImport
nexusai setup-crush        # ~/.config/crush/crush.json
nexusai setup-zed          # ~/.config/zed/settings.json (openai_compatible)
nexusai setup-goose        # ~/.config/goose/config.yaml
nexusai setup-aider        # ~/.aider.conf.yml
nexusai setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Setiap perintah menerima `--remote <url> --api-key <key>` untuk mengonfigurasi alat lokal agar menggunakan NexusAI **jarak jauh**, serta `--dry-run` untuk melakukan pratinjau. Untuk menjalankan CLI dengan env yang tepat disuntikkan tanpa menulis konfigurasi apa pun, gunakan peluncur generik `nexusai run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); peluncur per alat versi lama `nexusai launch` (Claude Code) dan `nexusai launch-codex` (Codex) tetap tersedia.

Untuk tabel lengkap (apa yang ditulis setiap perintah, semua flag, lokal vs. jarak jauh, konvensi URL dasar `/v1`), lihat **[Integrasi CLI](./CLI-INTEGRATIONS.md)**.

Untuk konfigurasi terperinci per alat (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot, dan lainnya), lihat **[Panduan Alat CLI](../reference/CLI-TOOLS.md)** khusus.

---

## Pengaturan Protokol (MCP + A2A)

### Pengaturan MCP (Protokol Konteks Model)

Mulai transportasi MCP dalam mode stdio:

```bash
nexusai --mcp
```

Alur validasi yang disarankan:

```bash
# 1. Start MCP server
nexusai --mcp

# 2. From your MCP client, call:
nexusai_get_health        # Should return system health
nexusai_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Konfigurasi Klien MCP

**Kode Claude :**

Claude Kode terhubung melalui HTTP, yang mana `nexusai --mcp` (stdio) tidak dimulai. Transportasi HTTP dinonaktifkan secara default: aktifkan terlebih dahulu di server yang sedang berjalan. Saat login dasbor diaktifkan, permintaan tanpa kredensial akan mendapat `401`, jadi teruskan kunci API yang berisi `mcp:connect` (atau `manage`); kunci tanpa `manage`/`admin` juga memerlukan cakupan masing-masing alat (lihat [cakupan alat MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
nexusai mcp enable --transport streamable-http
claude mcp add --transport http nexusai http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Tambahkan ke pengaturan MCP Anda (stdio, dengan kunci sehingga pemanggil memiliki kepala sekolah):

```json
{
  "mcpServers": {
    "nexusai": {
      "command": "nexusai",
      "args": ["--mcp"],
      "env": {
        "NEXUSAI_API_KEY": "your-key",
        "NEXUSAI_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Atau, jika `mcpTransport` adalah `streamable-http` (setel pada `/dashboard/mcp` atau dengan `nexusai mcp enable --transport streamable-http`), arahkan entri server MCP jarak jauh klien ke `http://localhost:20128/api/mcp/stream`.

Kuncinya berpindah sebagai `Authorization: Bearer <api-key>` (lihat [MCP Server → Akses jarak jauh](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) untuk host jarak jauh; kunci jarak jauh memerlukan `mcp:connect` ditambah cakupan read/write -nya).

**Dokumentasi MCP lengkap:** [MCP Server README](../../open-sse/mcp-server/README.md) — 110 alat, konfigurasi IDE, klien Python/TS/Go. Referensi operator untuk alat kompresi CCR/dedup (penanda, prasyarat, cakupan per alat, penomoran halaman pengambilan, diagnostik): [Mesin Kompresi → Prasyarat / panduan operator](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A Setup (Protokol Agen-ke-Agen)

Verifikasi Kartu Agen:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Kirim tugas:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Dokumentasi A2A lengkap:** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, keterampilan, streaming, siklus hidup tugas.

---

## Konfigurasi Timeout

### Timeout Dasar

Untuk sebagian besar deployment, Anda hanya memerlukan dua variabel berikut:

| Variabel                 | Default                       | Tujuan                                                                                                                                                        |
| ------------------------ | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                      | Baseline bersama untuk timeout dimulainya respons upstream, timeout Undici tersembunyi, permintaan fingerprint TLS, serta timeout permintaan/proxy bridge API |
| `STREAM_IDLE_TIMEOUT_MS` | mewarisi `REQUEST_TIMEOUT_MS` | Jeda maksimum antar-chunk streaming sebelum NexusAI membatalkan stream SSE                                                                                  |

Kompatibilitas mundur tetap dipertahankan: `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS`, dan variabel timeout per-lapisan lainnya yang sudah ada tetap berfungsi dan menggantikan baseline bersama.

### Catatan Khusus Penyedia

Untuk upstream yang kompatibel dengan Claude Code (`anthropic-compatible-cc-*`), NexusAI memperoleh header `X-Stainless-Timeout` keluar dari timeout fetch yang telah ditetapkan sehingga timeout baca di sisi penyedia tetap selaras dengan konfigurasi env Anda.

Untuk reverse proxy pihak ketiga yang kompatibel dengan Claude Code, NexusAI mempertahankan set default `anthropic-beta` secara konservatif dan, ketika `Client Cache Control` tetap diatur ke `Auto`, hanya meneruskan penanda `cache_control` yang disediakan klien. Aktifkan toggle "Enable redact-thinking beta" per-koneksi hanya ketika upstream secara khusus memerlukan stream pemikiran Claude yang telah disunting.

### Penggantian Timeout Lanjutan

| Variabel                                 | Default                                     | Tujuan                                                                            |
| ---------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | mewarisi `REQUEST_TIMEOUT_MS`               | Timeout dimulainya respons upstream yang digunakan hingga header respons diterima |
| `FETCH_HEADERS_TIMEOUT_MS`               | mewarisi `FETCH_TIMEOUT_MS`                 | Batas waktu Undici untuk menerima header respons upstream                         |
| `FETCH_BODY_TIMEOUT_MS`                  | mewarisi `FETCH_TIMEOUT_MS`                 | Batas waktu Undici antar-chunk body upstream (`0` menonaktifkannya)               |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Timeout koneksi TCP Undici                                                        |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Timeout soket keep-alive Undici saat tidak aktif                                  |
| `TLS_CLIENT_TIMEOUT_MS`                  | mewarisi `FETCH_TIMEOUT_MS`                 | Timeout untuk permintaan fingerprint TLS yang dibuat melalui `wreq-js`            |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | mewarisi `REQUEST_TIMEOUT_MS` atau `600000` | Timeout untuk penerusan proxy `/v1` dari port API ke port dasbor                  |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Timeout permintaan masuk pada server bridge API                                   |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Timeout header masuk pada server bridge API                                       |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Timeout keep-alive pada server bridge API                                         |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Timeout ketidakaktifan soket pada server bridge API (`0` menonaktifkannya)        |

> **Catatan:** Untuk permintaan streaming, `FETCH_TIMEOUT_MS` hanya mencakup penyiapan koneksi / waktu menunggu respons upstream pertama. Setelah stream aktif, NexusAI hanya akan membatalkannya jika benar-benar terjadi kemacetan (`STREAM_IDLE_TIMEOUT_MS`) atau ketidakaktifan body Undici (`FETCH_BODY_TIMEOUT_MS`).

### Kompatibilitas Reverse Proxy

Jika Anda menjalankan NexusAI di belakang Nginx, Caddy, Cloudflare, atau reverse proxy lainnya, pastikan timeout proxy juga lebih tinggi daripada timeout stream/fetch NexusAI Anda.

---

## Mode Port Terpisah

Jalankan API dan Dasbor pada port terpisah untuk skenario lanjutan (proksi terbalik, jaringan kontainer):

```bash
PORT=20128 DASHBOARD_PORT=20129 nexusai
# API:    http://localhost:20128/v1
# Dasbor: http://localhost:20129
```

---

## Templat Batal Linux (xbps-src).

Untuk pengguna Void Linux, Anda dapat membuat paket asli menggunakan `xbps-src`. Simpan blok ini sebagai `srcpkgs/nexusai/template`:

```bash
# Template file for 'nexusai'
pkgname=nexusai
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/kumarsumit68439-code/nexus-ai"
distfiles="https://github.com/kumarsumit68439-code/nexus-ai/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/nexusai.tar.gz "https://github.com/kumarsumit68439-code/nexus-ai/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/nexusai.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_nexusai"
nexusai_homedir="/var/lib/nexusai"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
	local _gyp_arch
	case "$XBPS_TARGET_MACHINE" in
		aarch64*) _gyp_arch=arm64 ;;
		armv7*|armv6*) _gyp_arch=arm ;;
		i686*) _gyp_arch=ia32 ;;
		*) _gyp_arch=x64 ;;
	esac

	NODE_ENV=development npm ci --ignore-scripts
	npm run build
	cp -r .next/static .next/standalone/.next/static
	[ -d public ] && cp -r public .next/standalone/public || true

	local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
	(cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

	local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
	mkdir -p "$_bs3_release"
	cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

	rm -rf .next/standalone/node_modules/@img

	for _mod in pino-abstract-transport split2 process-warning; do
		cp -r "node_modules/$_mod" .next/standalone/node_modules/
	done
}

do_check() {
	npm run test:unit
}

do_install() {
	vmkdir usr/lib/nexusai/.next
	vcopy .next/standalone/. usr/lib/nexusai/.next/standalone

	for _d in \
		.next/standalone/.next/server/app/dashboard \
		.next/standalone/.next/server/app/dashboard/settings \
		.next/standalone/.next/server/app/dashboard/providers; do
		touch "${DESTDIR}/usr/lib/nexusai/${_d}/.keep"
	done

	cat > "${WRKDIR}/nexusai" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/nexusai}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/nexusai/.next/standalone/server.js "$@"
EOF
	vbin "${WRKDIR}/nexusai"
}

post_install() {
	vlicense LICENSE
}
```

---

## Menghapus Instalasi

| Perintah                 | Tindakan                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `npm run uninstall`      | Menghapus aplikasi sistem tetapi **mempertahankan basis data dan konfigurasi Anda** di `~/.nexusai`. |
| `npm run uninstall:full` | Menghapus aplikasi DAN secara permanen **menghapus semua konfigurasi, kunci, dan basis data**.         |

> Untuk petunjuk terperinci tentang penghapusan instalasi pada semua metode, lihat [UNINSTALL.md](./UNINSTALL.md).
