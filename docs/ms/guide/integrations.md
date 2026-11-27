# Integrasi

SenangStart boleh menjana CSS semasa proses bina atau terus dalam pelayar. Gunakan satu kaedah untuk memuatkan CSS agar gaya tidak dijana dua kali.

| Projek | Kaedah | Titik masuk |
|--------|--------|-------------|
| Vite (termasuk Laravel) | Pemalam Vite | `@bookklik/senangstart-css/vite` |
| PostCSS | Pemalam PostCSS | `@bookklik/senangstart-css/postcss` |
| Skrip bina tersuai | API Node (ESM) | `@bookklik/senangstart-css/node` |
| Projek tanpa bundler | [CLI](/ms/guide/cli) | `npx senangstart build` / `dev` |
| Projek tanpa proses bina | [CDN](/ms/guide/cdn) | `dist/senangstart-css.min.js` |

## Vite

Pasang `@bookklik/senangstart-css` sebagai kebergantungan pembangunan. Tambah pemalam ini pada konfigurasi Vite (Vite 5 atau lebih baharu):

```js
import senangstart from '@bookklik/senangstart-css/vite';

export default { plugins: [senangstart()] };
```

Dalam fail masuk JavaScript, import `virtual:senangstart.css`, **atau** masukkan `@senangstart;` dalam fail CSS yang diproses oleh Vite. Dalam mod pembangunan, perubahan pada kandungan yang dipantau mengemas kini CSS. Semasa `vite build`, token tidak sah menggagalkan bina kecuali `ignoreInvalid: true` ditetapkan pada pemalam. Untuk Laravel, letakkan pemalam SenangStart sebelum `laravel()` dan sertakan fail `*.blade.php` dalam `content`.

Dengan pemalam Vite asli, `vite build --watch` turut mengesan templat yang baru dicipta atau dipadam. Fail sedia ada dipantau terus; nama fail yang sepadan disemak kira-kira sekali sesaat, atau kurang kerap untuk projek besar. Gunakan direktori output khusus supaya helaian gaya yang dijana tidak mencetuskan bina semula.

## PostCSS

```js
import senangstart from '@bookklik/senangstart-css/postcss';

export default { plugins: [senangstart()] };
```

PostCSS 8.4 atau lebih baharu diperlukan. Gunakan `@senangstart;` dalam fail CSS; fail tanpa arahan itu tidak diubah. Letakkan pemalam ini sebelum `postcss-import` jika anda menggunakan `@import "senangstart";`. Jika PostCSS berjalan dalam Vite, gunakan `@senangstart;` supaya Vite tidak cuba mencari fail bernama `senangstart`. Secara lalai, token tidak sah menghasilkan ralat; gunakan `ignoreInvalid: true` untuk menjadikannya amaran.

## API Node

```js
import { build } from '@bookklik/senangstart-css/node';

const result = await build({ content: ['./src/**/*.html'], output: false });
console.log(result.css);
```

`output: false` mengembalikan CSS tanpa menulis fail. Semak `result.ok`, `result.errors` dan `result.warnings` untuk diagnostik. Jika tiada fail yang sepadan dan tiada token `safelist`, `build()` melemparkan `BuildError` dengan kod `NO_SOURCES`.

Lihat [panduan integrasi lengkap (bahasa Inggeris)](/guide/integrations) untuk semua pilihan pemalam, contoh Laravel dan API `watch()`.
