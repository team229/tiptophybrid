#!/usr/bin/env node
/** Verify all 51 active rewritten location pages (36 new + 15 template): copy length, uniqueness, FAQ schema, links, metadata. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const DIST = path.join(APP, 'dist');
const OUT = '/data/tmp/opencode/tiptophybrid-locations-verify.json';

const USER_ORDER_36 = ['alhambra', 'apple-valley', 'arcade', 'azusa', 'baldwin-park', 'brea', 'chino', 'chinohills', 'claremont', 'colton', 'covina', 'diamond-bar', 'eagle-rock', 'eastvale', 'garden-grove', 'glendora', 'hesperia', 'jurupa-valley', 'la-crescenta', 'la-habra', 'la-puente', 'la-verne', 'loma-linda', 'los-feliz', 'monrovia', 'montclair', 'monterey-park', 'norco', 'pasadena', 'pomona', 'rosemead', 'rowland-heights', 'san-dimas', 'san-gabriel', 'victorville', 'walnut'];
const ORDER15 = ['upland', 'san-bernardino', 'los-angeles', 'fontana', 'corona', 'redlands', 'yorba-linda', 'el-monte', 'whittier', 'west-covina', 'rialto', 'anaheim', 'glendale', 'rancho-cucamonga', 'riverside'];
// The 36 remaining pages are listed first so the CLI word-count table follows the
// user's requested order (alhambra ... walnut); the 15 template pages follow.
const ORDER = [...USER_ORDER_36, ...ORDER15];
const ALL51 = new Set(ORDER.map((s) => `hybrid-vehicle-specialist-${s}-ca`));
const RETIRED = ['rollin-heights', 'pinon-hills', 'phelan', 'hunters-ridge', 'sierra-lakes', 'cajon-junction', 'wrightwood', 'nealeys', 'crestline', 'baldy-mesa', 'glen-helen', 'lugo', 'alray', 'helendale', 'muscoy', 'lytle-creek', 'lake-arrowhead', 'oak-hills', 'adelanto', 'etiwanda'];
const SERVICE_PATHS = ['/toyota-prius-battery-repair-replacement/', '/inverter-water-pump-service/', '/inverter-brake-actuator-repair/', '/hybrid-transaxle-drivetrain-service/', '/high-voltage-system-repair/', '/hybrid-engine-transmission-replacement/'];
const overrides = JSON.parse(fs.readFileSync(path.join(APP, 'src/data/seo-overrides.json'), 'utf8'));

function decode(s) {
  return String(s).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
}
function strip(x) { return decode(String(x).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); }
function topBlocks(s) {
  const tag = /<div\b[^>]*>|<\/div>/gi; let depth = 0, start = -1; const blocks = []; let m;
  while ((m = tag.exec(s))) {
    if (/^<\//.test(m[0])) { depth--; if (depth === 0 && start >= 0) { blocks.push([start, m.index + m[0].length]); start = -1; } }
    else { if (depth === 0) start = m.index; depth++; }
  }
  return blocks;
}
function existsHref(href) {
  const u = href.split(/[?#]/)[0];
  if (!u.startsWith('/')) return false;
  if (u === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  if (u.endsWith('/')) return fs.existsSync(path.join(DIST, u, 'index.html'));
  return fs.existsSync(path.join(DIST, u));
}
function words(t) { return t.split(/\s+/).filter(Boolean).length; }
function shingles(text, n = 5) {
  const w = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const set = new Set();
  for (let i = 0; i + n <= w.length; i++) set.add(w.slice(i, i + n).join(' '));
  return set;
}
function jaccard(a, b) { let inter = 0; for (const x of a) if (b.has(x)) inter++; return inter / (a.size + b.size - inter); }

const report = { pages: [], pageCount: ORDER.length, userOrder36: USER_ORDER_36, template15: ORDER15, duplicates: {}, similarity: {}, failures: [] };
const pagesData = {};
for (const slugShort of ORDER) {
  const slug = `hybrid-vehicle-specialist-${slugShort}-ca`;
  const city = (overrides[slug]?.title || '').replace(/ Hybrid Battery Repair \|.*$/, '');
  const file = path.join(DIST, slug, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const rec = { slug, url: `/${slug}/`, city };
  // metadata / headings
  rec.title = strip((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
  rec.titleKept = rec.title === (overrides[slug]?.title || '');
  rec.description = strip((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '').replace(/^"|"$/g, '');
  rec.descriptionKept = rec.description === (overrides[slug]?.description || '');
  const heads = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ pos: m.index, level: Number(m[1]), text: strip(m[2]) }));
  const h1s = heads.filter((h) => h.level === 1);
  rec.h1Count = h1s.length;
  rec.h1 = h1s[0]?.text || '';
  rec.h1Exact = h1s.length === 1 && rec.h1 === `Hybrid Battery Repair & Replacement in ${city}, CA`;
  const afterH1 = h1s.length ? heads.find((h) => h.pos > h1s[0].pos) : null;
  rec.firstHeadingAfterH1Level = afterH1?.level || null;
  // content sections
  const csStartTag = html.match(/<div id="cs-content"[^>]*>/i);
  let cs = '';
  if (csStartTag) {
    const start = csStartTag.index + csStartTag[0].length;
    const blocks = topBlocks(html.slice(start));
    if (blocks.length) cs = html.slice(start, start + blocks[blocks.length - 1][1]);
    rec.csTopBlocks = blocks.length;
  }
  const blocks = topBlocks(cs);
  const hero = blocks[0] ? cs.slice(blocks[0][0], blocks[0][1]) : '';
  const bodySec = blocks[1] ? cs.slice(blocks[1][0], blocks[1][1]) : '';
  const servingMatch = bodySec.match(/<p\b[^>]*>\s*Serving\b[\s\S]*?<\/p>/i);
  rec.servingPreserved = !!servingMatch;
  if (servingMatch) {
    // compare with the city list in the pre-rewrite fragment at HEAD
    const headFrag = execFileSync('git', ['-C', ROOT, 'show', `HEAD:app/src/content/${slug}.html`], { encoding: 'utf8' });
    const headServing = (headFrag.match(/<p\b[^>]*>\s*Serving\b[\s\S]*?<\/p>/i)?.[0] || '').replace(/Chinohills/g, 'Chino Hills');
    const normalizedServing = servingMatch[0].replace(/Chinohills/g, 'Chino Hills');
    rec.cityListExactVsHead = normalizedServing === headServing || normalizedServing.replace(/__ASSET_BASE__/g, '') === headServing.replace(/__ASSET_BASE__/g, '');
    rec.cityListLinks = (servingMatch[0].match(/<a\b/g) || []).length;
    rec.cityListHasRetired = RETIRED.some((s) => servingMatch[0].includes(`hybrid-vehicle-specialist-${s}-ca/`));
  }
  const bodyNoCity = bodySec.replace(/<p\b[^>]*>\s*Serving\b[\s\S]*?<\/p>/i, '');
  const newCopyText = strip(bodyNoCity);
  const totalArticleText = strip(cs);
  rec.newCopyWords = words(newCopyText);
  rec.totalArticleWords = words(totalArticleText);
  // required H2s
  const h2s = [...bodySec.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => strip(m[1]));
  const requiredH2 = [
    `Hybrid Repair for ${city} Drivers`,
    `Getting to Our Upland Shop from ${city}`,
    `Hybrid Problems We See from ${city} Drivers`,
    `Services for ${city} Hybrid Owners`,
    `Popular Hybrids We Service in ${city}`,
    `Frequently Asked Questions for ${city} Hybrid Owners`,
    `Book Hybrid Service for Your ${city} Vehicle`,
    'Nearby Cities We Also Serve',
  ];
  rec.h2Present = requiredH2.every((h) => h2s.includes(h));
  rec.missingH2 = requiredH2.filter((h) => !h2s.includes(h));
  // service links / CTA / nearby links
  const anchors = [...bodySec.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: (m[1].match(/href="([^"]*)"/i) || [])[1] || '', text: strip(m[2]) }));
  rec.serviceLinksPresent = SERVICE_PATHS.filter((p) => anchors.some((a) => a.href === p));
  rec.hasFreeEstimateLink = anchors.some((a) => a.href === '/free-estimate/');
  rec.hasPhoneLink = anchors.some((a) => a.href === 'tel:+19092387028') && bodySec.includes('(909) 238-7028');
  const nearbyIdx = bodySec.indexOf('Nearby Cities We Also Serve');
  const nearbyHrefs = nearbyIdx >= 0 ? [...bodySec.slice(nearbyIdx).matchAll(/href="(\/hybrid-vehicle-specialist-[^"]+-ca\/)"/gi)].map((m) => m[1].replace(/^\/|\/$/g, '')) : [];
  rec.nearbyLinks = nearbyHrefs;
  rec.nearbyCountOk = nearbyHrefs.length >= 2 && nearbyHrefs.length <= 3;
  rec.nearbyAllFrom51 = nearbyHrefs.every((s) => ALL51.has(s));
  rec.nearbyNoSelf = !nearbyHrefs.includes(slug);
  rec.nearbyTargetsExist = nearbyHrefs.every((s) => fs.existsSync(path.join(DIST, s, 'index.html')));
  // all internal links on the page exist; retired/old links absent
  const allHrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)].map((m) => m[1]);
  const internal = allHrefs.filter((h) => h.startsWith('/') && !h.startsWith('//'));
  rec.brokenInternalLinks = [...new Set(internal.filter((h) => !existsHref(h)))];
  rec.retiredOrOldLinks = allHrefs.filter((h) => RETIRED.some((s) => h.includes(`hybrid-vehicle-specialist-${s}-ca/`)));
  // JSON-LD
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  rec.jsonLdBlocks = ldBlocks.length;
  const parsed = []; let parseErrors = 0;
  for (const b of ldBlocks) { try { parsed.push(JSON.parse(b)); } catch { parseErrors++; } }
  rec.jsonLdParseErrors = parseErrors;
  const types = [];
  const walk = (x) => { if (Array.isArray(x)) return x.forEach(walk); if (!x || typeof x !== 'object') return; const t = x['@type']; if (t) types.push(...(Array.isArray(t) ? t : [t])); Object.values(x).forEach(walk); };
  parsed.forEach(walk);
  rec.autoRepairBlocks = types.filter((t) => t === 'AutoRepair').length;
  rec.hasForbiddenSchema = types.some((t) => ['Product', 'LocalBusiness', 'Article', 'Review', 'AggregateRating'].includes(t)) || ldBlocks.some((b) => /"aggregateRating"|"review"\s*:/.test(b));
  // visible FAQ + FAQPage exact match
  const faqStart = bodySec.indexOf('<h2 class="mt-10 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Frequently Asked Questions for');
  const faqEnd = bodySec.indexOf('<h2 class="mt-10', faqStart + 10);
  const faqSection = faqStart >= 0 ? bodySec.slice(faqStart, faqEnd >= 0 ? faqEnd : undefined) : '';
  const visibleFaq = [...faqSection.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => ({ q: strip(m[1]), a: strip(m[2]) }));
  let schemaFaq = null;
  const findFaq = (x) => { if (Array.isArray(x)) return x.forEach(findFaq); if (!x || typeof x !== 'object') return; if (x['@type'] === 'FAQPage') schemaFaq = x; Object.values(x).forEach(findFaq); };
  parsed.forEach(findFaq);
  const schemaPairs = schemaFaq ? (Array.isArray(schemaFaq.mainEntity) ? schemaFaq.mainEntity : [schemaFaq.mainEntity]).filter((q) => q && q['@type'] === 'Question').map((q) => ({ q: q.name, a: q.acceptedAnswer?.text })) : [];
  rec.visibleFaqCount = visibleFaq.length;
  rec.faqPagePresent = !!schemaFaq;
  rec.faqSchemaCount = schemaPairs.length;
  rec.faqExactMatch = visibleFaq.length === 3 && schemaPairs.length === 3 && visibleFaq.every((v, i) => v.q === schemaPairs[i].q && v.a === schemaPairs[i].a);
  // paragraphs for uniqueness
  const paras = [...bodyNoCity.matchAll(/<(p|li|h3)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => strip(m[2])).filter(Boolean);
  rec.paragraphCount = paras.length;
  rec.withinPageDuplicateParagraphs = [...new Set(paras.filter((p, i) => paras.indexOf(p) !== i))].length;
  const allParasHtml = bodySec + hero;
  rec.copyParagraphs = paras;
  pagesData[slug] = { text: newCopyText, paras, rec };
  report.pages.push(rec);
}
// duplicate paragraphs across pages (new copy, excludes preserved hero/city list)
const paragraphMap = new Map();
for (const slug of ORDER) {
  const key = `hybrid-vehicle-specialist-${slug}-ca`;
  for (const p of pagesData[key].paras) {
    if (!paragraphMap.has(p)) paragraphMap.set(p, new Set());
    paragraphMap.get(p).add(key);
  }
}
const dupParas = [...paragraphMap.entries()].filter(([, set]) => set.size > 1);
report.duplicates = { identicalParagraphsAcrossPages: dupParas.length, samples: dupParas.slice(0, 3).map(([p]) => p.slice(0, 120)) };
// pairwise shingle Jaccard on new body copy
const sh = {};
for (const slug of ORDER) sh[slug] = shingles(pagesData[`hybrid-vehicle-specialist-${slug}-ca`].text, 5);
const sims = [];
for (let i = 0; i < ORDER.length; i++) for (let j = i + 1; j < ORDER.length; j++) {
  sims.push({ a: ORDER[i], b: ORDER[j], jaccard: jaccard(sh[ORDER[i]], sh[ORDER[j]]) });
}
sims.sort((x, y) => x.jaccard - y.jaccard);
report.similarity = {
  metric: '5-word shingle Jaccard on new body copy (excluding preserved hero/feature boxes and city list)',
  min: sims[0], max: sims[sims.length - 1], avg: sims.reduce((a, x) => a + x.jaccard, 0) / sims.length,
  sortedTop5: sims.slice(-5).reverse(), sortedBottom3: sims.slice(0, 3), pairs: sims.length,
};
// failures
const failures = [];
for (const r of report.pages) {
  const bad = [];
  if (!r.titleKept) bad.push('title changed');
  if (!r.descriptionKept) bad.push('description changed');
  if (!r.h1Exact) bad.push('H1');
  if (r.firstHeadingAfterH1Level !== 2) bad.push('heading order');
  if (!(r.newCopyWords >= 700 && r.newCopyWords <= 1000)) bad.push('new copy words ' + r.newCopyWords);
  if (!(r.totalArticleWords >= 700 && r.totalArticleWords <= 1000)) bad.push('total article words ' + r.totalArticleWords);
  if (!r.h2Present) bad.push('missing H2 ' + r.missingH2.join('; '));
  if (r.serviceLinksPresent.length !== 6) bad.push('service links ' + r.serviceLinksPresent.length);
  if (!r.hasFreeEstimateLink || !r.hasPhoneLink) bad.push('CTA links');
  if (!r.nearbyCountOk || !r.nearbyAllFrom51 || !r.nearbyNoSelf || !r.nearbyTargetsExist) bad.push('nearby links');
  if (r.brokenInternalLinks.length) bad.push('broken links ' + r.brokenInternalLinks.join(','));
  if (r.retiredOrOldLinks.length) bad.push('retired/old links');
  if (r.jsonLdParseErrors) bad.push('JSON-LD parse');
  if (r.autoRepairBlocks !== 1 || r.hasForbiddenSchema) bad.push('schema');
  if (!r.faqPagePresent || r.faqSchemaCount !== 3 || !r.faqExactMatch) bad.push('FAQPage mismatch');
  if (!r.servingPreserved || !r.cityListExactVsHead || r.cityListHasRetired) bad.push('city list');
  if (r.withinPageDuplicateParagraphs) bad.push('within-page duplicate paragraphs');
  if (bad.length) failures.push({ slug: r.slug, issues: bad });
}
if (dupParas.length) failures.push({ issue: 'identical paragraphs across pages', count: dupParas.length });
if (report.similarity.max.jaccard >= 0.30) failures.push({ issue: 'max pairwise similarity >=30%', value: report.similarity.max });
report.failures = failures;
fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(JSON.stringify({
  pages: ORDER.map((s, i) => { const r = report.pages.find((p) => p.slug === `hybrid-vehicle-specialist-${s}-ca`); return `${i + 1}. ${r.slug}: newCopy=${r.newCopyWords} totalArticle=${r.totalArticleWords}`; }),
  duplicates: report.duplicates,
  similarity: { metric: report.similarity.metric, min: report.similarity.min, max: report.similarity.max, avgPct: +(report.similarity.avg * 100).toFixed(2), maxPct: +(report.similarity.max.jaccard * 100).toFixed(2), minPct: +(report.similarity.min.jaccard * 100).toFixed(2) },
  faqExactAll: report.pages.every((r) => r.faqExactMatch),
  autoRepairOneAll: report.pages.every((r) => r.autoRepairBlocks === 1),
  h1All: report.pages.every((r) => r.h1Exact),
  linksOkAll: report.pages.every((r) => r.serviceLinksPresent.length === 6 && r.hasFreeEstimateLink && r.hasPhoneLink && r.nearbyCountOk && r.nearbyAllFrom51 && r.nearbyNoSelf && r.nearbyTargetsExist && !r.brokenInternalLinks.length && !r.retiredOrOldLinks.length),
  cityListPreservedAll: report.pages.every((r) => r.cityListExactVsHead),
  failures,
}, null, 2));
process.exit(failures.length ? 1 : 0);
