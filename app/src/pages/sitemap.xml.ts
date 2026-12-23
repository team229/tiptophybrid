import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PAGES, type PageData } from '../data/pages';
import { MERGED_BLOG_REDIRECTS, RETIRED_LOCATION_PAGE_SLUGS, CONSOLIDATED_PAGE_REDIRECTS } from '../data/redirects';

const ORIGIN = 'https://www.tiptophybrid.com';
/** Commit immediately before the recent speed/SEO/image work (WebP + SEO + merges). */
const RECENT_SEO_BASELINE = process.env.SITEMAP_BASELINE_COMMIT || '93b0c13';

const cwd = process.cwd();
const APP_ROOT = fs.existsSync(path.join(cwd, 'src/pages/sitemap.xml.ts'))
  ? cwd
  : path.join(cwd, 'app');
const REPO_ROOT = path.dirname(APP_ROOT);

/** Format a Date as YYYY-MM-DDThh:mm:ss+00:00 (UTC, whole seconds). */
function formatUtc(date: Date): string {
  return date.toISOString().replace(/\.\d{3}Z$/, '+00:00');
}

function gitOutput(args: string[]): string | null {
  try {
    return execFileSync('git', ['-C', REPO_ROOT, ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

/**
 * Files that render into every page (layout, header/footer, global SEO/schema
 * data). If any changed since the baseline, every page was modified by the
 * recent work and gets the recent-work timestamp.
 */
const SHARED_RENDER_FILES = [
  'app/src/layouts/BaseLayout.astro',
  'app/src/components/Header.tsx',
  'app/src/components/Footer.tsx',
  'app/src/components/LeadForm.astro',
  'app/src/components/landing/LandingHeader.tsx',
  'app/src/components/landing/LandingFooter.astro',
  'app/src/components/landing/MobileCtaBar.astro',
  'app/src/data/pages.json',
  'app/src/data/seo-overrides.json',
  'app/src/data/schema.ts',
  'app/src/data/site.ts',
  'app/src/data/redirects.ts',
  'app/src/data/legal.ts',
  'app/src/data/head-parts.json',
  'app/src/data/content.ts',
  'app/src/styles/global.css',
];

/** Extra page-specific sources for pages rendered by components or static routes. */
const COMPONENT_FILES: Record<string, string[]> = {
  'about-us': ['app/src/components/AboutPage.astro'],
  contact: ['app/src/components/ContactPage.astro', 'app/src/components/ContactForm.tsx'],
  testimonials: ['app/src/components/TestimonialsPage.astro'],
  'toyota-prius-battery-repair-replacement': ['app/src/components/ServicePage.astro', 'app/src/data/services.ts'],
  'inverter-water-pump-service': ['app/src/components/ServicePage.astro', 'app/src/data/services.ts'],
  'inverter-brake-actuator-repair': ['app/src/components/ServicePage.astro', 'app/src/data/services.ts'],
  'hybrid-transaxle-drivetrain-service': ['app/src/components/ServicePage.astro', 'app/src/data/services.ts'],
  'high-voltage-system-repair': ['app/src/components/ServicePage.astro', 'app/src/data/services.ts'],
  'hybrid-engine-transmission-replacement': ['app/src/components/ServicePage.astro', 'app/src/data/services.ts'],
  'privacy-policy': ['app/src/pages/privacy-policy.astro'],
  terms: ['app/src/pages/terms.astro'],
  'service-areas': ['app/src/pages/service-areas.astro', 'app/src/data/service-areas.ts'],
  'author-jacob-hilo': ['app/src/pages/author/jacob-hilo.astro'],
};

function pageSourceFiles(page: PageData | undefined, slug: string): string[] {
  const rels: string[] = [];
  if (page?.fragment) rels.push(`app/src/${page.fragment}`);
  for (const rel of COMPONENT_FILES[slug] || []) rels.push(rel);
  return [...new Set(rels)];
}

/** Snapshot of source changes since the pre-SEO baseline. */
function getChangedFiles(): Set<string> | null {
  const out = gitOutput(['diff', '--name-only', `${RECENT_SEO_BASELINE}..HEAD`, '--', 'app/src']);
  if (out === null) return null;
  return new Set(out.split(/\r?\n/).filter(Boolean));
}

/**
 * Recent-work pages use the timestamp of the latest commit (a real current UTC
 * time on the day the work landed). For a build from an unchanged commit this
 * is stable across rebuilds. Falls back to build time only if git is absent.
 */
function getRecentSeoLastmod(): string {
  const raw = gitOutput(['log', '-1', '--format=%cI', 'HEAD']);
  const parsed = raw ? new Date(raw) : new Date();
  return formatUtc(Number.isNaN(parsed.getTime()) ? new Date() : parsed);
}

export const GET: APIRoute = () => {
  const EXCLUDED_SLUGS = new Set([
    'get-in-touch-upland-auto-body-car-repair-services',
    ...Object.keys(MERGED_BLOG_REDIRECTS),
    ...RETIRED_LOCATION_PAGE_SLUGS,
    ...Object.keys(CONSOLIDATED_PAGE_REDIRECTS),
  ]);

  const changedFiles = getChangedFiles();
  const recentSeoLastmod = getRecentSeoLastmod();
  const allPagesChanged =
    changedFiles === null || SHARED_RENDER_FILES.some((rel) => changedFiles.has(rel));

  const recentlyChanged = (page: PageData | undefined, slug: string): boolean => {
    if (allPagesChanged) return true;
    return pageSourceFiles(page, slug).some((rel) => changedFiles?.has(rel));
  };

  const lastmodFor = (page: PageData | undefined, slug: string): string => {
    if (recentlyChanged(page, slug)) return recentSeoLastmod;
    const files = pageSourceFiles(page, slug)
      .map((rel) => path.join(REPO_ROOT, rel))
      .filter((abs) => fs.existsSync(abs));
    if (files.length === 0) return recentSeoLastmod;
    const mtimeMs = Math.max(...files.map((abs) => fs.statSync(abs).mtimeMs));
    return formatUtc(new Date(mtimeMs));
  };

  const urls = PAGES.filter((p) => !EXCLUDED_SLUGS.has(p.slug)).map((p) => ({
    loc: p.url,
    lastmod: lastmodFor(p, p.slug),
  }));

  // Hand-written pages that are not part of the captured WordPress sitemap.
  for (const [slug, loc] of [
    ['privacy-policy', `${ORIGIN}/privacy-policy/`],
    ['terms', `${ORIGIN}/terms/`],
    ['service-areas', `${ORIGIN}/service-areas/`],
    ['author-jacob-hilo', `${ORIGIN}/author/jacob-hilo/`],
  ] as const) {
    urls.push({ loc, lastmod: lastmodFor(undefined, slug) });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `	<url>
		<loc>${u.loc}</loc>
		<lastmod>${u.lastmod}</lastmod>
	</url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

export const prerender = true;
