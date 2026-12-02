---
layout: page
title: Playground
description: Tulis SenangStart CSS dalam pelayar, muatkan bahagian siap guna, dan tukar Tailwind CSS kepada SenangStart.
---

<div class="playground-page">

# Playground

Sunting kod di sebelah kiri dan pratonton dikemas kini semasa anda menaip. Pilih mana-mana daripada 86 bahagian dalam [pustaka bahagian SenangStart](https://senangstart.com/sections/all) untuk bermula.

- **Versi** menukar bahagian antara kod SenangStart dan kod Tailwind.
- **Tukar ke SenangStart** menulis semula atribut `class` Tailwind dalam editor kepada `layout`, `space` dan `visual`. Muatkan versi Tailwind sesuatu bahagian, atau tampal kod anda sendiri di bawah **Mula dari kosong**, kemudian tukar dan bandingkan. **Mod tepat** mengekalkan skala nombor Tailwind (`p-4` → `p:tw-4`) dan bukan kata SenangStart (`p-4` → `p:medium`).
- Bar alat editor menukar saiz peranti, memformat kod dan membuka konsol.

<ClientOnly>
  <Playground lang="ms" />
</ClientOnly>

Playground memuatkan enjin dari laman ini (`assets/senangstart-css.min.js`). Dalam projek anda sendiri, gunakan [binaan CDN](/ms/guide/cdn). Untuk menukar keseluruhan projek, gunakan CLI: `npx senangstart convert "src/**/*.html" --write` (lihat [CLI](/ms/guide/cli)). Editor ini ialah [SenangWebs One](https://github.com/a-hakim/senangwebs-one).

</div>
