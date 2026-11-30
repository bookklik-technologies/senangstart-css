import { runTests } from '@vscode/test-electron';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

const root = new URL('../', import.meta.url);
const fixture = await mkdtemp(join(tmpdir(), 'senangstart-editor-'));
for (const name of ['a', 'b']) await mkdir(join(fixture, name));
await writeFile(join(fixture, 'a/senangstart.config.cjs'), 'module.exports = { theme: { spacing: { roomy: "5rem" }, colors: { brand: "#abc" } } };');
await writeFile(join(fixture, 'b/senangstart.config.cjs'), 'module.exports = { prefix: "b", theme: { colors: { brand: "#123456" } } };');
await writeFile(join(fixture, 'a/page.html'), '<main space="hover:p:roXYZ" visual="hover:bg:brand/50! bg:primry"></main>');
await writeFile(join(fixture, 'b/page.html'), '<main b-visual="bg:brand bg:primry"></main>');
const workspace = join(fixture, 'test.code-workspace');
await writeFile(workspace, JSON.stringify({ folders: [{ path: join(fixture, 'a') }, { path: join(fixture, 'b') }] }));
const installed = process.platform === 'win32' && process.env.LOCALAPPDATA
  ? join(process.env.LOCALAPPDATA, 'Programs/Microsoft VS Code/Code.exe') : '';
const executable = process.env.VSCODE_EXECUTABLE || (!process.env.VSCODE_VERSION && existsSync(installed) ? installed : undefined);
// The terminal may be launched by Electron; the test host must run as VS Code.
delete process.env.ELECTRON_RUN_AS_NODE;
await runTests({
  vscodeExecutablePath: executable,
  version: process.env.VSCODE_VERSION || '1.90.2',
  extensionDevelopmentPath: fileURLToPath(new URL('editors/vscode/', root)),
  extensionTestsPath: fileURLToPath(new URL('tests/editor-host/index.cjs', root)),
  extensionTestsEnv: { SENANGSTART_EDITOR_FIXTURE: fixture },
  launchArgs: [workspace, '--disable-extensions', '--disable-gpu',
    `--user-data-dir=${join(fixture, 'user-data')}`, `--extensions-dir=${join(fixture, 'extensions')}`]
});
