import type { GalleriaItem } from '@medra.dev/ui';

export function galleriaPlaceholderPhoto(label: string, color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400">
    <rect width="640" height="400" fill="${color}" />
    <text x="320" y="200" font-family="sans-serif" font-size="28" fill="white" text-anchor="middle" dominant-baseline="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const GALLERIA_DEMO_PHOTOS: GalleriaItem[] = [
  { src: galleriaPlaceholderPhoto('Sunrise Ridge', '#b45309'), alt: 'Sunrise Ridge trailhead at dawn', title: 'Sunrise Ridge' },
  { src: galleriaPlaceholderPhoto('Pine Overlook', '#166534'), alt: 'Pine Overlook viewpoint', title: 'Pine Overlook' },
  { src: galleriaPlaceholderPhoto('River Bend', '#0369a1'), alt: 'River Bend crossing', title: 'River Bend' },
  { src: galleriaPlaceholderPhoto('Granite Pass', '#57534e'), alt: 'Granite Pass switchbacks', title: 'Granite Pass' },
];
