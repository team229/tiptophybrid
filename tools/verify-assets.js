#!/usr/bin/env node
/** Verify Part A asset limits + B unlabeled links + D iframe/toyota checks on built output. */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const PUBLIC = path.join(APP, 'public');
const DIST = path.join(APP, 'dist');
const OUT = '/data/tmp/opencode/tiptophybrid-assets-links-verify.json';
const IMG_EXT = /\.(png|jpe?g|webp|gif|svg|ico|avif)$/i;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
function stripTags(s) {
  return s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}
function localPath(ref) {
  let u = ref.replace(/^https?:\/\/(?:www\.)?tiptophybrid\.com/i, '').split(/[?#]/)[0];
  if (!u.startsWith('/')) return null;
  return path.join(DIST, decodeURIComponent(u));
}

const report = { images: {}, links: {}, iframes: {}, toyota: {}, deletedOriginals: {} };
// 1) oversized image files in public and dist
for (const [label, dir] of [['public', PUBLIC], ['dist', DIST]]) {
  const big = walk(dir).filter((f) => IMG_EXT.test(f) && fs.statSync(f).size > 100 * 1000).map((f) => ({ file: path.relative(dir, f), bytes: fs.statSync(f).size }));
  report.images[`${label}Over100KB`] = { count: big.length, bytes: big.reduce((a, b) => a + b.bytes, 0), files: big.slice(0, 20) };
  const all = walk(dir).filter((f) => IMG_EXT.test(f));
  report.images[`${label}ImageCount`] = all.length;
  report.images[`${label}ImageBytes`] = all.reduce((a, b) => a + fs.statSync(b).size, 0);
}
// 2) references in HTML/CSS
const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const cssFiles = walk(DIST).filter((f) => f.endsWith('.css'));
const refs = new Map(); // ref -> {kind:Set, pages:Set, bytes}
function addRef(ref, kind, page) {
  if (!ref || ref.startsWith('data:') || ref.startsWith('#')) return;
  if (!/^(https?:)?\/\//.test(ref) && !ref.startsWith('/') && !ref.startsWith('../')) return;
  if (!/\.(png|jpe?g|webp|gif|svg|ico|avif)([?#]|$)/i.test(ref)) return;
  if (!refs.has(ref)) refs.set(ref, { kinds: new Set(), pages: new Set() });
  refs.get(ref).kinds.add(kind); refs.get(ref).pages.add(page);
}
for (const f of htmlFiles) {
  const rel = path.relative(DIST, f);
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/<img\b[^>]*>/gi)) {
    const src = (m[0].match(/\bsrc=["']([^"']+)/i) || [])[1]; if (src) addRef(src, 'img src', rel);
    const ss = (m[0].match(/\bsrcset=["']([^"']+)/i) || [])[1];
    if (ss) for (const part of ss.split(',')) { const u = part.trim().split(/\s+/)[0]; if (u) addRef(u, 'img srcset', rel); }
  }
  for (const m of s.matchAll(/<source\b[^>]*\bsrcset=["']([^"']+)/gi)) for (const part of m[1].split(',')) { const u = part.trim().split(/\s+/)[0]; if (u) addRef(u, 'source srcset', rel); }
  for (const m of s.matchAll(/style=["'][^"']*background(?:-image)?\s*:\s*url\(\s*["']?([^"')]+)/gi)) addRef(m[1], 'inline background', rel);
  for (const m of s.matchAll(/<meta\b[^>]*(?:property=["']og:image["']|name=["']twitter:image["'])[^>]*content=["']([^"']+)/gi)) addRef(m[1], 'og/twitter image', rel);
  for (const m of s.matchAll(/"@type"\s*:\s*"ImageObject"[^}]*?"(?:url|contentUrl)"\s*:\s*"([^"]+)/g)) addRef(m[1], 'jsonld image', rel);
}
const loadedCss = new Set();
for (const f of htmlFiles) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+\.css[^"']*)/gi)) {
    const u = m[1].replace(/^https?:\/\/(?:www\.)?tiptophybrid\.com/i, '').split(/[?#]/)[0].replace(/^\//, '');
    loadedCss.add(u);
  }
}
const missingUnloadedCss = [];
for (const f of cssFiles) {
  const rel = path.relative(DIST, f); const s = fs.readFileSync(f, 'utf8'); const isLoaded = loadedCss.has(rel);
  for (const m of s.matchAll(/url\(\s*["']?([^"')]+\.(?:png|jpe?g|webp|gif|svg|ico|avif)(?:[?#][^"')]*)?)/gi)) {
    const ref = m[1];
    if (/^data:|^https?:|^\/\//i.test(ref)) { addRef(ref, 'css url', rel); continue; }
    const resolved = path.resolve(path.dirname(f), decodeURIComponent(ref.split(/[?#]/)[0]));
    if (fs.existsSync(resolved)) {
      if (!refs.has(ref)) refs.set(ref, { kinds: new Set(), pages: new Set() });
      refs.get(ref).kinds.add('css url'); refs.get(ref).pages.add(rel); refs.get(ref).resolved = resolved;
    } else if (isLoaded) addRef(ref, 'css url', rel);
    else missingUnloadedCss.push({ css: rel, ref });
  }
}
const local = [], external = [], missing = [], referencedOver100 = [];
for (const [ref, info] of refs) {
  const isExternal = /^(https?:)?\/\//.test(ref) && !/^https?:\/\/(?:www\.)?tiptophybrid\.com/i.test(ref);
  if (isExternal) { external.push({ ref, kinds: [...info.kinds], pageCount: info.pages.size }); continue; }
  const p = info.resolved || localPath(ref);
  if (!p || !fs.existsSync(p)) { missing.push({ ref, kinds: [...info.kinds], samplePage: [...info.pages][0] }); continue; }
  const bytes = fs.statSync(p).size;
  local.push({ ref, bytes, kinds: [...info.kinds], pageCount: info.pages.size });
  if (bytes > 100 * 1000) referencedOver100.push({ ref, bytes });
}
report.images.refs = {
  uniqueLocalRefs: local.length, uniqueExternalRefs: external.length, external,
  missingLocalRefs: missing.length, missingSample: missing.slice(0, 10),
  missingUnloadedCssRefs: missingUnloadedCss.length, missingUnloadedCssSample: missingUnloadedCss.slice(0, 5),
  referencedOver100KB: referencedOver100.length, referencedOver100Sample: referencedOver100.slice(0, 10),
  maxLocalReferencedBytes: Math.max(...local.map((x) => x.bytes)),
  ogTwitterRefs: local.filter((x) => x.kinds.includes('og/twitter image')).length,
  ogTwitterMissing: missing.filter((x) => x.kinds.includes('og/twitter image')).length,
  ogTwitterOver100: referencedOver100.filter((x) => refs.get(x.ref)?.kinds.has('og/twitter image')).length,
};
// 3) unlabeled links
{
  const unlabeled = [], imageNoAlt = []; let anchors = 0, ariaLabels = 0;
  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f); const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      anchors++;
      const attrs = m[1], inner = m[2], txt = stripTags(inner);
      const hasAria = /aria-label\s*=\s*["'][^"']+["']/i.test(attrs); if (hasAria) ariaLabels++;
      if (txt) continue;
      const imgs = inner.match(/<img\b[^>]*>/gi) || [];
      if (imgs.length) {
        const alts = imgs.map((im) => (im.match(/\balt\s*=\s*["']([^"']*)["']/i) || [])[1] || '');
        if (!alts.some((a) => a.trim()) && !hasAria) imageNoAlt.push({ page: rel, attrs: attrs.slice(0, 100) });
      } else if (!hasAria) {
        unlabeled.push({ page: rel, attrs: attrs.slice(0, 120), inner: inner.slice(0, 80) });
      }
    }
  }
  report.links = { anchors, anchorsWithAriaLabel: ariaLabels, emptyAnchorsWithoutAriaLabel: unlabeled.length, unlabeledSample: unlabeled.slice(0, 10), imageLinksWithoutAltOrAria: imageNoAlt.length, imageNoAltSample: imageNoAlt.slice(0, 10),
    logoHomeAriaLabelPages: htmlFiles.filter((f) => /<a\b[^>]*aria-label="Tip Top Hybrid home"[^>]*>[\s\S]*?<img\b/i.test(fs.readFileSync(f, 'utf8'))).length,
    iconAriaLabelCounts: (() => { const c = {}; for (const f of htmlFiles) { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(/aria-label="([^"]+)"/g)) c[m[1]] = (c[m[1]] || 0) + 1; } return c; })(),
  };
}
// 4) iframes
{
  const missing = [], total = { count: 0 };
  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f); const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/<iframe\b[^>]*>/gi)) {
      total.count++;
      if (!/\btitle\s*=\s*["'][^"']+["']/i.test(m[0])) missing.push({ page: rel, tag: m[0].slice(0, 160) });
    }
  }
  report.iframes = { total: total.count, missingTitle: missing.length, missingSample: missing.slice(0, 5) };
}
// 5) toyota link
{
  let oldCount = 0, newCount = 0; const pagesOld = [];
  for (const f of htmlFiles.concat(cssFiles)) {
    const s = fs.readFileSync(f, 'utf8');
    if (s.includes('toyota.com/prius/')) { oldCount += (s.match(/https?:\/\/www\.toyota\.com\/prius\//g) || []).length; pagesOld.push(path.relative(DIST, f)); }
    if (s.includes('toyota.com/vehicles/prius/2027')) newCount += (s.match(/https?:\/\/www\.toyota\.com\/vehicles\/prius\/2027/g) || []).length;
  }
  report.toyota = { oldPriusUrlOccurrences: oldCount, oldSamplePages: pagesOld.slice(0, 5), finalUrlOccurrences: newCount, finalUrl: 'https://www.toyota.com/vehicles/prius/2027' };
}
// 6) deleted originals reference check: any /uploads/...png|jpg >100KB originally no longer in public that still appears in built HTML/CSS?
{
  const leftover = [];
  // build set of deleted originals from git diff --diff-filter=D HEAD -- app/public/wp-content/uploads
  let deleted = [];
  try {
    deleted = require('child_process').execFileSync('git', ['-C', ROOT, 'diff', '--name-only', '--diff-filter=D', 'HEAD', '--', 'app/public/wp-content/uploads'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  } catch {}
  const tokens = new Set(deleted.map((p) => '/' + p.replace(/^app\/public\//, '')));
  for (const f of htmlFiles.concat(cssFiles)) {
    const s = fs.readFileSync(f, 'utf8');
    for (const t of tokens) if (s.includes(t)) leftover.push({ page: path.relative(DIST, f), token: t });
  }
  report.deletedOriginals = { deletedFromGit: deleted.length, leftoverRefs: leftover.length, leftoverSample: leftover.slice(0, 10) };
}
const fails = [];
const I = report.images;
if (I.publicOver100KB.count || I.distOver100KB.count || I.refs.missingLocalRefs || I.refs.referencedOver100KB || report.deletedOriginals.leftoverRefs) fails.push('images');
if (report.links.emptyAnchorsWithoutAriaLabel || report.links.imageLinksWithoutAltOrAria) fails.push('links');
if (report.iframes.missingTitle) fails.push('iframes');
if (report.toyota.oldPriusUrlOccurrences) fails.push('toyota');
report.fails = fails;
fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(fails.length ? 1 : 0);
