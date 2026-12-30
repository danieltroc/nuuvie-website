// The Nuuvie mark as one path, and the non-breaking space helper used by the F pages
export const MARK = 'M60.419 90.627C60.419 107.311 46.894 120.836 30.21 120.836C13.526 120.836 0.0002 107.311 0 90.627V30.21C0 13.526 13.526 0 30.21 0H60.419V90.627ZM90.633 0C107.317 0 120.842 13.526 120.842 30.21C120.842 46.868 107.359 60.376 90.711 60.418H120.842V90.627C120.842 107.311 107.317 120.836 90.633 120.836C73.949 120.836 60.424 107.311 60.424 90.627V60.418H90.555C73.907 60.376 60.424 46.868 60.424 30.21C60.424 13.526 73.949 0 90.633 0Z';
/** Non-breaking space after one-letter Polish words (a, i, o, u, w, z), for display only. */
// Also turns a spaced hyphen (" - ", typed in the CMS) into a spaced en dash
export const nb = (s?: string) => (s ?? '').replace(/ - /g, ' – ').replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, '$1$2\u00a0');
