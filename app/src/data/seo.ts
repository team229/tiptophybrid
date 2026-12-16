import overrides from './seo-overrides.json';

type SeoOverride = { title: string; description: string };
const OVERRIDES = overrides as Record<string, SeoOverride>;

/**
 * Apply the hand-tuned SEO title/description for a page. Keyed by page slug
 * (and an explicit key for standalone pages such as 404 that reuse another
 * page's captured metadata). All other SEO fields pass through unchanged.
 */
export function resolveSeo<T extends { title: string; description: string }>(
  seo: T,
  key: string,
): T {
  const o = OVERRIDES[key];
  if (!o) return seo;
  return { ...seo, title: o.title, description: o.description };
}
