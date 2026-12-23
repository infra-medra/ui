#!/usr/bin/env node
/**
 * Rewrites barrel imports (`from '@medra.dev/ui'`) to secondary entry points
 * (`from '@medra.dev/ui/button'`), so bundlers can keep heavy components out of the
 * initial bundle. Dry run by default; pass `--write` to modify files.
 *
 *   npx @medra.dev/ui [--write] [paths...]        (default path: src)
 *
 * Only named imports are rewritten. A symbol missing from `subpath-map.json` stays in an
 * import from the barrel and is reported.
 */
import { existsSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const map = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'subpath-map.json'), 'utf8'));
const IMPORT = /^([ \t]*)import(\s+type)?\s*\{([^}]*)\}\s*from\s*(['"])@medra\.dev\/ui\4\s*;?/gm;
const SKIP_DIRS = new Set(['node_modules', 'dist', '.angular', '.git', 'coverage']);

export function rewriteSource(source) {
  const unknown = new Set();
  let changed = 0;
  const output = source.replace(IMPORT, (_match, indent, typeKeyword, specifiers, quote) => {
    const groups = new Map();
    const residual = [];
    for (const raw of specifiers.split(',').map((s) => s.trim()).filter(Boolean)) {
      const name = raw.replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
      const entry = map[name]?.entry;
      if (!entry) {
        unknown.add(name);
        residual.push(raw);
        continue;
      }
      if (!groups.has(entry)) groups.set(entry, []);
      groups.get(entry).push(raw);
    }
    if (groups.size === 0) return _match;
    changed++;
    const kind = typeKeyword ? 'import type' : 'import';
    const lines = [...groups.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([entry, names]) => `${indent}${kind} { ${names.join(', ')} } from ${quote}${entry}${quote};`);
    if (residual.length) lines.push(`${indent}${kind} { ${residual.join(', ')} } from ${quote}@medra.dev/ui${quote};`);
    return lines.join('\n');
  });
  return { output, changed, unknown };
}

function* walk(path) {
  const stats = statSync(path);
  if (stats.isFile()) {
    if (/\.(ts|mts|tsx)$/.test(path) && !path.endsWith('.d.ts')) yield path;
    return;
  }
  for (const entry of readdirSync(path)) {
    if (!SKIP_DIRS.has(entry)) yield* walk(join(path, entry));
  }
}

// `realpathSync`: via npx/`node_modules/.bin`, argv[1] is a symlink to this file, and a plain
// `resolve` would not match `import.meta.url`, silently skipping the CLI.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const write = args.includes('--write');
  const targets = args.filter((a) => !a.startsWith('--'));
  let files = 0;
  let statements = 0;
  const unknown = new Set();
  const roots = targets.length ? targets : ['src'];
  const missing = roots.filter((root) => !existsSync(resolve(root)));
  if (missing.length) {
    console.error(`Path not found: ${missing.join(', ')}`);
    process.exit(1);
  }
  for (const file of roots.flatMap((root) => [...walk(resolve(root))])) {
    const source = readFileSync(file, 'utf8');
    const result = rewriteSource(source);
    result.unknown.forEach((name) => unknown.add(name));
    if (!result.changed) continue;
    files++;
    statements += result.changed;
    console.log(`${write ? 'updated' : 'would update'} ${file}`);
    if (write) writeFileSync(file, result.output);
  }
  console.log(`${statements} import statement(s) in ${files} file(s) ${write ? 'rewritten' : 'would be rewritten (re-run with --write)'}.`);
  if (unknown.size) console.warn(`Not in the subpath map, left on '@medra.dev/ui': ${[...unknown].join(', ')}`);
}
