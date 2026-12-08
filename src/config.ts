export const SITE = {
  name: 'bickhofe.de',
  owner: 'Peter Bickhofe',
  claim: 'design in motion_',
  description:
    'Peter Bickhofe – Art Director & Game Developer aus Köln. Design, Games, VR/AR, Motion Design und interaktive Installationen.',
  email: 'peter@bickhofe.de',
  social: [
    { label: 'instagram', href: 'https://www.instagram.com/bickhofe/' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/peterbickhofe/' },
  ],
};

/** Kategorien wie in der Navigation der alten Seite. Reihenfolge = Reihenfolge im Menü. */
export const CATEGORIES = [
  { slug: 'visuals', label: 'visuals' },
  { slug: 'motion', label: 'motion' },
  { slug: 'games', label: 'games' },
  { slug: 'web', label: 'web' },
  { slug: 'installationen', label: 'installationen' },
  { slug: 'vr-ar', label: 'vr / ar' },
] as const;
export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export const categoryLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

/**
 * Videos liegen nicht im Repo, weil sie zu groß sind (bis 231 MB).
 * Sie liegen auf dem Server im Ordner /videos/ mit derselben Struktur wie früher in
 * wp-content/uploads, z. B. /videos/2025/05/out.mp4.
 * In den Projekten stehen noch die alten URLs; videoUrl() schreibt sie auf VIDEO_BASE um.
 */
const LEGACY_PREFIX = 'https://bickhofe.de/wp-content/uploads/';
const VIDEO_BASE = '/videos/';

export function videoUrl(src: string): string {
  return src.startsWith(LEGACY_PREFIX) ? VIDEO_BASE + src.slice(LEGACY_PREFIX.length) : src;
}

export const HERO_VIDEO = LEGACY_PREFIX + '2025/05/out.mp4';
