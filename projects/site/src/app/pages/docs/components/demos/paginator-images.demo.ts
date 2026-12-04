import { Component, computed, signal } from '@angular/core';
import { PaginatorComponent } from '@medra.dev/ui';

interface Illustration {
  readonly title: string;
  readonly src: string;
}

/** Builds a small original SVG scene (sky, sun and a hill) as a data URI, so the demo needs no image files. */
function scene(sky: string, sun: string, hill: string, sunX: number): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">` +
    `<rect width="320" height="180" fill="${sky}"/>` +
    `<circle cx="${sunX}" cy="58" r="26" fill="${sun}"/>` +
    `<path d="M0 140 Q80 90 160 130 T320 120 V180 H0 Z" fill="${hill}"/>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const ILLUSTRATIONS: readonly Illustration[] = [
  { title: 'Dawn', src: scene('#fde68a', '#f97316', '#0f766e', 60) },
  { title: 'Morning', src: scene('#bae6fd', '#facc15', '#14b8a6', 110) },
  { title: 'Noon', src: scene('#7dd3fc', '#fef08a', '#0d9488', 160) },
  { title: 'Afternoon', src: scene('#a5b4fc', '#fde047', '#115e59', 210) },
  { title: 'Dusk', src: scene('#fda4af', '#fb923c', '#134e4a', 260) },
  { title: 'Night', src: scene('#1e293b', '#e2e8f0', '#042f2e', 240) },
];

@Component({
  selector: 'app-paginator-images-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-images.demo.html',
})
export class PaginatorImagesDemo {
  protected readonly illustrations = ILLUSTRATIONS;
  protected readonly first = signal(0);
  protected readonly current = computed(() => ILLUSTRATIONS[this.first()]);
}
