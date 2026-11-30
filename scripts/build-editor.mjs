import { build } from 'esbuild';
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
const root = new URL('../', import.meta.url);
const editor = new URL('editors/vscode/', root);
const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const manifest = JSON.parse(await readFile(new URL('package.json', editor), 'utf8'));
if (manifest.version !== pkg.version) throw new Error('VS Code extension version must match the package version');
await mkdir(new URL('dist/', editor), { recursive: true });
await build({ entryPoints: [fileURLToPath(new URL('runtime-entry.mjs', editor))],
  outfile: fileURLToPath(new URL('dist/runtime.mjs', editor)), bundle: true, platform: 'node',
  format: 'esm', target: 'node20', minify: true,
  banner: { js: `// SenangStart CSS editor runtime v${pkg.version}\nimport { createRequire as __createRequire } from 'node:module'; const require = __createRequire(import.meta.url);` } });
await copyFile(new URL('LICENSE.md', root), new URL('LICENSE.md', editor));
const colorLicense = await readFile(new URL('node_modules/culori/LICENSE', root), 'utf8');
await writeFile(new URL('dist/ThirdPartyNotices.txt', editor), `The bundled runtime includes culori.\n\n${colorLicense}`);
console.log(`Built SenangStart CSS editor runtime v${pkg.version}`);
