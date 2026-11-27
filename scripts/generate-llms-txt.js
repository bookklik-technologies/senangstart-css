import { readFileSync, writeFileSync } from 'node:fs';
import { getAllDefinitions } from '../src/definitions/index.js';
import { defaultConfig } from '../src/config/defaults.js';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const output = new URL('../docs/public/llms.txt', import.meta.url);
const guideLinks = {
  'Getting started': '/guide/getting-started',
  'CLI': '/guide/cli',
  'Integrations and Node API': '/guide/integrations',
  'Configuration': '/guide/configuration',
  'Content scanning': '/guide/content-scanning',
  'States and interactions': '/guide/states',
  'Cascade and layers': '/guide/cascade',
  'Migration and Tailwind conversion': '/guide/migration',
  'Editor and TypeScript support': '/guide/editor-support'
};
const lines = [
  '# SenangStart CSS',
  '',
  `> ${pkg.description}. Utility tokens are written in three HTML attributes: layout (structure), space (spacing and dimensions), and visual (appearance).`,
  '',
  '## Guides',
  '',
  ...Object.entries(guideLinks).map(([label, path]) => `- [${label}](${pkg.homepage}${path})`),
  '',
  '## Default spacing and responsive breakpoints',
  '',
  ...Object.entries(defaultConfig.theme.spacing).map(([name, value]) => `- \`${name}\`: ${value}`),
  '',
  ...Object.entries(defaultConfig.theme.screens).map(([name, value]) => value === 'print'
    ? `- \`${name}:\` applies in print media`
    : `- \`${name}:\` applies from ${value}`),
  '',
  '## Utility definitions'
];
for (const def of getAllDefinitions()) {
  lines.push('', `### ${def.name} (${def.property})`, '', def.description, '',
    `[Reference](${pkg.homepage}/reference/${def.category}/${def.name})`);
  if (def.syntax) lines.push('', `Syntax: \`${def.syntax}\``);
  if (def.scaleValues?.length) lines.push('', `Scale: ${def.scaleValues.join(', ')}`);
  if (def.values?.length) {
    lines.push('');
    for (const { value, property, css, description } of def.values) {
      lines.push(`- \`${property ?? value}\`: ${description} (\`${css}\`)`);
    }
  }
}
const generated = `${lines.join('\n')}\n`;
if (process.argv.includes('--check')) {
  let current;
  try {
    current = readFileSync(output, 'utf8').replace(/\r\n/g, '\n');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (current !== generated) {
    console.error('docs/public/llms.txt is missing or out of date. Run npm run docs:llms.');
    process.exitCode = 1;
  }
} else {
  writeFileSync(output, generated);
}
