#!/usr/bin/env node
/** Static verification of the WebP migration on the built site. */
const fs = require('fs');
const path = require('path');
const sharp = require('../app/node_modules/sharp');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const DIST = path.join(APP, 'dist');
const PUBLIC = path.join(APP, 'public');
const MANIFEST = '/data/tmp/opencode/tiptophybrid-webp-manifest.json';
const ZWSP = /\u200b/g;
const LOGO = /Tip-Top-Hybrid-Logo-White\.png/i;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}
function parseAttrs(tag) {
  const out = {};
  const body = tag.replace(/^<img\b/i, '').replace(/\/?>$/, '');
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(body))) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return out;
}

(async () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const items = manifest.items;
  const converted = new Map(); // original path -> item
  const tokenSet = new Set();
  for (const it of items) {
    converted.set(it.src, it);
    const clean = it.src.replace(ZWSP, '');
    converted.set(clean, it);
    tokenSet.add(it.src);
    tokenSet.add(clean);
    tokenSet.add(it.src.replace(ZWSP, '%E2%80%8B'));
  }

  const metaCache = new Map();
  const meta = async (abs) => {
    if (!metaCache.has(abs)) metaCache.set(abs, await sharp(abs).metadata());
    return metaCache.get(abs);
  };

  // 1) Originals untouched + WebP constraints
  const sourceChecks = { originalsUntouched: 0, originalMismatches: [], webpMissing: [], webpTooLarge: [], webpTooWide: [], widescreenCheck: [] };
  for (const it of items) {
    const origAbs = path.join(PUBLIC, it.src);
    if (fs.existsSync(origAbs) && fs.statSync(origAbs).size === it.origBytes) sourceChecks.originalsUntouched++;
    else sourceChecks.originalMismatches.push(it.src);
    const webpAbs = path.join(PUBLIC, it.webp);
    if (!fs.existsSync(webpAbs)) {
      sourceChecks.webpMissing.push(it.webp);
      continue;
    }
    const size = fs.statSync(webpAbs).size;
    const m = await meta(webpAbs);
    if (size >= 150 * 1024) sourceChecks.webpTooLarge.push({ webp: it.webp, size });
    if (m.width > 1200) sourceChecks.webpTooWide.push({ webp: it.webp, width: m.width });
    if (size !== it.webpBytes || m.width !== it.finalWidth || m.height !== it.finalHeight) {
      sourceChecks.widescreenCheck.push({ webp: it.webp, size, manifestBytes: it.webpBytes, m: [m.width, m.height], manifestDims: [it.finalWidth, it.finalHeight] });
    }
  }

  // 2) HTML scan
  const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
  const report = {
    htmlPages: htmlFiles.length,
    images: { total: 0, missingWidthHeight: [], dimMismatch: [], altMissing: [], altLong: [], altZwsp: [], wrongLoading: [], wrongPriority: [], dupSrcsetWidths: [], srcsetMismatch: [], brokenSrc: [], heroPages: 0, heroMissing: [], nonHeroHigh: [], logoImgs: 0 },
    originalRefs: [], zwspRefs: [], ogTwitterExempt: 0, cssOriginalRefs: [], otherAssetOriginalRefs: [],
    srcRefs: [],
  };
  const convertTokenRe = /\/wp-content\/uploads\/[^\s"'<>),`}]+?\.(?:png|jpe?g|webp)/gi;

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file);
    const html = fs.readFileSync(file, 'utf8');

    // Meta tags: collect spans for og:image / twitter:image that are exempt.
    const exemptSpans = [];
    for (const m of html.matchAll(/<meta\b[^>]*(?:property=["']og:image["']|name=["']twitter:image["'])[^>]*>/gi)) {
      exemptSpans.push([m.index, m.index + m[0].length]);
      for (const u of m[0].matchAll(convertTokenRe)) {
        const tok = u[0].replace(ZWSP, '');
        if (converted.has(tok)) report.ogTwitterExempt++;
      }
    }
    const inExempt = (i) => exemptSpans.some(([a, b]) => i >= a && i < b);

    // Remaining references to converted originals anywhere outside exempt meta tags.
    for (const m of html.matchAll(convertTokenRe)) {
      const tok = m[0].replace(ZWSP, '');
      const it = converted.get(tok);
      if (it && tok !== it.webp) {
        if (inExempt(m.index)) continue;
        const ctx = html.slice(Math.max(0, m.index - 90), m.index).replace(/\s+/g, ' ');
        report.originalRefs.push({ page: rel, token: m[0], context: ctx.slice(-90) });
      }
    }
    // Zero-width characters anywhere in upload image URLs.
    for (const m of html.matchAll(convertTokenRe)) {
      if (m[0].includes('\u200b') || m[0].includes('%E2%80%8B')) {
        const ctx = html.slice(Math.max(0, m.index - 90), m.index).replace(/\s+/g, ' ');
        report.zwspRefs.push({ page: rel, token: m[0], context: ctx.slice(-90) });
      }
    }

    // Images
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
    let firstLargeSeen = false;
    let pageHeroFound = false;
    for (const [pos, tagMatch] of imgs.entries()) {
      const tag = tagMatch[0];
      const a = parseAttrs(tag);
      report.images.total++;
      const src = a.src || '';
      const isLogo = LOGO.test(src);
      if (isLogo) {
        report.images.logoImgs++;
        if (isLogo) {
          // logos still need dimensions and alt, but are not heroes
        }
      }
      let localAbs = null;
      if (src && !/^(https?:)?\/\//.test(src)) {
        localAbs = path.join(DIST, decodeURIComponent(src.split(/[?#]/)[0]));
        if (!fs.existsSync(localAbs)) {
          localAbs = path.join(PUBLIC, decodeURIComponent(src.split(/[?#]/)[0]));
        }
      }
      if (!localAbs || !fs.existsSync(localAbs)) {
        report.images.brokenSrc.push({ page: rel, src });
        continue;
      }
      const m = await meta(localAbs);
      const w = Number(a.width), h = Number(a.height);
      if (!a.width || !a.height || !Number.isFinite(w) || !Number.isFinite(h)) {
        report.images.missingWidthHeight.push({ page: rel, src });
      } else if (w !== m.width || h !== m.height) {
        report.images.dimMismatch.push({ page: rel, src, attr: [w, h], actual: [m.width, m.height] });
      }
      if (a.alt === undefined || a.alt.trim() === '') report.images.altMissing.push({ page: rel, src });
      else {
        if (a.alt.includes('\u200b')) report.images.altZwsp.push({ page: rel, src, alt: a.alt });
        const dec = decodeEntities(a.alt);
        if (dec.length >= 100) report.images.altLong.push({ page: rel, src, len: dec.length, alt: dec });
      }
      // srcset checks
      if (a.srcset) {
        const widths = [];
        for (const part of a.srcset.split(',').map((s) => s.trim()).filter(Boolean)) {
          const mm = part.match(/^(\S+)\s+([\d.]+)([wx])$/i);
          if (!mm) {
            report.images.srcsetMismatch.push({ page: rel, src, part, reason: 'unparsable' });
            continue;
          }
          const url = mm[1];
          if (url.includes('\u200b')) report.zwspRefs.push({ page: rel, token: url, context: 'srcset' });
          const candAbs = path.join(DIST, decodeURIComponent(url.replace(/^__ASSET_BASE__/, '').split(/[?#]/)[0]));
          if (!fs.existsSync(candAbs)) {
            report.images.srcsetMismatch.push({ page: rel, src, part, reason: 'candidate missing' });
            continue;
          }
          if (mm[3].toLowerCase() === 'w') {
            const cm = await meta(candAbs);
            const declared = Number(mm[2]);
            widths.push(cm.width);
            if (cm.width !== declared) report.images.srcsetMismatch.push({ page: rel, src, part, reason: `descriptor ${declared}w != actual ${cm.width}w` });
          }
        }
        const dup = widths.filter((x, i) => widths.indexOf(x) !== i);
        if (dup.length) report.images.dupSrcsetWidths.push({ page: rel, src, widths });
      }
      // hero rules
      const isContentImage = !isLogo;
      const isLarge = isContentImage && m.width >= 600;
      const isHero = isLarge && !firstLargeSeen;
      if (isHero) firstLargeSeen = true;
      const loading = (a.loading || '').toLowerCase();
      const fpt = (a.fetchpriority || '').toLowerCase();
      if (isLogo) {
        // Repeated site logo: may omit lazy (header) or use lazy (footer), never fetchpriority=high.
        if (fpt === 'high') report.images.nonHeroHigh.push({ page: rel, src });
      } else if (isHero) {
        pageHeroFound = true;
        if (loading === 'lazy' || loading === '') report.images.wrongLoading.push({ page: rel, src, loading, hero: true });
        if (fpt !== 'high') report.images.heroMissing.push({ page: rel, src, fetchpriority: a.fetchpriority || null });
      } else {
        if (loading !== 'lazy') report.images.wrongLoading.push({ page: rel, src, loading, hero: false });
        if (fpt === 'high') report.images.nonHeroHigh.push({ page: rel, src });
      }
    }
    if (pageHeroFound) report.images.heroPages++;
  }

  // 3) CSS assets in dist (inline CSS is in HTML; check external CSS files too)
  for (const file of walk(DIST).filter((f) => f.endsWith('.css'))) {
    const s = fs.readFileSync(file, 'utf8');
    for (const m of s.matchAll(convertTokenRe)) {
      const tok = m[0].replace(ZWSP, '');
      const it = converted.get(tok);
      if (it && tok !== it.webp) report.cssOriginalRefs.push({ file: path.relative(DIST, file), token: m[0] });
      if (m[0].includes('\u200b')) report.zwspRefs.push({ page: path.relative(DIST, file), token: m[0], context: 'css' });
    }
  }

  // 4) Source-tree scan for leftover converted originals (excluding og/twitter meta via targeted checks)
  const srcRoots = ['src/content', 'src/components', 'src/data', 'src/layouts', 'src/pages', 'src/styles'];
  for (const sub of srcRoots) {
    for (const file of walk(path.join(APP, sub))) {
      if (!/\.(html|astro|tsx|ts|jsx|js|css|json)$/.test(file)) continue;
      const s = fs.readFileSync(file, 'utf8');
      for (const m of s.matchAll(convertTokenRe)) {
        const tok = m[0].replace(ZWSP, '');
        const it = converted.get(tok);
        if (it && tok !== it.webp) {
          const ctx = s.slice(Math.max(0, m.index - 100), m.index).replace(/\s+/g, ' ');
          // pages.json social-card meta + schema logo are allowed to stay on originals.
          const allowed = /og:image|twitter:image|ogImage|twitterImage|"logo"|"image":/.test(ctx);
          report.srcRefs.push({ file: path.relative(APP, file), token: m[0], context: ctx.slice(-70), allowedExempt: allowed });
        }
      }
    }
  }

  // 5) Remaining biggest image files across uploads
  const uploadFiles = walk(path.join(PUBLIC, 'wp-content/uploads'))
    .filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f))
    .map((f) => ({ path: path.relative(PUBLIC, f), bytes: fs.statSync(f).size, type: /\.webp$/i.test(f) ? 'webp' : /\.(png|jpe?g)$/i.test(f) ? 'original png/jpg' : 'other' }));
  const biggestAll = [...uploadFiles].sort((a, b) => b.bytes - a.bytes).slice(0, 10);
  const biggestWebp = uploadFiles.filter((f) => f.type === 'webp').sort((a, b) => b.bytes - a.bytes).slice(0, 10);
  const biggestUnconverted = uploadFiles.filter((f) => f.type === 'original png/jpg' && f.bytes <= 100 * 1024).sort((a, b) => b.bytes - a.bytes).slice(0, 10);

  const summary = {
    sourceChecks,
    imagesCounts: Object.fromEntries(Object.entries(report.images).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.length])),
    images: { heroPages: report.images.heroPages, total: report.images.total, logoImgs: report.images.logoImgs },
    originalRefsCount: report.originalRefs.length,
    zwspRefsCount: report.zwspRefs.length,
    cssOriginalRefsCount: report.cssOriginalRefs.length,
    ogTwitterExempt: report.ogTwitterExempt,
    srcRefs: report.srcRefs,
    biggestAll,
    biggestWebp,
    biggestUnconverted,
  };
  fs.writeFileSync('/data/tmp/opencode/tiptophybrid-verify.json', JSON.stringify({ summary, report }, null, 2));
  console.log(JSON.stringify(summary, null, 2));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
