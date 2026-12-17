#!/usr/bin/env node
/** Verification for merged duplicate blogs + /service-areas/ + retired city pages. */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'app/dist');
const OUT = '/data/tmp/opencode/tiptophybrid-merge-areas-verify.json';
const ORIGIN = 'https://www.tiptophybrid.com';

const OLD_TO_KEEP = {
  'how-long-do-hybrid-batteries-last': 'how-long-does-a-toyota-hybrid-battery-last',
  'how-long-does-a-hybrid-battery-really-last-signs-its-time-for-replacement': 'how-long-does-a-toyota-hybrid-battery-last',
  'how-to-extend-the-life-of-a-hybrid-car-battery': 'how-to-extend-the-life-of-your-hybrid-battery-and-avoid-expensive-repairs',
  'oem-vs-reconditioned-hybrid-batteries-which-one-should-you-choose': 'new-vs-reconditioned-hybrid-battery-which-one-should-you-choose',
  'hybrid-battery-reconditioning-vs-replacement-which-option-saves-you-more-money': 'new-vs-reconditioned-hybrid-battery-which-one-should-you-choose',
  'toyota-prius-hybrid-battery-replacement-cost-2026': 'hybrid-battery-replacement-cost',
  'where-to-get-affordable-hybrid-battery-replacement-near-you': 'hybrid-battery-replacement-cost',
  'what-is-a-hybrid-transaxle-and-why-does-it-fail': 'what-does-a-hybrid-transaxle-do-when-it-fails',
  'toyota-prius-not-starting-but-dashboard-lights-are-on-common-causes-and-what-to-do': 'why-your-toyota-prius-wont-start-7-hidden-hybrid-issues-explained',
  'can-a-prius-hybrid-battery-be-repaired-instead-of-replaced': 'how-to-tell-if-your-prius-needs-a-new-hybrid-battery-or-just-a-repair',
};
const KEEP = [...new Set(Object.values(OLD_TO_KEEP))];
const RETIRED = ['rollin-heights', 'pinon-hills', 'phelan', 'hunters-ridge', 'sierra-lakes', 'cajon-junction', 'wrightwood', 'nealeys', 'crestline', 'baldy-mesa', 'glen-helen', 'lugo', 'alray', 'helendale', 'muscoy', 'lytle-creek', 'lake-arrowhead', 'oak-hills', 'adelanto', 'etiwanda'];
const RETIRED_FULL = RETIRED.map((s) => `hybrid-vehicle-specialist-${s}-ca`);
const SMALL = ['Rollin Heights', 'Pinon Hills', 'Phelan', 'Hunters Ridge', 'Sierra Lakes', 'Cajon Junction', 'Wrightwood', 'Nealeys', 'Crestline', 'Baldy Mesa', 'Glen Helen', 'Lugo', 'Alray', 'Helendale', 'Muscoy', 'Lytle Creek', 'Lake Arrowhead', 'Oak Hills', 'Adelanto', 'Etiwanda'];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const pages = {};
for (const f of htmlFiles) {
  const rel = path.relative(DIST, f).split(path.sep).join('/');
  const slug = rel.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || 'home';
  pages[slug] = { rel, html: fs.readFileSync(f, 'utf8') };
}
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const report = { pages: htmlFiles.length };

// 1) Old / retired URL audit
{
  const allSlugs = [...Object.keys(OLD_TO_KEEP), ...RETIRED_FULL];
  const rows = [];
  for (const slug of allSlugs) {
    const anchorHits = [];
    const actionHits = [];
    const otherPageUrls = [];
    const ownUrlContexts = [];
    for (const [pageSlug, { rel, html }] of Object.entries(pages)) {
      for (const m of html.matchAll(/<a\b[^>]*\bhref=["']([^"']*)["']/gi)) {
        if (m[1].includes(`/${slug}/`)) anchorHits.push({ page: rel, href: m[1] });
      }
      for (const m of html.matchAll(/\baction=["']([^"']*)["']/gi)) {
        if (m[1].includes(`/${slug}/`)) actionHits.push({ page: rel, action: m[1] });
      }
      for (const m of html.matchAll(new RegExp(`/${slug}/`, 'g'))) {
        const ctx = html.slice(Math.max(0, m.index - 90), m.index).replace(/\s+/g, ' ');
        const own = pageSlug === slug;
        if (own) ownUrlContexts.push(ctx.slice(-90));
        else otherPageUrls.push({ page: rel, ctx: ctx.slice(-70) });
      }
    }
    // allowed own contexts: canonical link and og:url meta
    const ownAllowed = ownUrlContexts.every((ctx) => /rel="canonical" href="https:\/\/www\.tiptophybrid\.com$/.test(ctx) || /property="og:url" content="https:\/\/www\.tiptophybrid\.com$/.test(ctx));
    rows.push({
      url: `/${slug}/`,
      built: !!pages[slug],
      anchorHrefs: anchorHits.length,
      formActions: actionHits.length,
      occurrencesOnOtherPages: otherPageUrls.length,
      ownPageOccurrences: ownUrlContexts.length,
      ownPageOnlyCanonicalOrOg: ownAllowed,
    });
  }
  report.urls = {
    oldBlogCount: Object.keys(OLD_TO_KEEP).length,
    retiredLocationCount: RETIRED_FULL.length,
    rows,
    anchorHrefTotal: rows.reduce((a, r) => a + r.anchorHrefs, 0),
    formActionTotal: rows.reduce((a, r) => a + r.formActions, 0),
    otherPageOccurrenceTotal: rows.reduce((a, r) => a + r.occurrencesOnOtherPages, 0),
    ownPageDisallowed: rows.filter((r) => !r.ownPageOnlyCanonicalOrOg).map((r) => r.url),
    allBuilt: rows.every((r) => r.built),
  };
}

// 2) Sitemap
{
  const sm = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const missingKeep = KEEP.filter((k) => !locs.includes(`${ORIGIN}/${k}/`));
  const oldIncluded = [...Object.keys(OLD_TO_KEEP), ...RETIRED_FULL].filter((s) => locs.some((l) => l.includes(`/${s}/`)));
  report.sitemap = {
    urlCount: locs.length,
    includesAllKeep: missingKeep.length === 0,
    includesServiceAreas: locs.includes(`${ORIGIN}/service-areas/`),
    excludedOldAndRetired: oldIncluded.length === 0,
    oldIncluded,
    excludesOldDuplicateContact: !locs.some((l) => l.includes('get-in-touch-upland-auto-body-car-repair-services')),
  };
}

// 3) Merged KEEP posts
{
  const stats = [];
  for (const keep of KEEP) {
    const html = pages[keep]?.html || '';
    const entryMatch = html.match(/<div class="entry-content content">([\s\S]*?)<\/div>\s*<\/div>\s*<\/article>/i) || html.match(/<div class="entry-content content">([\s\S]*?)<\/article>/i);
    const entry = entryMatch ? entryMatch[1] : '';
    const paras = [...entry.matchAll(/<(?:p|li)\b[^>]*>([\s\S]*?)<\/(?:p|li)>/gi)].map((m) => strip(m[1])).filter(Boolean);
    const dups = [...new Set(paras.filter((p, i) => paras.indexOf(p) !== i))];
    const blogPostingCount = (html.match(/"@type"\s*:\s*"BlogPosting"/g) || []).length;
    const articleCount = (html.match(/"@type"\s*:\s*"Article"/g) || []).length;
    const mergedComments = (entry.match(/merged from \//g) || []).length;
    stats.push({ slug: keep, paragraphs: paras.length, duplicateParagraphs: dups.length, duplicateSample: dups.slice(0, 2), mergedSourceSections: mergedComments, blogPostingCount, articleCount, hasMergedRemarks: entry.includes('merged from /') });
  }
  report.keepPosts = stats;
}

// 4) /service-areas/
{
  const html = pages['service-areas']?.html || '';
  const title = strip((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const desc = strip((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '').replace(/^"|"$/g, '');
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => strip(m[1]));
  const links = [...html.matchAll(/href="(\/hybrid-vehicle-specialist-[^"]+-ca\/)"/g)].map((m) => m[1]);
  const uniq = [...new Set(links)];
  const retiredHrefs = links.filter((l) => RETIRED_FULL.includes(l.replace(/^\/|\/$/g, '')));
  const remainingExpected = Object.keys(pages).filter((s) => s.startsWith('hybrid-vehicle-specialist-') && !RETIRED_FULL.includes(s)).map((s) => `/${s}/`);
  const missing = remainingExpected.filter((u) => !uniq.includes(u));
  const i = html.indexOf('We also serve');
  const smallSection = i >= 0 ? html.slice(i, html.indexOf('</section>', i)) : '';
  const smallText = strip(smallSection);
  const smallMissing = SMALL.filter((name) => !smallText.includes(name));
  const smallHasLinks = /<a\b/i.test(smallSection.replace(/<\/section>[\s\S]*/, ''));
  // JSON-LD in service-areas
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
  const ar = jsonLd.find((x) => x['@type'] === 'AutoRepair');
  const graph = jsonLd.find((x) => Array.isArray(x['@graph']));
  const graphTypes = graph ? graph['@graph'].map((x) => x['@type']) : [];
  report.serviceAreas = {
    built: !!html,
    title,
    titleExact: title === 'Hybrid Repair Service Areas in Southern California | Tip Top Hybrid',
    descriptionLength: desc.length,
    descriptionInRange: desc.length >= 140 && desc.length <= 155,
    h1Count: h1s.length,
    h1: h1s[0] || null,
    firstH2: h2s[0] || null,
    groupHeadings: h2s.slice(0, 5),
    groupsExact: JSON.stringify(h2s.slice(0, 5)) === JSON.stringify(['San Bernardino County', 'Los Angeles County', 'Riverside County', 'Orange County', 'High Desert']),
    hasWeAlsoServe: h2s.includes('We also serve'),
    uniqueCityLinks: uniq.length,
    remainingCityPages: remainingExpected.length,
    missingRemainingCityLinks: missing,
    retiredCityHrefs: retiredHrefs,
    smallCommunitiesListed: SMALL.length - smallMissing.length,
    smallMissing,
    smallSectionHasLinks: smallHasLinks,
    canonical: /rel="canonical" href="https:\/\/www\.tiptophybrid\.com\/service-areas\/"/.test(html),
    jsonLdBlocks: jsonLd.length,
    jsonLdAutoRepairBlocks: jsonLd.filter((x) => x['@type'] === 'AutoRepair').length,
    jsonLdGraphTypes: graphTypes,
    jsonLdHasForbidden: /aggregateRating|"Product"|"LocalBusiness"|"Article"/.test(jsonLd.map((x) => JSON.stringify(x)).join('')),
  };
}

// 5) Footer Service Areas link + city list cleanup
{
  let serviceAreaFooter = 0, uplandFooter = 0, appleValley = 0;
  let servingParas = 0, servingBad = [];
  for (const [slug, { html }] of Object.entries(pages)) {
    if (/href="\/service-areas\/"[^>]*>\s*Service Areas\s*<\/a>/.test(html)) serviceAreaFooter++;
    if (/href="\/hybrid-vehicle-specialist-upland-ca\/"[^>]*>\s*Hybrid Repair in Upland, CA\s*<\/a>/.test(html)) uplandFooter++;
    if (html.includes('/hybrid-vehicle-specialist-apple-valley-ca/')) appleValley++;
    for (const m of html.matchAll(/<p\b[^>]*>\s*Serving\b([\s\S]*?)<\/p>/gi)) {
      servingParas++;
      const body = m[1];
      const anchors = [...body.matchAll(/<a\b[^>]*href="([^"]+)"/gi)].map((x) => x[1]);
      if (anchors.some((h) => RETIRED_FULL.some((r) => h.includes(r)))) servingBad.push({ page: slug, issue: 'retired anchor' });
      if (anchors.length < 40) servingBad.push({ page: slug, issue: `anchor count ${anchors.length}` });
      const txt = strip(body);
      const badName = SMALL.find((n) => new RegExp(`\\b${n}\\b`, 'i').test(txt));
      if (badName) servingBad.push({ page: slug, issue: `retired name ${badName}` });
    }
  }
  report.footerAndLists = {
    pagesWithServiceAreasFooterLink: serviceAreaFooter,
    pagesWithUplandFooterLink: uplandFooter,
    pagesLinkingAppleValley: appleValley,
    servingParagraphs: servingParas,
    servingParagraphIssues: servingBad,
  };
}

fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
const urls = report.urls, sm = report.sitemap, sa = report.serviceAreas, fl = report.footerAndLists;
const fails = [];
if (urls.anchorHrefTotal || urls.formActionTotal || urls.otherPageOccurrenceTotal || urls.ownPageDisallowed.length || !urls.allBuilt) fails.push('urls');
if (!sm.includesAllKeep || !sm.includesServiceAreas || !sm.excludedOldAndRetired || !sm.excludesOldDuplicateContact) fails.push('sitemap');
if (report.keepPosts.some((k) => k.duplicateParagraphs || k.blogPostingCount !== 1 || k.articleCount !== 0 || k.mergedSourceSections < 1)) fails.push('keepPosts');
if (!sa.built || !sa.titleExact || !sa.descriptionInRange || sa.h1Count !== 1 || !sa.groupsExact || !sa.hasWeAlsoServe || sa.missingRemainingCityLinks.length || sa.retiredCityHrefs.length || sa.smallMissing.length || sa.smallSectionHasLinks || !sa.canonical || sa.jsonLdAutoRepairBlocks !== 1 || sa.jsonLdHasForbidden) fails.push('serviceAreas');
if (fl.pagesWithServiceAreasFooterLink !== report.pages || fl.pagesWithUplandFooterLink !== report.pages || fl.servingParagraphIssues.length) fails.push('footerAndLists');
console.log(JSON.stringify({
  pages: report.pages,
  urlsSummary: { oldBlogs: urls.oldBlogCount, retiredLocations: urls.retiredLocationCount, allBuilt: urls.allBuilt, anchorHrefTotal: urls.anchorHrefTotal, formActionTotal: urls.formActionTotal, otherPageOccurrenceTotal: urls.otherPageOccurrenceTotal, ownPageAllowedCanonicalOg: urls.rows.filter((r) => r.ownPageOccurrences === 2 && r.ownPageOnlyCanonicalOrOg).length, ownPageDisallowed: urls.ownPageDisallowed },
  sitemap: sm,
  keepPosts: report.keepPosts,
  serviceAreas: sa,
  footerAndLists: fl,
  fails,
}, null, 2));
process.exit(fails.length ? 1 : 0);
