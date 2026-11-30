import { createVSIX } from '@vscode/vsce';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
const root = new URL('../', import.meta.url);
const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
await mkdir(new URL('.release/', root), { recursive: true });
await createVSIX({ cwd: fileURLToPath(new URL('editors/vscode/', root)), dependencies: false,
  packagePath: fileURLToPath(new URL(`.release/senangstart-css-${pkg.version}.vsix`, root)) });
