import type { PageData, SeoData } from './pages';
import { SITE } from './site';

const HOME_AUTOREPAIR_ID = 'https://www.tiptophybrid.com/#autorepair';
const LOGO_URL = 'https://www.tiptophybrid.com/wp-content/uploads/2025/05/Tip-Top-Hybrid-Logo-White.png';

function collectImageUrls(node: unknown, out: string[] = []): string[] {
  if (Array.isArray(node)) {
    for (const n of node) collectImageUrls(n, out);
  } else if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (o['@type'] === 'ImageObject') {
      const u = (o.contentUrl || o.url) as string | undefined;
      if (typeof u === 'string' && u.includes('/wp-content/uploads/')) out.push(u);
    }
    for (const v of Object.values(o)) collectImageUrls(v, out);
  }
  return out;
}

function plain(s: string): string {
  return s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/** BlogPosting JSON-LD for every blog post (64 pages), built from real page data. */
export function buildBlogPosting(page: PageData, seo: SeoData) {
  const urls = [...new Set(collectImageUrls(page.jsonld))];
  const image = urls[0] || seo.ogImage || LOGO_URL;
  const headline = plain(page.headings?.[0] || seo.title.replace(/\s*\|\s*Tip Top(?: Hybrid)?\s*$/i, ''));
  const datePublished = seo.published;
  const dateModified = seo.modified || seo.published;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description: seo.description,
    image,
    datePublished,
    dateModified,
    author: { '@type': 'Organization', name: 'Tip Top Hybrid', url: SITE.origin + '/' },
    publisher: {
      '@type': 'Organization',
      name: 'Tip Top Hybrid',
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': page.url },
  };
}

export { HOME_AUTOREPAIR_ID, LOGO_URL };
