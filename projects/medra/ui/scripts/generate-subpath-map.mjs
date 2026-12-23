#!/usr/bin/env node
/**
 * Generates `subpath-map.json` (symbol -> entry point) from the barrel's `public-api.ts`.
 *
 * The barrel is made of `export { A, B } from '@medra.dev/ui/<entry>';` and
 * `export type { T } from '@medra.dev/ui/<entry>';` statements only, so a line-level parse is
 * enough. Run with `--check` to fail when the committed map is stale.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const barrel = readFileSync(join(root, 'src/public-api.ts'), 'utf8');
const statement = /export\s+(type\s+)?\{([^}]*)\}\s+from\s+'(@medra\.dev\/ui\/[a-z0-9-]+)'/g;

export function buildMap(source) {
  const map = {};
  for (const match of source.matchAll(statement)) {
    const [, typeOnly, names, entry] = match;
    for (const raw of names.split(',')) {
      const name = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0];
      if (!name) continue;
      if (map[name] && map[name].entry !== entry) throw new Error(`${name} is exported from two entry points`);
      map[name] = { entry, ...(typeOnly || /^\s*type\s/.test(raw) ? { type: true } : {}) };
    }
  }
  return Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
}

const output = JSON.stringify(buildMap(barrel), null, 2) + '\n';
const target = join(root, 'subpath-map.json');
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== output) {
    console.error('subpath-map.json is stale: run `node projects/medra/ui/scripts/generate-subpath-map.mjs`');
    process.exit(1);
  }
} else {
  writeFileSync(target, output);
  console.log(`subpath-map.json: ${Object.keys(JSON.parse(output)).length} symbols`);
}
