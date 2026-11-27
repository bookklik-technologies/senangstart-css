/**
 * SenangStart CSS - Syntax Extractor
 * Extracts all syntax patterns from definitions for audit purposes
 * 
 * Usage: node scripts/extract-syntax.js
 * Output: docs/SYNTAX-REFERENCE.md
 */

import { getAllDefinitions } from '../src/definitions/index.js';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function extractSyntax() {
  const definitions = getAllDefinitions();
  
  // Group definitions by category
  const grouped = {
    layout: [],
    space: [],
    visual: []
  };
  
  for (const def of definitions) {
    const category = def.category || 'visual';
    if (grouped[category]) {
      grouped[category].push(def);
    } else {
      grouped.visual.push(def);
    }
  }
  
  // Build markdown output
  let output = `# SenangStart CSS - Syntax Reference

> Generated from the utility definitions by \`npm run docs:syntax\`.
> Total definitions: ${definitions.length}

This document provides a complete reference of all utility syntax patterns in SenangStart CSS.

---

## Summary

| Category | Count |
|----------|-------|
| Layout | ${grouped.layout.length} |
| Space | ${grouped.space.length} |
| Visual | ${grouped.visual.length} |
| **Total** | **${definitions.length}** |

---

## Layout Utilities

| Name | Syntax | Description |
|------|--------|-------------|
`;

  for (const def of grouped.layout.sort((a, b) => a.name.localeCompare(b.name))) {
    const syntax = def.syntax.replace(/"/g, '`').replace(/layout=/g, '').replace(/\|/g, '\\|');
    output += `| ${def.name} | ${syntax} | ${def.description} |\n`;
  }

  output += `
---

## Space Utilities

| Name | Syntax | Description |
|------|--------|-------------|
`;

  for (const def of grouped.space.sort((a, b) => a.name.localeCompare(b.name))) {
    const syntax = def.syntax.replace(/"/g, '`').replace(/space=/g, '').replace(/\|/g, '\\|');
    output += `| ${def.name} | ${syntax} | ${def.description} |\n`;
  }

  output += `
---

## Visual Utilities

| Name | Syntax | Description |
|------|--------|-------------|
`;

  for (const def of grouped.visual.sort((a, b) => a.name.localeCompare(b.name))) {
    const syntax = def.syntax.replace(/"/g, '`').replace(/visual=/g, '').replace(/\|/g, '\\|');
    output += `| ${def.name} | ${syntax} | ${def.description} |\n`;
  }

  output += `
---

## Detailed Values

`;

  // Add detailed value tables for each definition
  for (const category of ['layout', 'space', 'visual']) {
    output += `### ${category.charAt(0).toUpperCase() + category.slice(1)} Values\n\n`;
    
    for (const def of grouped[category].sort((a, b) => a.name.localeCompare(b.name))) {
      if (def.values && def.values.length > 0) {
        output += `#### ${def.name}\n\n`;
        output += `| Value | CSS Output |\n|-------|------------|\n`;
        
        for (const v of def.values) {
          const css = v.css.replace(/\|/g, '\\|');
          output += `| \`${v.property ?? v.value}\` | \`${css}\` |\n`;
        }
        output += '\n';
      }
    }
  }

  return `${output.trimEnd()}\n`;
}

const jsonData = getAllDefinitions().map(def => ({
  name: def.name,
  property: def.property,
  syntax: def.syntax,
  category: def.category,
  values: (def.values || []).map(v => v.property ?? v.value),
  supportsArbitrary: def.supportsArbitrary || false
}));
const outputs = {
  'SYNTAX-REFERENCE.md': extractSyntax(),
  'syntax-reference.json': JSON.stringify(jsonData, null, 2)
};
for (const [name, generated] of Object.entries(outputs)) {
  const path = join(__dirname, '..', 'docs', name);
  if (process.argv.includes('--check')) {
    if (!existsSync(path) || readFileSync(path, 'utf8').replace(/\r\n/g, '\n') !== generated) {
      console.error(`docs/${name} is missing or out of date. Run npm run docs:syntax.`);
      process.exitCode = 1;
    }
  } else {
    writeFileSync(path, generated);
  }
}
