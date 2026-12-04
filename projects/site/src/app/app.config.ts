import {
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideFileRouter, requestContextInterceptor } from '@analogjs/router';
import { withInMemoryScrolling } from '@angular/router';
import { provideMedraMenuRouterLinks } from '@medra.dev/ui/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Scrolls the window to the top of the new page on every navigation (default Router
    // behavior leaves the scroll position untouched, which reads as "nothing happened" when
    // navigating from partway down a long page) — the docs sidebar has its own independent
    // scroll region (see docs.page.ts) so it isn't affected by this and keeps its own position.
    provideFileRouter(withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })),
    // Router bridge for `MenuItem.routerLink` in the Menu-family demos; must come after the router provider above.
    provideMedraMenuRouterLinks(),
    provideHttpClient(
      withInterceptors([requestContextInterceptor])
    ),
    provideClientHydration(withEventReplay()),
    // Components default to Font Awesome CSS classes (loaded via CDN in index.html); no
    // `provideIcons(...)` registration is required unless custom SVG icon sets are added.
  ],
};
