# Bina CLI

Guna CLI untuk bina sedia produksi dengan output teroptimum.

## Pemasangan

```bash
# Pasang secara global
npm install -g @bookklik/senangstart-css

# Atau guna npx (tanpa pasang)
npx @bookklik/senangstart-css init
```

## Arahan

### `senangstart init`

Cipta fail konfigurasi:

```bash
senangstart init
```

Guna `-f` / `--force` untuk menggantikan konfigurasi sedia ada. Arahan ini mencipta `senangstart.config.mjs` dalam root projek anda, atau `senangstart.config.js` apabila `package.json` projek menetapkan `"type": "module"`. Guna `--js` untuk memilih nama fail `.js` secara eksplisit.

### `senangstart build`

Kompil CSS dari fail sumber anda:

```bash
senangstart build
```

**Pilihan:**

| Pilihan | Penerangan |
|---------|------------|
| `--minify` | Minify output CSS |
| `-c, --config <path>` | Laluan ke fail config |
| `-o, --output <path>` | Override laluan fail CSS output |
| `--cwd <dir>` | Tetapkan direktori akar projek |
| `--content <glob...>` | Gantikan corak kandungan dalam konfigurasi |
| `--safelist <token...>` | Tambah token yang perlu sentiasa dijana |
| `--no-preflight` | Kecualikan gaya asas Preflight |
| `--ignore-invalid` | Amaran sahaja (jangan gagalkan build) untuk token tidak sah |

```bash
# Build produksi dengan minification
senangstart build --minify

# Guna config tersuai
senangstart build --config ./custom.config.js

# Laluan output tersuai
senangstart build -o ./dist/styles.css
```

### Pengendalian Token Tidak Sah

Secara lalai, build akan **gagal dengan exit code 1** apabila token tidak sah ditemui (contohnya utiliti yang tidak diketahui atau nilai yang tidak sah). Setiap token tidak disenaraikan bersama jenis atributnya:

```text
pages/bad.html:3 totally_bogus (layout) → No rule generated
```

Bina boleh menulis CSS untuk token yang sah tetapi masih tamat dengan kod 1. Dengan `--json`, diagnostik terkandung dalam JSON pada stdout.

Untuk terus membina walaupun terdapat ralat (berguna semasa migrasi), sama ada guna flag:

```bash
senangstart build --ignore-invalid
```

atau tetapkan dalam config:

```js
// senangstart.config.js
export default {
  build: {
    ignoreInvalid: true
  }
}
```

Dalam mod watch (`senangstart dev`), proses kekal berjalan dan merekod token tidak sah tanpa keluar.

### `senangstart dev`

Mod watch untuk pembangunan:

```bash
senangstart dev
```

Ini memantau fail sumber anda dan membina semula secara automatik apabila ada perubahan.

Pemantau memuat semula perubahan pada konfigurasi ESM dan CommonJS serta mengesan fail konfigurasi baharu dengan nama lalai. Jika tiada fail sepadan dan tiada token `safelist`, pemantau melaporkan `NO_SOURCES`, mengekalkan helaian gaya terakhir jika ada, dan membina semula apabila fail yang sepadan muncul.

`dev` menyokong `--cwd`, `-c/--config`, `-o/--output`, `--content`, `--no-preflight` dan `--ignore-invalid`. Bendera global `-q/--quiet`, `--verbose` dan `--no-color` mengawal log; `--json` hanya untuk `build`.

### `senangstart convert`

Semak dahulu tanpa menulis: `npx senangstart convert "src/**/*.html" "!src/legacy/**" --check`. Kod keluar 1 bermaksud ada fail yang akan berubah atau ralat input; 0 bermaksud tiada perubahan diperlukan. Kelas yang tidak dikenali sahaja tidak menggagalkan semakan.

Tukar kelas Tailwind tanpa mengklon repositori:

```bash
npx senangstart convert input.html -o output.html
npx senangstart convert 'src/**/*.html' --write
```

Tanpa pilihan output, satu fail input dihantar sebagai HTML ke stdout. Gunakan `--write` untuk mengubah beberapa fail secara terus dan `--exact` untuk mengekalkan skala Tailwind. Lihat [panduan migrasi (bahasa Inggeris)](/guide/migration#automated-conversion) untuk pilihan lain.

## Fail Output

CLI menghasilkan stylesheet secara lalai. Fail konteks AI dan TypeScript perlu diaktifkan secara eksplisit:

| Fail | Penerangan | Aktif secara lalai |
|------|------------|--------------------|
| `public/senangstart.css` | Stylesheet terkompil | Ya |
| `.cursorrules` | Konteks AI untuk LLM (`output.aiContext`) | Tidak |
| `types/senang.d.ts` | Definisi TypeScript (`output.typescript`) | Tidak |

Tetapkan `output.aiContext` atau `output.typescript` kepada laluan fail untuk mengaktifkannya. Fail janaan mempunyai penanda; fail sedia ada tanpa penanda tersebut tidak akan ditulis ganti.

## Persediaan Projek

### 1. Mulakan

```bash
cd projek-anda
npm init -y
npm i @bookklik/senangstart-css
npx senangstart init
```

### 2. Tambah HTML

```html no-preview
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="./public/senangstart.css">
</head>
<body>
  <div
    layout="flex col center"
    space="p:big"
    visual="bg:primary text:white rounded:big"
  >
    Hello SenangStart!
  </div>
</body>
</html>
```

### 3. Bina

```bash
npx senangstart build
```

### 4. Pembangunan

```bash
npx senangstart dev
```

## Skrip Package.json

Tambah skrip ini ke `package.json` anda:

```json
{
  "scripts": {
    "build:css": "senangstart build --minify",
    "dev:css": "senangstart dev"
  }
}
```

## Integrasi dengan Framework

### Vite / React / Vue

Utamakan [pemalam Vite](/ms/guide/integrations#vite). Jika anda mahu pemantau CLI yang berasingan, pasang `concurrently` sebagai kebergantungan pembangunan dan tambah skrip berikut:

```json
{
  "scripts": {
    "dev": "concurrently \"vite\" \"senangstart dev\"",
    "build": "senangstart build --minify && vite build"
  }
}
```

### Next.js

Import CSS yang dijana dalam `_app.js`:

```jsx
import '../public/senangstart.css'

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />
}

export default MyApp
```

## Integrasi CI/CD

Tambah ke pipeline bina anda:

```yaml
# Contoh GitHub Actions
- name: Build CSS
  run: npx senangstart build --minify
```

## Perbandingan CDN vs CLI

| Ciri | CDN JIT | CLI Build |
|------|---------|-----------|
| Persediaan | Tanpa config | Memerlukan npm |
| Langkah Bina | Tiada | Diperlukan |
| Prestasi | Overhead runtime | Pra-kompil |
| Saiz Fail | Runtime JavaScript minified | Hanya CSS yang digunakan |
| Kes Penggunaan | Prototaip | Produksi |
| Kandungan Dinamik | ✅ Automatik | Perlu rebuild |
