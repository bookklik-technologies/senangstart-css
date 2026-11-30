const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { pathToFileURL } = require('node:url');

const CONFIG_NAMES = ['js', 'mjs', 'cjs', 'json', 'ts', 'mts'].map((ext) => `senangstart.config.${ext}`);

function nearestConfig(directory, root) {
  for (let dir = directory; ; dir = path.dirname(dir)) {
    for (const name of CONFIG_NAMES) {
      const file = path.join(dir, name);
      try { if (fs.statSync(file).isFile()) return file; } catch { /* absent */ }
    }
    if (dir === root || path.dirname(dir) === dir || path.relative(root, dir).startsWith('..')) return null;
  }
}

function createProjectManager(extensionPath, log, watchConfig = () => {}) {
  const cache = new Map();
  const fallback = () => import(pathToFileURL(path.join(extensionPath, 'dist/runtime.mjs')).href);
  return {
    clear() { cache.clear(); },
    async get({ file, root, trusted, configFile }) {
      // Loading a local dependency or JS config can execute workspace code.
      if (!trusted || !root) {
        const key = 'bundled-defaults';
        if (!cache.has(key)) cache.set(key, fallback().then((api) => api.createLanguageService()));
        return cache.get(key);
      }
      const directory = file ? path.dirname(file) : root;
      const configPath = configFile ? path.resolve(root, configFile) : nearestConfig(directory, root);
      if (configFile) watchConfig(configPath);
      let entry;
      const requireProject = createRequire(path.join(directory, '__senangstart_editor__.cjs'));
      try { entry = requireProject.resolve('@bookklik/senangstart-css/language'); } catch { /* bundled fallback */ }
      const key = `${entry || 'bundled'}\0${configPath || root}`;
      if (!cache.has(key)) {
        cache.set(key, (async () => {
          let api;
          if (entry) {
            try {
              const language = await import(pathToFileURL(entry).href);
              const node = await import(pathToFileURL(requireProject.resolve('@bookklik/senangstart-css/node')).href);
              if (typeof language.createLanguageService !== 'function' || typeof node.loadConfig !== 'function') {
                throw new Error('Missing language or config API');
              }
              api = { ...language, loadConfig: node.loadConfig };
            } catch (error) { log(`Using bundled runtime: ${error.message}`); }
          }
          api ||= await fallback();
          try {
            const loaded = await api.loadConfig(configPath || {}, { cwd: configPath ? path.dirname(configPath) : root, fresh: true });
            for (const warning of loaded.warnings || []) log(warning);
            return api.createLanguageService(loaded.config);
          } catch (error) {
            log(`Cannot load ${configPath || root}: ${error.message}`);
            return null; // Avoid misleading completions/diagnostics against the wrong theme.
          }
        })());
      }
      return cache.get(key);
    }
  };
}

module.exports = { createProjectManager, nearestConfig };
