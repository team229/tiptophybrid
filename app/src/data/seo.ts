import overrides from './seo-overrides.json';

type SeoOverride = { title: string; description: string };
const OVERRIDES = overrides as Record<string, SeoOverride>;

/**
 * Apply the hand-tuned SEO title/description for a page. Keyed by page slug
 * (and an explicit key for standalone pages such as 404 that reuse another
 * page's captured metadata). All other SEO fields pass through unchanged.
 */
const ORIGIN = 'https://www.tiptophybrid.com';
const BLOG_PAGE_COUNT = 7;

function blogPageUrl(page: number): string {
  return page <= 1 ? `${ORIGIN}/blogs/` : `${ORIGIN}/blogs/page/${page}/`;
}

export function resolveSeo<T extends { title: string; description: string; next?: string; prev?: string }>(
  seo: T,
  key: string,
): T {
  const o = OVERRIDES[key];
  let resolved: T = o ? { ...seo, title: o.title, description: o.description } : seo;
  // Normalize blog pagination rel=next/prev (captured values had page 7 prev -> page 5
  // and no next link on page 6).
  if (key === 'blogs' || /^blogs__page__\d+$/.test(key)) {
    const page = key === 'blogs' ? 1 : Number(key.split('__page__')[1]);
    resolved = {
      ...resolved,
      prev: page > 1 ? blogPageUrl(page - 1) : '',
      next: page < BLOG_PAGE_COUNT ? blogPageUrl(page + 1) : '',
    };
  }
  return resolved;
}
