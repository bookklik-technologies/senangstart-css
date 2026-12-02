---
layout: page
title: Playground
description: Write SenangStart CSS in the browser, load ready-made sections, and convert Tailwind CSS to SenangStart.
---

<div class="playground-page">

# Playground

Edit the code on the left and the preview updates as you type. Pick any of the 86 sections from the [SenangStart section library](https://senangstart.com/sections/all) to start.

- **Version** switches a section between its SenangStart and Tailwind code.
- **Convert to SenangStart** rewrites the Tailwind `class` attributes in the editor into `layout`, `space` and `visual`. Load a section's Tailwind version, or paste your own under **Start from scratch**, then convert and compare. **Exact mode** keeps Tailwind's numeric scale (`p-4` → `p:tw-4`) instead of SenangStart's words (`p-4` → `p:medium`).
- The editor toolbar switches device sizes, formats the code and opens the console.

<ClientOnly>
  <Playground lang="en" />
</ClientOnly>

The playground loads the engine from this site (`assets/senangstart-css.min.js`). In your own project, use the [CDN build](/guide/cdn). To convert a whole project, use the CLI: `npx senangstart convert "src/**/*.html" --write` (see [Migration](/guide/migration)). The editor is [SenangWebs One](https://github.com/a-hakim/senangwebs-one).

</div>
