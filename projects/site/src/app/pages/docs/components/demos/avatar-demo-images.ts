/**
 * Builds an inline SVG portrait data URI for avatar demos so examples render
 * reliably offline and during SSR/E2E without relying on third-party hosts.
 */
export function avatarSvg(bg: string, fg: string, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" fill="${bg}"/>
    <circle cx="32" cy="24" r="12" fill="${fg}"/>
    <path d="M12 58c0-11 9-18 20-18s20 7 20 18" fill="${accent}"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const CAMILA_PHOTO = avatarSvg('#0284c7', '#e0f2fe', '#bae6fd');
export const DIEGO_PHOTO = avatarSvg('#059669', '#d1fae5', '#a7f3d0');
export const LARA_PHOTO = avatarSvg('#7c3aed', '#ede9fe', '#ddd6fe');
