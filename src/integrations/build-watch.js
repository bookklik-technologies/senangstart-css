/** Production watch only. Rollup's addWatchFile accepts paths, not globs.
 * Watching a whole directory there also rebuilds for unrelated/output files.
 * Keep edits on Rollup's native watcher; periodically check just the names
 * matching the scanner's globs, not their contents. Missing bases work too.
 */
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { convertPathToPattern } from 'tinyglobby';
import { ConfigError, discoverConfig, importConfigFile } from '../cli/lib/config-loader.js';
import { DEFAULT_CONTENT, findFiles } from '../cli/lib/files.js';
import { isInside, runBuild } from './shared.js';

export function createBuildWatch(cwd, outDirs, warn) {
  if (outDirs.some(out => isInside(out, cwd))) {
    throw new Error('[senangstart] Use a dedicated output directory for vite build --watch; build.outDir must not be cwd or an ancestor of cwd.');
  }
  const dir = mkdtempSync(join(tmpdir(), 'senangstart-watch-'));
  const signal = join(dir, 'membership');
  writeFileSync(signal, '0');
  const exclusions = outDirs.map(out => `!${convertPathToPattern(relative(cwd, out) || '.')}/**`);
  let revision = 0;
  let timer;
  let closed = false;

  function pause() {
    revision++;
    clearTimeout(timer);
  }

  function monitor(content, files) {
    const version = revision;
    const knownFiles = new Set(files);
    const current = () => !closed && version === revision;
    const check = async () => {
      const started = Date.now();
      try {
        const next = await findFiles(content, { cwd });
        if (!current()) return;
        // Rollup already watches every known file, including its unlink event.
        // Signalling removals as well can queue a duplicate build.
        if (next.some(path => !knownFiles.has(path))) {
          // Repeat until Rollup has actually consumed the new membership. In
          // particular, its own watcher isn't attached during the first build.
          writeFileSync(signal, String(Date.now()));
        }
      } catch (error) {
        if (current()) warn(`Content discovery: ${error.message}`);
      } finally {
        // No overlapping scans. Large trees spend at most ~10% of wall time
        // walking directories; otherwise the discovery delay is about 1s.
        if (current()) timer = setTimeout(check, Math.max(1000, 10 * (Date.now() - started)));
      }
    };
    if (current()) timer = setTimeout(check, 1000);
  }

  return {
    signal,
    pause,
    async build(options) {
      pause();
      // Resolve the raw config once so the scanner AND discovery exclude the
      // actual Vite output, even for broad globs and a non-default outDir.
      // runBuild still validates/merges it and applies the normal overrides.
      const path = typeof options.config === 'string' && options.config
        ? resolve(cwd, options.config) : options.config ? null : discoverConfig(cwd);
      if (path && !existsSync(path)) {
        throw new ConfigError(`Config file not found: ${path}`, { path, code: 'CONFIG_NOT_FOUND' });
      }
      const raw = path ? await importConfigFile(path, options) : options.config;
      if (raw !== null && raw !== undefined && typeof raw !== 'object') {
        throw new ConfigError(`Invalid config${path ? ` (${path})` : ''}: expected an object`, { path, code: 'CONFIG_INVALID' });
      }
      const patterns = options.content?.length ? options.content : raw?.content;
      const content = [...(Array.isArray(patterns) && patterns.length ? patterns : DEFAULT_CONTENT), ...exclusions];
      try {
        const result = await runBuild({ ...options, config: raw ?? {}, content });
        result.configPath = path;
        monitor(content, result.files);
        return result;
      } catch (error) {
        if (path && error instanceof ConfigError) error.path = path;
        throw error;
      }
    },
    close() {
      closed = true;
      clearTimeout(timer);
      rmSync(dir, { recursive: true, force: true });
    }
  };
}
