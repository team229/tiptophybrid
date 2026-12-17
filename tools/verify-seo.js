#!/usr/bin/env node
/** Static verification for Parts A-D (speed, titles/headings, internal links, schema). */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const DIST = path.join(APP, 'dist');
const PUBLIC = path.join(APP, 'public');
const OUT = '/data/tmp/opencode/tiptophybrid-seo-verify.json';

const SERVICE_SLUGS = [
  'toyota-prius-battery-repair-replacement',
  'inverter-water-pump-service',
  'inverter-brake-actuator-repair',
  'hybrid-transaxle-drivetrain-service',
  'high-voltage-system-repair',
  'hybrid-engine-transmission-replacement',
];
const OTHER_NON_BLOG = new Set([
  'home', 'contact', 'free-estimate', 'testimonials', 'about-us',
  'get-in-touch-upland-auto-body-car-repair-services',
]);
const OLD_BLOG_REDIRECTS = {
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
const pagesJson = JSON.parse(fs.readFileSync(path.join(APP, 'src/data/pages.json'), 'utf8'));
const BLOG_SLUGS = pagesJson
  .filter((p) => !OTHER_NON_BLOG.has(p.slug) && !SERVICE_SLUGS.includes(p.slug) && !p.slug.startsWith('hybrid-vehicle-specialist-') && !p.slug.startsWith('blogs'))
  .map((p) => p.slug);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const strip = (s) => decode(String(s).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const slugOf = (rel) => rel.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || 'home';
const hasType = (x, name) => x && typeof x === 'object' && (x['@type'] === name || (Array.isArray(x['@type']) && x['@type'].includes(name)));
const distExists = (href) => {
  const u = href.replace(/^https?:\/\/(?:www\.)?tiptophybrid\.com/, '').split(/[?#]/)[0];
  if (!u.startsWith('/')) return false;
  if (u.endsWith('/')) return fs.existsSync(path.join(DIST, u, 'index.html'));
  return fs.existsSync(path.join(DIST, u));
};

const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html')).sort();
const pages = {};
for (const f of htmlFiles) {
  const rel = path.relative(DIST, f).split(path.sep).join('/');
  pages[slugOf(rel)] = { rel, html: fs.readFileSync(f, 'utf8') };
}
const report = { pages: htmlFiles.length, A: {}, B: {}, C: {}, D: {}, prior: {} };

/* ---------------- A: speed ---------------- */
{
  const noDefer = [], exempt = new Set(), proto = [], badIframes = [];
  let iframes = 0, deferred = 0;
  for (const [slug, { rel, html }] of Object.entries(pages)) {
    for (const m of html.matchAll(/<script\b[^>]*>/gi)) {
      const tag = m[0]; const sm = tag.match(/\bsrc=["']([^"']+)/i); if (!sm) continue;
      const src = sm[1]; const low = src.toLowerCase();
      const isExempt = low.includes('jquery.min.js') || low.includes('jquery-migrate') || low.includes('googletagmanager.com');
      const hasDefer = /\bdefer\b/i.test(tag);
      if (isExempt) exempt.add(src);
      else if (!hasDefer) noDefer.push({ slug, src });
      else deferred++;
    }
    for (const m of rel.matchAll(/\.html$/g) ? html.matchAll(/(?:src|href)=["'](\/\/[^"']+)/gi) : []) proto.push({ slug, url: m[1] });
    for (const m of html.matchAll(/<iframe\b[^>]*google\.com\/maps[^>]*>/gi)) {
      iframes++;
      if (!/loading="lazy"/i.test(m[0]) || !/title="Tip Top Hybrid location map"/i.test(m[0])) badIframes.push({ slug, tag: m[0].slice(0, 160) });
    }
  }
  const cssFiles = walk(PUBLIC).filter((f) => /\.(css|js)$/i.test(f));
  const codeLines = (f) => fs.readFileSync(f, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('//'));
  const looksUnminified = (f) => {
    const lines = codeLines(f);
    if (lines.length <= 1) return false;
    const avg = lines.reduce((a, l) => a + l.length, 0) / lines.length;
    // Minified code can contain a long template literal with a few wrapped
    // lines (e.g. lucide.js help text); average line length still stays huge.
    return avg < 200;
  };
  const notMin = cssFiles.filter((f) => !/\.min\.(css|js)$/i.test(f) && looksUnminified(f)).map((f) => path.relative(PUBLIC, f));
  const fontCss = walk(path.join(PUBLIC, 'wp-content')).filter((f) => /\.css$/i.test(f));
  const faceMissing = [];
  for (const f of fontCss) {
    const s = fs.readFileSync(f, 'utf8');
    const faces = s.match(/@font-face\s*\{[^}]*\}/gi) || [];
    const missing = faces.filter((x) => !/font-display\s*:/i.test(x)).length;
    if (missing) faceMissing.push({ file: path.relative(PUBLIC, f), missing, total: faces.length });
  }
  report.A = {
    scriptsMissingDefer: noDefer.length, noDeferExamples: noDefer.slice(0, 5), deferredScriptOccurrences: deferred,
    exemptScripts: [...exempt], protocolRelativeLinks: proto.length, mapsIframes: iframes, badMapIframes: badIframes.length,
    unminifiedMultiLineAssets: notMin, fontFacesMissingFontDisplay: faceMissing,
  };
}

/* ---------------- B: titles, descriptions, headings ---------------- */
{
  const titles = new Map(), descs = new Map();
  const longTitles = [], badBrand = [], descRange = [], descNoCta = [], h1Issues = [], headingOrder = [], paginationIssues = [], locH1Issues = [], blogH1Issues = [], oemIssues = [];
  let titleBrandHybrid = 0, titleBrandShort = 0;
  for (const [slug, { html }] of Object.entries(pages)) {
    const tm = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i); const title = tm ? strip(tm[1]) : '';
    const dm = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i); const desc = dm ? decode(dm[1]).trim() : '';
    if (title.length > 60 && slug !== 'service-areas') longTitles.push({ slug, len: title.length, title });
    titles.set(title, [...(titles.get(title) || []), slug]);
    descs.set(desc, [...(descs.get(desc) || []), slug]);
    if (/\|\s*Tip Top Hybrid$/.test(title)) titleBrandHybrid++;
    else if (/\|\s*Tip Top$/.test(title)) titleBrandShort++;
    else badBrand.push({ slug, title });
    if (desc.length < 140 || desc.length > 155) descRange.push({ slug, len: desc.length, desc });
    if (!/\b(call|contact|book|schedule|request|get a free|get your|visit|trust)\b/i.test(desc)) descNoCta.push({ slug, desc });
    if (slug === 'blogs' || /^blogs\/page\/\d+$/.test(slug)) {
      const pageN = slug === 'blogs' ? 1 : Number(slug.split('/').pop());
      const expT = pageN === 1 ? 'Hybrid Car Repair Blog | Tip Top Hybrid' : `Hybrid Car Repair Blog - Page ${pageN} | Tip Top Hybrid`;
      if (title !== expT) paginationIssues.push({ slug, issue: 'title', title, expT });
      if (pageN > 1 && !desc.includes(`Page ${pageN}`)) paginationIssues.push({ slug, issue: 'description missing Page N' });
    }
    const heads = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ pos: m.index, level: Number(m[1]), text: strip(m[2]) }));
    const h1s = heads.filter((h) => h.level === 1);
    if (h1s.length !== 1) h1Issues.push({ slug, count: h1s.length, texts: h1s.map((h) => h.text) });
    if (slug === 'blogs' || /^blogs\/page\/\d+$/.test(slug)) {
      const pageN = slug === 'blogs' ? 1 : Number(slug.split('/').pop());
      const exp = 'Hybrid Car Repair & Maintenance Blog' + (pageN > 1 ? ` - Page ${pageN}` : '');
      if (h1s.length !== 1 || h1s[0].text !== exp) blogH1Issues.push({ slug, got: h1s.map((h) => h.text), exp });
    }
    if (slug.startsWith('hybrid-vehicle-specialist-')) {
      const exp = /^Hybrid Battery Repair & Replacement in .+, CA$/;
      if (h1s.length !== 1 || !exp.test(h1s[0].text)) locH1Issues.push({ slug, h1: h1s.map((h) => h.text) });
    }
    if (slug === 'oem-vs-reconditioned-hybrid-batteries-which-one-should-you-choose' && h1s.length !== 1) oemIssues.push(h1s.length);
    if (h1s.length) {
      const after = heads.filter((h) => h.pos > h1s[0].pos);
      if (after.length && after[0].level !== 2) headingOrder.push({ slug, firstLevel: after[0].level, text: after[0].text });
    }
  }
  report.B = {
    titlesCount: titles.size, titleDuplicates: [...titles.entries()].filter(([, v]) => v.length > 1).length,
    titlesOver60: longTitles.length, titlesEndingBrandHybrid: titleBrandHybrid, titlesEndingBrandShort: titleBrandShort, titlesWithoutBrand: badBrand.length,
    descriptionsCount: descs.size, descriptionDuplicates: [...descs.entries()].filter(([, v]) => v.length > 1).length,
    descriptionsOutOfRange: descRange.length, descriptionsWithoutCta: descNoCta.length,
    h1CountIssues: h1Issues, headingOrderIssues: headingOrder, paginationIssues, locationH1Issues: locH1Issues, blogH1Issues, oemMultiH1: oemIssues,
    samples: { range: descRange.slice(0, 3), longTitles: longTitles.slice(0, 3), noCta: descNoCta.slice(0, 3) },
  };
}

/* ---------------- C: internal links ---------------- */
{
  const blogIssues = [], serviceIssues = [], generic = [], emptyAnchors = [], imageLinksNoAlt = [], linkedImgsMissingAlt = [];
  let blogServiceLinks = 0, blogFreeLinks = 0, relatedLinks = 0, totalAnchors = 0;
  const GENERIC = new Set(['read more', 'learn more', 'click here', 'read more...', 'learn more...', 'read more →', 'learn more →', 'click here!', 'read more »', 'learn more »']);
  for (const b of BLOG_SLUGS) {
    const html = pages[b]?.html || '';
    const m = html.match(/<div class="hybrid-internal-links"[^>]*>([\s\S]*?)<\/div>/i);
    if (!m) { blogIssues.push({ slug: b, issue: 'no internal-links block' }); continue; }
    const hrefs = [...m[1].matchAll(/href="([^"]+)"/g)].map((x) => x[1]);
    const svc = hrefs.filter((h) => SERVICE_SLUGS.includes(h.replace(/^\/|\/$/g, '')));
    const free = hrefs.filter((h) => h === '/free-estimate/');
    blogServiceLinks += svc.length; blogFreeLinks += free.length;
    if (svc.length < 1 || svc.length > 2 || free.length !== 1) blogIssues.push({ slug: b, hrefs });
    for (const h of hrefs) if (!distExists(h)) blogIssues.push({ slug: b, issue: 'broken link ' + h });
  }
  for (const s of SERVICE_SLUGS) {
    const html = pages[s]?.html || '';
    const m = html.match(/<h2[^>]*>Related Articles<\/h2>\s*<ul[^>]*>([\s\S]*?)<\/ul>/i);
    if (!m) { serviceIssues.push({ slug: s, issue: 'no Related Articles section' }); continue; }
    const hrefs = [...m[1].matchAll(/href="([^"]+)"/g)].map((x) => x[1]);
    relatedLinks += hrefs.length;
    if (hrefs.length < 4 || hrefs.length > 6) serviceIssues.push({ slug: s, issue: 'count ' + hrefs.length });
    for (const h of hrefs) {
      const sl = h.replace(/^\/|\/$/g, '');
      if (!BLOG_SLUGS.includes(sl)) serviceIssues.push({ slug: s, issue: 'not a blog post: ' + h });
      if (!distExists(h)) serviceIssues.push({ slug: s, issue: 'broken ' + h });
    }
  }
  for (const [slug, { html }] of Object.entries(pages)) {
    for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      totalAnchors++;
      const attrs = m[1], inner = m[2], text = strip(inner);
      const labelled = /(?:aria-label|title)\s*=\s*["'][^"']*[^\s"'][^"']*["']/i.test(attrs);
      if (GENERIC.has(text.toLowerCase())) generic.push({ slug, text, href: (attrs.match(/href="([^"]+)"/i) || [])[1] });
      const imgs = inner.match(/<img\b[^>]*>/gi) || [];
      for (const im of imgs) {
        if (!/alt\s*=\s*["'][^"']*[^\s"'][^"']*["']/i.test(im)) {
          linkedImgsMissingAlt.push({ slug, href: (attrs.match(/href="([^"]+)"/i) || [])[1], img: im.slice(0, 120) });
        }
      }
      if (!text) {
        if (imgs.length) {
          const anyAlt = imgs.some((im) => /alt\s*=\s*["'][^"']*[^\s"'][^"']*["']/i.test(im));
          if (!anyAlt && !labelled) imageLinksNoAlt.push({ slug, href: (attrs.match(/href="([^"]+)"/i) || [])[1] });
        } else if (!labelled) emptyAnchors.push({ slug, attrs: attrs.slice(0, 90) });
      }
    }
  }
  report.C = {
    blogPosts: BLOG_SLUGS.length, blogInternalLinkIssues: blogIssues, blogServiceLinks, blogFreeEstimateLinks: blogFreeLinks,
    servicePages: SERVICE_SLUGS.length, relatedArticlesLinks: relatedLinks, serviceRelatedIssues: serviceIssues,
    genericAnchorTexts: generic.length, emptyAnchorsWithoutLabel: emptyAnchors.length, imageLinksWithoutAltOrLabel: imageLinksNoAlt.length, linkedImagesMissingAlt: linkedImgsMissingAlt.length, totalAnchors,
    samples: { blogIssues: blogIssues.slice(0, 3), serviceIssues: serviceIssues.slice(0, 3), generic: generic.slice(0, 3), empty: emptyAnchors.slice(0, 3), linkedImgsMissingAlt: linkedImgsMissingAlt.slice(0, 3) },
  };
}

/* ---------------- D: schema ---------------- */
{
  const issues = [];
  let blocks = 0, badJson = 0, aggregatePages = 0, reviewPages = 0, aggregateProps = 0, reviewProps = 0;
  let productNodes = 0, localBusinessNodes = 0, articleNodes = 0;
  const autoRepairByPage = {}, bpByPage = {}, articleByPage = {};
  const FAQ = [], BP = [], SVC = [];
  for (const [slug, { html }] of Object.entries(pages)) {
    const parsed = []; let hasFaq = false, hasAgg = false, hasRev = false; let arNodes = 0, bpNodes = 0, artNodes = 0;
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      blocks++;
      let obj;
      try { obj = JSON.parse(m[1]); } catch (e) { badJson++; issues.push({ slug, issue: 'JSON parse: ' + e.message }); continue; }
      parsed.push(obj);
      const walk = (x) => {
        if (Array.isArray(x)) return x.forEach(walk);
        if (!x || typeof x !== 'object') return;
        if (hasType(x, 'FAQPage')) hasFaq = true;
        if (hasType(x, 'AutoRepair')) arNodes++;
        if (hasType(x, 'BlogPosting')) bpNodes++;
        if (hasType(x, 'Article')) { artNodes++; articleNodes++; }
        if (hasType(x, 'Product')) productNodes++;
        if (hasType(x, 'LocalBusiness')) localBusinessNodes++;
        if (Object.prototype.hasOwnProperty.call(x, 'aggregateRating')) { hasAgg = true; aggregateProps++; }
        if (Object.prototype.hasOwnProperty.call(x, 'review')) { hasRev = true; reviewProps++; }
        if (hasType(x, 'BlogPosting')) {
          BP.push(slug);
          for (const k of ['headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher', 'mainEntityOfPage']) if (!x[k]) issues.push({ slug, issue: 'BlogPosting missing ' + k });
          if (!(x.author && hasType(x.author, 'Organization') && x.author.name === 'Tip Top Hybrid')) issues.push({ slug, issue: 'BlogPosting author' });
          if (!(x.publisher && hasType(x.publisher, 'Organization') && x.publisher.logo && x.publisher.logo.url)) issues.push({ slug, issue: 'BlogPosting publisher/logo' });
          const expectSlug = OLD_BLOG_REDIRECTS[slug] || slug;
          const expUrl = 'https://www.tiptophybrid.com/' + (expectSlug === 'home' ? '' : expectSlug + '/');
          if (!(x.mainEntityOfPage && x.mainEntityOfPage['@id'] === expUrl)) issues.push({ slug, issue: 'BlogPosting mainEntityOfPage' });
          if (!(Number.isInteger(x.description?.length) && x.description.length >= 140 && x.description.length <= 155)) issues.push({ slug, issue: 'BlogPosting description length' });
          const img = (x.image || '').replace('https://www.tiptophybrid.com', '');
          if (!img || !fs.existsSync(path.join(DIST, img))) issues.push({ slug, issue: 'BlogPosting image missing ' + x.image });
          if (x.aggregateRating || x.review) issues.push({ slug, issue: 'BlogPosting has rating/review' });
        }
        if (hasType(x, 'Service')) {
          SVC.push(slug);
          if (!x.name) issues.push({ slug, issue: 'Service name' });
          if (!x.serviceType) issues.push({ slug, issue: 'Service serviceType' });
          if (!x.description) issues.push({ slug, issue: 'Service description' });
          if (!(x.provider && x.provider['@id'] === 'https://www.tiptophybrid.com/#autorepair')) issues.push({ slug, issue: 'Service provider @id' });
          if (x.areaServed !== 'Southern California') issues.push({ slug, issue: 'Service areaServed' });
          if (x.aggregateRating || x.review) issues.push({ slug, issue: 'Service has rating/review' });
        }
        if (hasType(x, 'Review')) hasRev = true;
        for (const v of Object.values(x)) walk(v);
      };
      walk(obj);
    }
    if (hasAgg) aggregatePages++;
    if (hasRev) reviewPages++;
    autoRepairByPage[slug] = arNodes;
    bpByPage[slug] = bpNodes;
    articleByPage[slug] = artNodes;
    if (BLOG_SLUGS.includes(slug) && (bpNodes !== 1 || artNodes !== 0)) issues.push({ slug, issue: `blog schema BlogPosting=${bpNodes}, Article=${artNodes}` });
    // FAQ validation incl. @type arrays
    const faqs = [];
    const findFaq = (x) => {
      if (Array.isArray(x)) return x.forEach(findFaq);
      if (!x || typeof x !== 'object') return;
      if (hasType(x, 'FAQPage')) {
        const me = Array.isArray(x.mainEntity) ? x.mainEntity : x.mainEntity ? [x.mainEntity] : [];
        for (const q of me) if (hasType(q, 'Question')) faqs.push([strip(q.name || ''), strip(q.acceptedAnswer?.text || '')]);
      }
      for (const v of Object.values(x)) findFaq(v);
    };
    parsed.forEach(findFaq);
    if (hasFaq) {
      FAQ.push(slug);
      const visible = strip(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')).toLowerCase();
      if (!faqs.length) issues.push({ slug, issue: 'FAQPage has no Question entries' });
      for (const [q, a] of faqs) {
        if (!q || !visible.includes(q.toLowerCase())) issues.push({ slug, issue: 'FAQ question not visible: ' + q.slice(0, 60) });
        if (!a || !visible.includes(a.toLowerCase())) issues.push({ slug, issue: 'FAQ answer not visible: ' + a.slice(0, 60) });
      }
    }
  }
  const homeHtml = pages.home.html;
  const homeBlocks = [...homeHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
  const ar = homeBlocks.find((x) => hasType(x, 'AutoRepair'));
  const graph = homeBlocks.find((x) => Array.isArray(x['@graph']));
  const ws = graph && graph['@graph'].find((x) => hasType(x, 'WebSite'));
  const homeOk = homeBlocks.length === 2 && ws && ws.name === 'Tip Top Hybrid' && ar && ar['@id'] === 'https://www.tiptophybrid.com/#autorepair' && /Tip-Top-Hybrid-Logo-White\.png$/.test(ar.image) && /Tip-Top-Hybrid-Logo-White\.png$/.test(ar.logo) && !Object.prototype.hasOwnProperty.call(ar, 'aggregateRating') && !Object.prototype.hasOwnProperty.call(ar, 'review') && !homeHtml.includes('streetviewpixels') && !homeBlocks.some((x) => ['Product', 'LocalBusiness'].includes(x['@type'])) && !homeBlocks.some((x) => Array.isArray(x['@graph']) && x['@graph'].some((n) => ['Product', 'LocalBusiness', 'Article'].includes(n['@type'])));
  report.D = {
    jsonLdBlocks: blocks, jsonLdParseErrors: badJson, issues,
    pagesWithBlogPosting: new Set(BP).size, pagesWithService: new Set(SVC).size, pagesWithFAQPage: new Set(FAQ).size,
    faqPages: [...new Set(FAQ)].sort(), servicePages: [...new Set(SVC)].sort(),
    aggregateRatingPages: aggregatePages, reviewSchemaPages: reviewPages,
    aggregateRatingProperties: aggregateProps, reviewProperties: reviewProps,
    productNodes, localBusinessNodes, articleNodes,
    pagesWithExactlyOneAutoRepair: Object.values(autoRepairByPage).filter((n) => n === 1).length,
    autoRepairCounts: Object.values(autoRepairByPage).reduce((a, n) => { a[n] = (a[n] || 0) + 1; return a; }, {}),
    pagesWithOneBlogPostingZeroArticle: Object.keys(bpByPage).filter((k) => bpByPage[k] === 1 && articleByPage[k] === 0).length,
    homepage: { blocks: homeBlocks.length, websiteName: ws && ws.name, autoRepairId: ar && ar['@id'], image: ar && ar.image, logo: ar && ar.logo, aggregateRating: ar && ar.aggregateRating, ok: !!homeOk },
  };
}

/* ---------------- Prior work ---------------- */
{
  const robots = fs.existsSync(path.join(DIST, 'robots.txt')) ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8') : '';
  const expectedRobots = 'User-agent: *\nDisallow: /*?wordfence_lh=\nAllow: /\n\nSitemap: https://www.tiptophybrid.com/sitemap.xml\n';
  const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8') : '';
  const oldDup = 'get-in-touch-upland-auto-body-car-repair-services';
  let oldDupHrefPages = 0, uplandFooterPages = 0;
  let appleLinks = 0, uplandLinks = 0;
  for (const [, { html }] of Object.entries(pages)) {
    if (html.includes(`href="/${oldDup}/`)) oldDupHrefPages++;
    if (html.includes('footer') && html.includes('Hybrid Repair in Upland, CA')) uplandFooterPages++;
    if (html.includes('hybrid-vehicle-specialist-apple-valley-ca/')) appleLinks++;
    if (html.includes('hybrid-vehicle-specialist-upland-ca/')) uplandLinks++;
  }
  const oldAutoBody = 'upland-auto-body-car-repair-shop-services';
  const oldAutoBodyPageInDist = fs.existsSync(path.join(DIST, oldAutoBody, 'index.html'));
  let oldAutoBodyHrefCount = 0, oldAutoBodyMentionPages = 0;
  for (const [, { html }] of Object.entries(pages)) {
    const c = (html.match(/href="[^"]*upland-auto-body-car-repair-shop-services[^"]*"/g) || []).length;
    if (c) { oldAutoBodyHrefCount += c; oldAutoBodyMentionPages++; }
  }
  report.prior = {
    robotsExact: robots === expectedRobots, robotsText: robots,
    sitemapExcludesDuplicateContact: !sitemap.includes(oldDup), sitemapUrls: (sitemap.match(/<url>/g) || []).length,
    pagesLinkingOldDuplicateContactUrl: oldDupHrefPages, pagesWithUplandFooterLink: uplandFooterPages,
    pagesLinkingUpland: uplandLinks, pagesLinkingAppleValley: appleLinks,
    oldAutoBodyPageInDist, oldAutoBodyHrefCount, oldAutoBodyMentionPages,
    oldAutoBodyInSitemap: sitemap.includes(oldAutoBody),
  };
}

fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
const fails = [];
const A = report.A, B = report.B, C = report.C, D = report.D, P = report.prior;
if (A.scriptsMissingDefer || A.protocolRelativeLinks || A.badMapIframes || A.unminifiedMultiLineAssets.length || A.fontFacesMissingFontDisplay.length) fails.push('A');
if (B.titlesOver60 || B.titleDuplicates || B.titlesWithoutBrand || B.descriptionsOutOfRange || B.descriptionsWithoutCta || B.descriptionDuplicates || B.h1CountIssues.length || B.headingOrderIssues.length || B.paginationIssues.length || B.locationH1Issues.length || B.blogH1Issues.length || B.oemMultiH1.length) fails.push('B');
if (C.blogInternalLinkIssues.length || C.serviceRelatedIssues.length || C.genericAnchorTexts || C.emptyAnchorsWithoutLabel || C.imageLinksWithoutAltOrLabel || C.linkedImagesMissingAlt || C.linkedImagesMissingAlt > 0) fails.push('C');
if (D.jsonLdParseErrors || D.issues.length || !D.homepage.ok || D.pagesWithBlogPosting !== 64 || D.pagesWithService !== 6 || D.aggregateRatingProperties || D.reviewProperties || D.productNodes || D.localBusinessNodes || D.articleNodes || D.pagesWithExactlyOneAutoRepair !== Object.keys(pages).length) fails.push('D');
if (!P.robotsExact || !P.sitemapExcludesDuplicateContact || P.pagesLinkingOldDuplicateContactUrl || P.oldAutoBodyPageInDist || P.oldAutoBodyHrefCount || P.oldAutoBodyInSitemap) fails.push('prior');
console.log(JSON.stringify({
  pages: report.pages,
  A: A, B: { ...B, h1CountIssues: B.h1CountIssues.length, headingOrderIssues: B.headingOrderIssues.length, paginationIssues: B.paginationIssues.length, locationH1Issues: B.locationH1Issues.length, blogH1Issues: B.blogH1Issues.length, oemMultiH1: B.oemMultiH1.length },
  C: { ...C, blogInternalLinkIssues: C.blogInternalLinkIssues.length, serviceRelatedIssues: C.serviceRelatedIssues.length, samples: undefined },
  D: { ...D, issues: D.issues.length, issuesSample: D.issues.slice(0, 5), faqPages: undefined, servicePages: undefined },
  prior: P,
  fails,
}, null, 2));
process.exit(fails.length ? 1 : 0);
