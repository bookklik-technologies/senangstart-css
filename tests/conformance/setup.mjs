import assert from 'node:assert/strict';
import { buildPages } from './build-pages.mjs';

// Generate and validate the fixtures once before browsers begin reading them.
export default async function setup() {
  for (const r of await buildPages()) {
    assert.deepEqual(r.errors, [], `${r.name}: converted markup must compile without diagnostics`);
    assert.deepEqual(r.unknown, [], `${r.name}: every fixture class must convert`);
  }
}
