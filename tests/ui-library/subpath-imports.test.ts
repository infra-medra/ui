import { execFileSync, spawnSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

const UI_ROOT = path.resolve(__dirname, '../../projects/medra/ui');
const GENERATOR = path.join(UI_ROOT, 'scripts/generate-subpath-map.mjs');
const CODEMOD = path.join(UI_ROOT, 'bin/subpath-imports.mjs');

function runCodemod(source: string, args: string[] = ['--write']): { file: string; stdout: string; result: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'med-subpath-'));
  const file = path.join(dir, 'sample.ts');
  fs.writeFileSync(file, source);
  const run = spawnSync('node', [CODEMOD, ...args, dir], { encoding: 'utf8' });
  const stdout = `${run.stdout}${run.stderr}`;
  const result = fs.readFileSync(file, 'utf8');
  fs.rmSync(dir, { recursive: true, force: true });
  return { file, stdout, result };
}

describe('subpath imports map and codemod', () => {
  it('keeps subpath-map.json in sync with the barrel', () => {
    expect(() => execFileSync('node', [GENERATOR, '--check'], { stdio: 'pipe' })).not.toThrow();
  });

  it('maps every package.json entry point that the map references', () => {
    const map = JSON.parse(fs.readFileSync(path.join(UI_ROOT, 'subpath-map.json'), 'utf8')) as Record<string, { entry: string }>;
    const pkg = JSON.parse(fs.readFileSync(path.join(UI_ROOT, 'package.json'), 'utf8')) as { exports: Record<string, string>; bin: Record<string, string> };
    for (const { entry } of Object.values(map)) {
      expect(pkg.exports['.' + entry.slice('@medra.dev/ui'.length)]).toBeDefined();
    }
    expect(map['ButtonDirective'].entry).toBe('@medra.dev/ui/button');
    expect(pkg.exports['./subpath-map.json']).toBe('./subpath-map.json');
    expect(fs.existsSync(path.join(UI_ROOT, pkg.bin['medra-ui-subpath-imports']))).toBe(true);
  });

  it('splits a barrel import per entry point, keeping aliases, type modifiers and quotes', () => {
    const { result } = runCodemod(
      ["import {", '  ButtonDirective,', '  type ButtonSeverity,', '  DataTableComponent as Table,', "} from '@medra.dev/ui';", 'import type { ButtonSize } from "@medra.dev/ui";', ''].join('\n'),
    );
    expect(result).toContain("import { ButtonDirective, type ButtonSeverity } from '@medra.dev/ui/button';");
    expect(result).toContain("import { DataTableComponent as Table } from '@medra.dev/ui/data-table';");
    expect(result).toContain('import type { ButtonSize } from "@medra.dev/ui/button";');
    expect(result).not.toMatch(/from ['"]@medra\.dev\/ui['"]/);
  });

  it('leaves unknown symbols on the barrel and reports them', () => {
    const { result, stdout } = runCodemod("import { ButtonDirective, NotAThing } from '@medra.dev/ui';\n");
    expect(result).toContain("import { ButtonDirective } from '@medra.dev/ui/button';");
    expect(result).toContain("import { NotAThing } from '@medra.dev/ui';");
    expect(stdout).toContain('NotAThing');
  });

  it('is a dry run without --write and idempotent with it', () => {
    const source = "import { ButtonDirective } from '@medra.dev/ui';\n";
    expect(runCodemod(source, []).result).toBe(source);
    const once = runCodemod(source).result;
    expect(runCodemod(once).result).toBe(once);
  });

  it('does not touch imports that already use a subpath or other packages', () => {
    const source = "import { ButtonDirective } from '@medra.dev/ui/button';\nimport { x } from '@medra.dev/ui-other';\n";
    expect(runCodemod(source).result).toBe(source);
  });
});
