#!/usr/bin/env node

/**
 * SenangStart CSS - Documentation Generator
 * Generates markdown documentation from utility definitions
 * 
 * Usage: node scripts/generate-docs.js [--locale en|ms] [--dry-run]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllDefinitions } from '../src/definitions/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Configuration
const config = {
  docsDir: path.join(rootDir, 'docs'),
  locales: ['en', 'ms'],
  categories: {
    layout: 'layout',
    space: 'space',
    visual: 'visual'
  }
};

/**
 * Generate markdown for a single definition
 */
function generateMarkdown(definition, locale = 'en') {
  const isMs = locale === 'ms';
  const lines = [];
  
  // Title
  lines.push(`# ${formatTitle(definition.name)}`);
  lines.push('');
  
  // Description
  const description = isMs ? definition.descriptionMs : definition.description;
  lines.push(description);
  lines.push('');
  
  // Syntax section (if available)
  if (definition.syntax) {
    lines.push(isMs ? '## Sintaks' : '## Syntax');
    lines.push('```');
    lines.push(definition.syntax);
    lines.push('```');
    lines.push('');
  }
  
  // Values table
  if (definition.values && definition.values.length > 0) {
    lines.push(isMs ? '## Nilai' : '## Values');
    lines.push('');
    
    // Check if values have properties (like space definitions)
    const hasProperty = definition.values[0].property !== undefined;
    
    if (hasProperty) {
      lines.push(isMs 
        ? '| Properti | CSS Output | Huraian |'
        : '| Property | CSS Output | Description |');
      lines.push('|--------|------------|-------------|');
      
      for (const v of definition.values) {
        const desc = isMs ? (v.descriptionMs || v.description) : v.description;
        const cssDisplay = v.css.replace(/;$/, '');
        lines.push(`| \`${v.property}\` | \`${cssDisplay}\` | ${desc} |`);
      }
    } else {
      lines.push(isMs 
        ? '| Nilai | CSS Output | Huraian |'
        : '| Value | CSS Output | Description |');
      lines.push('|-------|------------|-------------|');
      
      for (const v of definition.values) {
        const desc = isMs ? (v.descriptionMs || v.description) : v.description;
        const cssDisplay = v.css.replace(/;$/, '');
        lines.push(`| \`${v.value}\` | \`${cssDisplay}\` | ${desc} |`);
      }
    }
    lines.push('');
  }
  
  // Scale values (if applicable)
  if (definition.scaleValues) {
    lines.push(isMs ? '## Nilai Skala' : '## Scale Values');
    lines.push('');
    lines.push(definition.scaleValues.map(v => `\`${v}\``).join(', '));
    lines.push('');
  }
  
  // Examples
  if (definition.examples && definition.examples.length > 0) {
    lines.push(isMs ? '## Contoh' : '## Examples');
    lines.push('');
    // Syntax snippets; the designed demos below are the live previews.
    lines.push('```html no-preview');
    for (const example of definition.examples) {
      lines.push(example.code);
    }
    lines.push('```');
    lines.push('');
  }
  
  // Preview: each ```html fence renders as an isolated live demo followed by
  // its code (docs/.vitepress/preview.js), so the two cannot drift apart.
  if (definition.preview && definition.preview.length > 0) {
    lines.push(isMs ? '## Pratonton' : '## Preview');
    lines.push('');
    for (const p of definition.preview) {
      const title = isMs ? (p.titleMs || p.title) : p.title;
      if (title) {
        lines.push(`### ${title}`);
        lines.push('');
      }
      const desc = isMs ? (p.descriptionMs || p.description) : p.description;
      const highlight = p.highlightValue ? `\`${definition.property}="${p.highlightValue}"\`` : '';
      if (highlight || desc) {
        lines.push([highlight, desc].filter(Boolean).join(' — '));
        lines.push('');
      }
      lines.push('```html');
      lines.push(p.html.trim());
      lines.push('```');
      lines.push('');
    }
  }

  // Use the definition's syntax, never infer a utility name from the page slug.
  if (definition.supportsArbitrary) {
    const arbitrarySyntax = definition.syntax
      ?.matchAll(new RegExp(`${definition.property}="([^"\\s]+:-?\\[[^\\]]+\\](?:/\\[[^\\]]+\\])?)"`, 'g'));
    const patterns = [...(arbitrarySyntax || [])].map(match => match[0]);
    if (patterns.length === 0) throw new Error(`Missing arbitrary-value syntax for ${definition.name}`);
    lines.push(isMs ? '## Nilai Arbitrari' : '## Arbitrary Values');
    lines.push('');
    lines.push(isMs
      ? 'Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.'
      : 'Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.');
    lines.push('');
    lines.push('```');
    lines.push(...patterns);
    lines.push('```');
    lines.push('');
  }

  // Footnotes (e.g., Tailwind scale compatibility notes)
  if (definition.footnotes && definition.footnotes.length > 0) {
    lines.push(isMs ? '## Nota' : '## Notes');
    lines.push('');
    
    for (const footnote of definition.footnotes) {
      const title = isMs ? (footnote.titleMs || footnote.title) : footnote.title;
      const content = isMs ? (footnote.contentMs || footnote.content) : footnote.content;
      
      // Use VitePress TIP alert for footnotes
      lines.push('> [!TIP]');
      lines.push(`> **${title}**`);
      lines.push(`> `);
      lines.push(`> ${content}`);
      if (footnote.link) {
        lines.push(`> `);
        lines.push(`> [${isMs ? 'Rujukan' : 'Reference'}](${footnote.link})`);
      }
      lines.push('');
    }
  }
  
  // Responsive
  // lines.push(isMs ? '## Responsif' : '## Responsive');
  // lines.push('');
  // lines.push('```html');
  // if (definition.examples && definition.examples[0]) {
  //   const baseExample = definition.examples[0].code;
  //   lines.push(`<!-- ${isMs ? 'Contoh responsif' : 'Responsive example'} -->`);
  //   lines.push(`<div ${definition.property}="mob:... tab:... lap:...">`);
  //   lines.push(`  ${isMs ? 'Kandungan responsif' : 'Responsive content'}`);
  //   lines.push('</div>');
  // }
  // lines.push('```');
  // lines.push('');
  
  return lines.join('\n');
}

/**
 * Format definition name as title
 */
function formatTitle(name) {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Get output path for a definition
 */
function getOutputPath(definition, locale) {
  const category = config.categories[definition.category] || 'other';
  const filename = `${definition.name}.md`;
  
  if (locale === 'ms') {
    return path.join(config.docsDir, 'ms', 'reference', category, filename);
  }
  return path.join(config.docsDir, 'reference', category, filename);
}

/**
 * Ensure directory exists
 */
function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Generate all documentation
 */
function generateAllDocs(options = {}) {
  const { dryRun = false, locale = 'all' } = options;
  const definitions = getAllDefinitions();
  const results = { generated: [], skipped: [], errors: [] };
  
  const locales = locale === 'all' ? config.locales : [locale];
  
  console.log(`\n📚 SenangStart CSS Documentation Generator`);
  console.log(`   Generating docs for ${definitions.length} definitions...`);
  if (dryRun) {
    console.log(`   (Dry run - no files will be written)\n`);
  }
  
  for (const def of definitions) {
    for (const loc of locales) {
      try {
        const outputPath = getOutputPath(def, loc);
        const markdown = generateMarkdown(def, loc);
        
        if (dryRun) {
          console.log(`  Would create: ${path.relative(rootDir, outputPath)}`);
          results.generated.push(outputPath);
        } else {
          ensureDir(outputPath);
          fs.writeFileSync(outputPath, markdown, 'utf8');
          console.log(`  ✓ Created: ${path.relative(rootDir, outputPath)}`);
          results.generated.push(outputPath);
        }
      } catch (error) {
        console.error(`  ✗ Error generating ${def.name} (${loc}): ${error.message}`);
        results.errors.push({ definition: def.name, locale: loc, error: error.message });
      }
    }
  }
  
  // Summary
  console.log(`\n📊 Summary:`);
  console.log(`   Generated: ${results.generated.length} files`);
  console.log(`   Skipped: ${results.skipped.length} files`);
  console.log(`   Errors: ${results.errors.length} files`);
  
  return results;
}

/**
 * Compare generated docs with existing docs
 * Returns list of differences
 */
function compareDocs(locale) {
  const definitions = getAllDefinitions();
  const locales = locale === 'all' ? config.locales : [locale];
  let differences = 0;
  console.log('Comparing generated reference pages with the checked-in documentation…');
  for (const def of definitions) {
    for (const loc of locales) {
      const outputPath = getOutputPath(def, loc);
      const displayPath = path.relative(rootDir, outputPath);
      if (!fs.existsSync(outputPath)) {
        console.error(`Missing: ${displayPath}`);
      } else if (fs.readFileSync(outputPath, 'utf8').replace(/\r\n/g, '\n') !== generateMarkdown(def, loc)) {
        console.error(`Out of date: ${displayPath}`);
      } else {
        continue;
      }
      differences++;
    }
  }
  if (differences) console.error(`${differences} reference page(s) need updating. Run npm run docs:generate.`);
  else console.log('All generated reference pages are in sync.');
  return differences;
}

const args = process.argv.slice(2);
const localeIndex = args.indexOf('--locale');
const locale = localeIndex === -1 ? 'all' : args[localeIndex + 1];
if (localeIndex !== -1 && !config.locales.includes(locale)) {
  console.error('Usage: node scripts/generate-docs.js [--locale en|ms] [--dry-run|--compare]');
  process.exitCode = 1;
} else if (args.includes('--compare')) {
  if (compareDocs(locale)) process.exitCode = 1;
} else if (generateAllDocs({ dryRun: args.includes('--dry-run'), locale }).errors.length > 0) {
  process.exitCode = 1;
}
