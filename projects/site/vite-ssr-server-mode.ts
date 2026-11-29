import type { Plugin } from 'vite';

/** Angular's published ES modules, including the split chunks such as `_debug_node-chunk.mjs`. */
const ANGULAR_MODULE = /[\\/]@angular[\\/][^?]*\.mjs(?:\?.*)?$/;

/**
 * Builds the site's server bundle with `ngServerMode` set to `true`.
 *
 * Analog's build optimizer defines `ngServerMode` from `userConfig.build?.ssr`, which is not set
 * when it runs for this site's SSR environment, and Analog's own `serverModePlugin` only rewrites
 * files ending in `core.mjs` or `platform-server.mjs`. Angular 21 also keeps server guards in split
 * chunks (for example the `afterNextRender` guard in `_debug_node-chunk.mjs`), so the server bundle
 * was compiled as if it ran in a browser and browser-only code ran during prerender (for example
 * `ResizeObserver` in `TabsComponent`).
 *
 * For server-consumer environments only, this plugin defines `ngServerMode` for application code
 * and replaces it with `true` in every Angular module before other transforms fold it. The client
 * build is left untouched.
 */
export function ssrServerModePlugin(): Plugin {
  return {
    name: 'medra-site-ssr-server-mode',
    enforce: 'pre',
    configEnvironment(_name, config) {
      if (config.consumer !== 'server') {
        return undefined;
      }
      return { define: { ngServerMode: 'true' } };
    },
    transform(code, id) {
      if (this.environment?.config.consumer !== 'server' || !ANGULAR_MODULE.test(id) || !code.includes('ngServerMode')) {
        return undefined;
      }
      return { code: code.replace(/\bngServerMode\b/g, 'true'), map: null };
    },
  };
}
