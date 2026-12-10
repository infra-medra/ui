---
'@medra.dev/ui': major
---

Move the Angular baseline to 22. The package now builds and tests against Angular 22 and TypeScript 6.0, and its `@angular/*` peer dependencies target `^22.2.1`. Library components already declare `ChangeDetectionStrategy.OnPush`, so their behavior does not change under Angular 22's new `OnPush` default. `med-file-upload` reports upload progress through `HttpClient`, which needs the XHR backend: add `withXhr()` to `provideHttpClient(...)`. Angular 22 itself requires Node.js `^22.22.3 || ^24.15.0`. Applications still on Angular 21 stay on the `21.x` line.
