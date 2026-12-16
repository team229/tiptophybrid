#!/usr/bin/env node
/**
 * WebP optimizer + HTML reference updater for Tip Top Hybrid.
 *
 * Usage (from repo root):
 *   node tools/optimize-images.js            # convert + rewrite source refs
 *   node tools/optimize-images.js --rewrite  # rewrite refs only (uses manifest)
 *   node tools/optimize-images.js --report   # print summary from manifest
 *
 * Rules:
 *  - Every .png/.jpg/.jpeg under app/public/wp-content/uploads larger than
 *    100 KB gets a sibling .webp (quality 80, max width 1200, target < 150 KB).
 *  - Originals are never modified or deleted.
 *  - Zero-width characters (U+200B) are stripped from output WebP names.
 *  - Existing WebP files are kept if they are already <=150 KB and <=1200px.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('../app/node_modules/sharp');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const PUBLIC = path.join(APP, 'public');
const UPLOADS = path.join(PUBLIC, 'wp-content/uploads');
const MANIFEST = '/data/tmp/opencode/tiptophybrid-webp-manifest.json';
// Committed copy so re-running the extractor on another machine still has the map.
const MANIFEST_REPO = path.join(ROOT, 'tools/image-manifest.json');
const LIMIT = 150 * 1000; // stay under 150 KB in both decimal and binary definitions
const MAX_WIDTH = 1200;
const ZWSP = /\u200b/g;

const args = new Set(process.argv.slice(2));
const REWRITE_ONLY = args.has('--rewrite');

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function urlOf(absPath) {
  return '/' + path.relative(PUBLIC, absPath).split(path.sep).join('/');
}

function cleanUrl(u) {
  return u.replace(ZWSP, '');
}

function webpPathFor(srcAbs) {
  const dir = path.dirname(srcAbs);
  const base = path.basename(srcAbs).replace(ZWSP, '').replace(/\.(png|jpe?g)$/i, '') + '.webp';
  return path.join(dir, base);
}

async function encode(srcAbs, meta) {
  const actions = [];
  let targetWidth = Math.min(meta.width, MAX_WIDTH);
  let quality = 80;

  const render = async (width, q) =>
    sharp(srcAbs)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: q, effort: 4 })
      .toBuffer();

  let buf = await render(targetWidth, quality);

  if (buf.length >= LIMIT) {
    // 1) Small quality reductions first (80 -> 60 in steps of 2).
    for (let q = 78; q >= 60; q -= 2) {
      buf = await render(targetWidth, q);
      if (buf.length < LIMIT) {
        actions.push(`quality ${quality} -> ${q}`);
        quality = q;
        break;
      }
    }
  }

  if (buf.length >= LIMIT) {
    // 2) Still too large: step the width down until under the limit.
    let w = targetWidth;
    while (buf.length >= LIMIT && w > 480) {
      w = Math.floor(w * 0.9);
      buf = await render(w, quality);
      const next = await sharp(srcAbs).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, effort: 4 }).toBuffer();
      if (next.length < buf.length) {
        buf = next;
        actions.push(`width ${targetWidth} -> ${w}, quality -> 80`);
        quality = 80;
        targetWidth = w;
      } else {
        actions.push(`width ${w}`);
        targetWidth = w;
      }
    }
  }

  const finalMeta = await sharp(buf).metadata();
  return { buf, quality, width: finalMeta.width, height: finalMeta.height, actions };
}

async function convertAll(existingManifest) {
  const prev = new Map((existingManifest.items || []).map((it) => [it.src, it]));
  const files = walk(UPLOADS)
    .filter((p) => /\.(png|jpe?g)$/i.test(p))
    .filter((p) => fs.statSync(p).size > 100 * 1024)
    .sort();

  console.log(`Found ${files.length} PNG/JPG images >100KB`);
  const items = [];

  for (let i = 0; i < files.length; i++) {
    const srcAbs = files[i];
    const src = urlOf(srcAbs);
    const outAbs = webpPathFor(srcAbs);
    const webp = urlOf(outAbs);
    const origBytes = fs.statSync(srcAbs).size;
    const meta = await sharp(srcAbs).metadata();
    const orientationSwaps = (meta.orientation || 1) >= 5;
    const origWidth = orientationSwaps ? meta.height : meta.width;
    const origHeight = orientationSwaps ? meta.width : meta.height;

    let existingGood = false;
    let existingBytes = null;
    if (fs.existsSync(outAbs)) {
      existingBytes = fs.statSync(outAbs).size;
      const em = await sharp(outAbs).metadata();
      if (existingBytes < LIMIT && em.width <= MAX_WIDTH) existingGood = true;
    }

    if (existingGood) {
      const em = await sharp(outAbs).metadata();
      const rec = prev.get(src) || {};
      items.push({
        ...rec,
        src,
        webp,
        origBytes,
        webpBytes: existingBytes,
        origWidth,
        origHeight,
        finalWidth: em.width,
        finalHeight: em.height,
        quality: rec.quality || 80,
        actions: rec.actions || [],
        action: rec.existingWebp === false ? rec.action || 'quality 80' : 'kept existing webp',
        // Preserve whether this WebP was produced by our first run, so reruns
        // do not reset the "converted" count to zero.
        existingWebp: rec.existingWebp ?? true,
        initialExistingWebp: rec.initialExistingWebp ?? true,
      });
      console.log(`[${i + 1}/${files.length}] keep existing ${webp} (${Math.round(existingBytes / 1024)} KB)`);
      continue;
    }

    const enc = await encode(srcAbs, meta);
    // Only overwrite an existing file when it was not good (or when re-encoding).
    fs.writeFileSync(outAbs, enc.buf);
    const action =
      enc.actions.length === 0
        ? 'quality 80'
        : `quality 80 -> ${enc.quality}` + (enc.width !== origWidth && origWidth > MAX_WIDTH ? `, resized to ${enc.width}px` : enc.actions.some((a) => a.startsWith('width ')) ? ', further resized' : '');
    items.push({
      src,
      webp,
      origBytes,
      webpBytes: enc.buf.length,
      origWidth,
      origHeight,
      finalWidth: enc.width,
      finalHeight: enc.height,
      quality: enc.quality,
      actions: enc.actions,
      action,
      existingWebp: false,
      initialExistingWebp: existingBytes !== null,
      initialExistingWebpBytes: existingBytes,
    });
    if ((i + 1) % 10 === 0 || enc.actions.length) {
      console.log(
        `[${i + 1}/${files.length}] ${path.basename(srcAbs)} ${Math.round(origBytes / 1024)}KB -> ${Math.round(enc.buf.length / 1024)}KB ${enc.width}x${enc.height} q${enc.quality}${enc.actions.length ? ' (' + enc.actions.join('; ') + ')' : ''}`
      );
    }
  }
  return items;
}

/**
 * Small (<100KB) images with a zero-width space in the name stay PNG but get a
 * clean-named copy next to the untouched original, so no image URL in the HTML
 * carries U+200B.
 */
function makeCleanCopies() {
  const copies = [];
  const files = walk(UPLOADS).filter((p) => /\.(png|jpe?g)$/i.test(p) && p.includes('\u200b'));
  for (const srcAbs of files) {
    const size = fs.statSync(srcAbs).size;
    if (size > 100 * 1024) continue; // already converted to clean .webp
    const cleanAbs = path.join(path.dirname(srcAbs), path.basename(srcAbs).replace(ZWSP, ''));
    if (!fs.existsSync(cleanAbs)) fs.copyFileSync(srcAbs, cleanAbs);
    copies.push({ src: urlOf(srcAbs), clean: urlOf(cleanAbs), bytes: size });
  }
  return copies;
}

/** URL rewrite map: original upload path -> webp (or clean PNG) upload path. */
function buildMap(items, cleanCopies = []) {
  const map = new Map();
  for (const it of items) {
    map.set(it.src, it.webp);
    const clean = cleanUrl(it.src);
    if (!map.has(clean)) map.set(clean, it.webp);
    // URL-encoded zero-width space variant.
    const encoded = it.src.replace(ZWSP, '%E2%80%8B');
    if (!map.has(encoded)) map.set(encoded, it.webp);
  }
  for (const c of cleanCopies) {
    map.set(c.src, c.clean);
    map.set(c.src.replace(ZWSP, '%E2%80%8B'), c.clean);
  }
  return map;
}

const TOKEN_RE = /\/wp-content\/uploads\/[^\s"'<>),`}]+?\.(?:png|jpe?g|webp)(?=[?#\s"'<>),`}]|$)/gi;

function rewriteText(text, map) {
  let n = 0;
  const out = text.replace(TOKEN_RE, (m) => {
    const target = map.get(m) || map.get(cleanUrl(m)) || map.get(decodeURIComponentSafe(m));
    if (!target) return m;
    if (target !== m) n++;
    return target;
  });
  return { out, n };
}

function decodeURIComponentSafe(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function rewritePagesJson(items, map) {
  const file = path.join(APP, 'src/data/pages.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let count = 0;

  const walk = (obj, parentKey, root) => {
    if (Array.isArray(obj)) {
      for (let i = 0; i < obj.length; i++) obj[i] = walk(obj[i], parentKey, root);
      return obj;
    }
    if (obj && typeof obj === 'object') {
      for (const k of Object.keys(obj)) obj[k] = walk(obj[k], k, root);
      return obj;
    }
    if (typeof obj === 'string') {
      // Keep social card meta tags and the schema logo untouched.
      if (parentKey === 'ogImage' || parentKey === 'twitterImage' || parentKey === 'logo') return obj;
      if (obj.includes('/wp-content/uploads/')) {
        const { out, n } = rewriteText(obj, map);
        count += n;
        return out;
      }
    }
    return obj;
  };

  const dimsByWebp = new Map(items.map((it) => [it.webp, { width: it.finalWidth, height: it.finalHeight }]));
  const fixDims = (obj) => {
    if (Array.isArray(obj)) {
      obj.forEach(fixDims);
      return;
    }
    if (!obj || typeof obj !== 'object') return;
    if (obj['@type'] === 'ImageObject' && typeof obj.url === 'string') {
      const key = obj.url.replace(/^https?:\/\/(?:www\.)?tiptophybrid\.com/, '');
      const d = dimsByWebp.get(key);
      if (d) {
        if (obj.width !== d.width) obj.width = d.width;
        if (obj.height !== d.height) obj.height = d.height;
      }
    }
    for (const v of Object.values(obj)) fixDims(v);
  };

  const updated = JSON.parse(JSON.stringify(data));
  for (const page of updated) {
    // seo.ogImage / seo.twitterImage are skipped via parentKey above; the rest
    // of seo (tileImage, link icons) only contains small unconverted assets.
    page.seo = walk(page.seo, 'seo', page);
    page.jsonld = walk(page.jsonld, 'jsonld', page);
    page.jsonldRaw = walk(page.jsonldRaw, 'jsonldRaw', page);
    page.images = walk(page.images, 'images', page);
    // Keep schema ImageObject dimensions in sync with resized WebP files.
    fixDims(page.jsonld);
    page.jsonldRaw = page.jsonldRaw.map((raw) => {
      if (typeof raw !== 'string') return raw;
      return raw.replace(
        /("contentUrl":"([^"]+?\.webp)","width":)(\d+),("height":)(\d+)/g,
        (m, p1, url, p3, p4, p5) => {
          const d = dimsByWebp.get(url.replace(/^https?:\/\/(?:www\.)?tiptophybrid\.com/, ''));
          return d ? `${p1}${d.width},${p4}${d.height}` : m;
        }
      );
    });
  }
  fs.writeFileSync(file, JSON.stringify(updated, null, 2));
  return count;
}

function rewriteSourceRefs(items, map) {
  const targets = [];
  // Content fragments
  const contentDir = path.join(APP, 'src/content');
  for (const f of fs.readdirSync(contentDir)) if (f.endsWith('.html')) targets.push(path.join(contentDir, f));
  // Styles
  for (const f of walk(path.join(APP, 'src/styles'))) if (/\.(css|scss)$/.test(f)) targets.push(f);
  // Components / layouts / pages / data TS sources
  for (const sub of ['components', 'layouts', 'pages', 'data']) {
    for (const f of walk(path.join(APP, 'src', sub))) {
      if (/\.(astro|tsx|ts|jsx|js)$/.test(f)) targets.push(f);
    }
  }

  const stats = { filesChanged: 0, refsChanged: 0, perFile: [] };
  for (const file of targets) {
    if (file.endsWith('pages.json')) continue;
    const before = fs.readFileSync(file, 'utf8');
    const { out, n } = rewriteText(before, map);
    if (out !== before) {
      fs.writeFileSync(file, out);
      stats.filesChanged++;
      stats.refsChanged += n;
      stats.perFile.push({ file: path.relative(ROOT, file), refs: n });
    }
  }
  const pagesJsonRefs = rewritePagesJson(items, map);
  stats.refsChanged += pagesJsonRefs;
  stats.filesChanged++;
  stats.perFile.push({ file: 'app/src/data/pages.json', refs: pagesJsonRefs });
  return stats;
}

function summarize(items) {
  const converted = items.filter((it) => !it.existingWebp);
  const sum = (arr, k) => arr.reduce((a, b) => a + b[k], 0);
  const over = items.filter((it) => it.webpBytes >= 150 * 1024);
  console.log('\n=== SUMMARY ===');
  console.log('sources >100KB:', items.length);
  console.log('newly converted:', converted.length, 'kept existing:', items.filter((it) => it.existingWebp).length);
  console.log('original total bytes:', sum(items, 'origBytes'), `(${(sum(items, 'origBytes') / 1024 / 1024).toFixed(2)} MB)`);
  console.log('webp total bytes:', sum(items, 'webpBytes'), `(${(sum(items, 'webpBytes') / 1024 / 1024).toFixed(2)} MB)`);
  console.log('savings:', `${(100 * (1 - sum(items, 'webpBytes') / sum(items, 'origBytes'))).toFixed(1)}%`);
  console.log('webp >=150KiB:', over.length);
  console.log('max webp bytes:', Math.max(...items.map((it) => it.webpBytes)));
  const adjusted = items.filter((it) => it.actions && it.actions.length);
  console.log('needed quality/resize adjustments:', adjusted.length);
  for (const it of adjusted) console.log('  ', it.webp, `${Math.round(it.webpBytes / 1024)}KB`, it.actions.join('; '));
}

(async () => {
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  const existing = fs.existsSync(MANIFEST_REPO)
    ? JSON.parse(fs.readFileSync(MANIFEST_REPO, 'utf8'))
    : fs.existsSync(MANIFEST)
      ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))
      : { items: [] };

  let items;
  if (REWRITE_ONLY) {
    items = existing.items;
    if (!items || !items.length) throw new Error('No manifest; run without --rewrite first');
  } else {
    items = await convertAll(existing);
    // merge rewrite stats later
  }

  const cleanCopies = REWRITE_ONLY ? existing.cleanCopies || [] : makeCleanCopies();
  const map = buildMap(items, cleanCopies);
  const stats = rewriteSourceRefs(items, map);

  const manifest = {
    generatedAt: new Date().toISOString(),
    limitBytes: LIMIT,
    maxWidth: MAX_WIDTH,
    count: items.length,
    convertedCount: items.filter((it) => !it.existingWebp).length,
    originalTotalBytes: items.reduce((a, b) => a + b.origBytes, 0),
    webpTotalBytes: items.reduce((a, b) => a + b.webpBytes, 0),
    cleanCopies,
    rewriteStats: stats,
    items,
  };
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
  // Only the full conversion run refreshes the committed map; --rewrite is a
  // read-only post-processing pass for the extractor pipeline.
  if (!REWRITE_ONLY) fs.writeFileSync(MANIFEST_REPO, JSON.stringify(manifest, null, 2));
  summarize(items);
  console.log('rewrite:', stats.refsChanged, 'refs in', stats.filesChanged, 'files');
  console.log('manifest:', MANIFEST);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
