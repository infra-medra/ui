import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';

const DARK_MODE_STORAGE_KEY = 'medraui-color-scheme';

/** Shared dark-mode state for the site shell and landing page, synced to `<html>` and `localStorage`. */
@Injectable({ providedIn: 'root' })
export class ColorSchemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly isDark = signal(false);

  constructor() {
    if (this.isBrowser) {
      afterNextRender(() => {
        try {
          const stored = localStorage.getItem(DARK_MODE_STORAGE_KEY);
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          this.apply(stored ? stored === 'dark' : prefersDark);
        } catch {
          this.apply(this.document.documentElement.classList.contains('dark'));
        }
      });
    }
  }

  setDark(dark: boolean): void {
    this.apply(dark);
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(DARK_MODE_STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // ignore storage failures
    }
  }

  toggle(): void {
    this.setDark(!this.isDark());
  }

  private apply(dark: boolean): void {
    this.isDark.set(dark);
    this.document.documentElement.classList.toggle('dark', dark);
  }
}
