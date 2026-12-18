import * as fs from 'node:fs';
import * as path from 'node:path';
import { ssrServerModePlugin } from '../../projects/site/vite-ssr-server-mode';

const REPO_ROOT = path.resolve(__dirname, '../..');
const VITE_CONFIG_FILE = path.join(REPO_ROOT, 'projects/site/vite.config.ts');

type ConfigEnvironmentHook = (name: string, config: { consumer?: 'client' | 'server' }, env: unknown) => unknown;

function configEnvironment(name: string, consumer: 'client' | 'server'): { define?: Record<string, string> } | null | undefined {
  const hook = ssrServerModePlugin().configEnvironment as ConfigEnvironmentHook | undefined;
  expect(typeof hook).toBe('function');
  return hook!(name, { consumer }, { mode: 'production', isPreview: false }) as { define?: Record<string, string> } | null | undefined;
}

type TransformHook = (this: { environment?: { config: { consumer?: 'client' | 'server' } } }, code: string, id: string) => unknown;

function transform(consumer: 'client' | 'server', code: string, id: string): { code: string } | null | undefined {
  const hook = ssrServerModePlugin().transform as TransformHook | undefined;
  expect(typeof hook).toBe('function');
  return hook!.call({ environment: { config: { consumer } } }, code, id) as { code: string } | null | undefined;
}

const ANGULAR_CHUNK = '/repo/node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs';
const GUARDED_CODE = 'if (typeof ngServerMode !== "undefined" && ngServerMode) { return; }';

/**
 * The docs site's server bundle must be built with `ngServerMode` set to `true`, otherwise Angular compiles
 * away its server guards and runs browser-only code (such as `afterNextRender` callbacks) while prerendering.
 */
describe('Docs site SSR server mode', () => {
  it('defines ngServerMode as true for the server environment', () => {
    expect(configEnvironment('ssr', 'server')?.define).toEqual({ ngServerMode: 'true' });
  });

  it('leaves the client environment without an ngServerMode override', () => {
    expect(configEnvironment('client', 'client')?.define?.['ngServerMode']).toBeUndefined();
  });

  it('replaces ngServerMode with true in Angular split chunks of the server environment', () => {
    expect(transform('server', GUARDED_CODE, ANGULAR_CHUNK)?.code).toBe(
      'if (typeof true !== "undefined" && true) { return; }',
    );
  });

  it('leaves Angular modules of the client environment untouched', () => {
    expect(transform('client', GUARDED_CODE, ANGULAR_CHUNK)).toBeUndefined();
  });

  it('leaves non-Angular modules of the server environment untouched', () => {
    expect(transform('server', GUARDED_CODE, '/repo/projects/site/src/app/app.ts')).toBeUndefined();
  });

  it('is registered in the site Vite config', () => {
    const source = fs.readFileSync(VITE_CONFIG_FILE, 'utf8');
    expect(source).toMatch(/import \{ ssrServerModePlugin \} from '\.\/vite-ssr-server-mode\.ts'/);
    expect(source).toMatch(/plugins:\s*\[[\s\S]*ssrServerModePlugin\(\)/);
  });
});
