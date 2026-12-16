#!/usr/bin/env node
/**
 * Finalize <img> attributes in all captured content fragments:
 *  - width/height = intrinsic dimensions of the final asset (WebP dims after resize)
 *  - alt = short descriptive text (<100 chars)
 *  - the first large content image on each page is the hero:
 *      loading="eager", fetchpriority="high"
 *  - every other content image: loading="lazy", no fetchpriority
 *
 * A "large" image is >= 600px intrinsic width. Small inline graphics such as
 * the 300x302 QR code are not treated as page heroes.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('../app/node_modules/sharp');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const CONTENT = path.join(APP, 'src/content');
const PUBLIC = path.join(APP, 'public');
const REPORT = '/data/tmp/opencode/tiptophybrid-img-attrs.json';
const ZWSP = /\u200b/g;

const SPECIAL_ALT = {
  'Screenshot-from-2025-11-15-00-12-32.jpg': 'QR code to connect with Tip Top Hybrid',
  'Screenshot-from-2025-11-15-00-12-32.webp': 'QR code to connect with Tip Top Hybrid',
  'tiptop-hybrid-service-area-map-1024x683.webp':
    'Tip Top Hybrid service area map for Upland and nearby cities',
};

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}
function escapeAttr(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function parseTag(tag) {
  const m = tag.match(/^<img\b([\s\S]*?)\s*(\/?)>$/i);
  if (!m) throw new Error('not an img tag: ' + tag.slice(0, 80));
  const inner = m[1];
  const selfClose = m[2] === '/';
  const attrs = [];
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let a;
  while ((a = re.exec(inner))) {
    const hasValue = a[2] !== undefined || a[3] !== undefined || a[4] !== undefined;
    attrs.push({
      name: a[1],
      value: a[2] ?? a[3] ?? a[4] ?? '',
      hasValue,
    });
  }
  return { attrs, selfClose };
}

function buildTag(attrs, selfClose) {
  const inner = attrs
    .map((a) => (a.hasValue ? `${a.name}="${a.value}"` : a.name))
    .join(' ');
  return `<img ${inner}${selfClose ? ' /' : ''}>`;
}

function getAttr(attrs, name) {
  return attrs.find((a) => a.name.toLowerCase() === name);
}
function setAttr(attrs, name, value) {
  const a = getAttr(attrs, name);
  if (a) {
    a.value = String(value);
    a.hasValue = true;
  } else {
    attrs.push({ name, value: String(value), hasValue: true });
  }
}
function removeAttr(attrs, name) {
  for (let i = attrs.length - 1; i >= 0; i--) {
    if (attrs[i].name.toLowerCase() === name) attrs.splice(i, 1);
  }
}

/** Point each srcset width descriptor at the final asset's real width and drop duplicates. */
async function normalizeSrcset(raw, file, metaOf) {
  const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
  const kept = [];
  const seenW = new Set();
  const seenX = new Set();
  for (const part of parts) {
    const m = part.match(/^(\S+)\s+([\d.]+)([wx])$/i);
    if (!m) {
      kept.push(part);
      continue;
    }
    const url = m[1];
    const unit = m[3].toLowerCase();
    if (unit === 'w') {
      const local = resolveLocal(url);
      if (!fs.existsSync(local)) throw new Error(`srcset candidate missing: ${url} (in ${file})`);
      const meta = await metaOf(local);
      if (seenW.has(meta.width)) continue; // resized full-size candidate duplicates an existing width
      seenW.add(meta.width);
      kept.push(`${url} ${meta.width}w`);
    } else {
      const x = Number(m[2]);
      if (seenX.has(x)) continue;
      seenX.add(x);
      kept.push(`${url} ${m[2]}x`);
    }
  }
  return kept.join(', ');
}

function resolveLocal(src) {
  let p = src
    .replace(/^__ASSET_BASE__/, '')
    .replace(/^https?:\/\/(?:www\.)?tiptophybrid\.com/, '');
  p = p.split(/[?#]/)[0];
  if (!p.startsWith('/')) p = '/' + p;
  return path.join(PUBLIC, decodeURIComponent(p));
}

function altFromFilename(src) {
  const base = path.basename(src).replace(/\.(webp|png|jpe?g)$/i, '');
  let words = base
    .replace(/[-_]+/g, ' ')
    .replace(/\b\d{2,4}x\d{2,4}\b/g, '')
    .replace(/\b(generated image|Gemini)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!words) words = 'Tip Top Hybrid hybrid vehicle repair';
  words = words.replace(/\b\w/g, (c) => c.toUpperCase());
  if (words.length >= 100) {
    const cut = words.slice(0, 95);
    words = cut.slice(0, cut.lastIndexOf(' ') > 40 ? cut.lastIndexOf(' ') : 95).trim();
  }
  return words;
}

function chooseAlt(attrs, src) {
  const raw = getAttr(attrs, 'alt')?.value;
  const decoded = raw === undefined ? '' : decodeEntities(raw.replace(ZWSP, '')).replace(/\s+/g, ' ').trim();
  // Existing alt is good: non-empty, under 100 chars, not just a filename/placeholder.
  if (decoded && decoded.length < 100 && !/^img[_-]?\d+$/i.test(decoded)) return decoded;
  // Very long alt: prefer a known concise replacement, otherwise trim at a word boundary.
  if (decoded && decoded.length >= 100) {
    const base = path.basename(src);
    if (SPECIAL_ALT[base]) return SPECIAL_ALT[base];
    const cut = decoded.slice(0, 95);
    return cut.slice(0, cut.lastIndexOf(' ') > 50 ? cut.lastIndexOf(' ') : 95).trim();
  }
  const base = path.basename(src);
  return SPECIAL_ALT[base] || altFromFilename(src);
}

(async () => {
  const files = fs.readdirSync(CONTENT).filter((f) => f.endsWith('.html')).sort();
  const metaCache = new Map();
  const metaOf = async (p) => {
    if (!metaCache.has(p)) metaCache.set(p, await sharp(p).metadata());
    return metaCache.get(p);
  };

  const report = { pages: files.length, totalImgs: 0, modifiedPages: 0, changes: [], heroes: [], errors: [] };
  const specialAltUsage = [];
  const missingFiles = [];

  for (const file of files) {
    const fp = path.join(CONTENT, file);
    const before = fs.readFileSync(fp, 'utf8');
    const matches = [...before.matchAll(/<img\b[^>]*>/gi)];
    if (!matches.length) continue;

    // Gather metadata first so the hero decision is based on real dimensions.
    const parsed = [];
    for (const m of matches) {
      const { attrs, selfClose } = parseTag(m[0]);
      const srcAttr = getAttr(attrs, 'src');
      const src = srcAttr ? srcAttr.value : '';
      const local = resolveLocal(src);
      if (!fs.existsSync(local)) {
        missingFiles.push({ file, src, local: path.relative(ROOT, local) });
        parsed.push({ attrs, selfClose, src, dims: null });
        continue;
      }
      const meta = await metaOf(local);
      parsed.push({ attrs, selfClose, src, dims: { width: meta.width, height: meta.height } });
    }

    const heroIdx = parsed.findIndex((p) => p.dims && p.dims.width >= 600);
    let out = before;
    const replacements = new Array(parsed.length).fill(null);
    let changeCount = 0;

    for (let idx = 0; idx < parsed.length; idx++) {
      const p = parsed[idx];
      const { attrs, selfClose, src, dims } = p;
      if (!dims) continue;
      const beforeStr = matches[idx][0];
      const oldAlt = decodeEntities(getAttr(attrs, 'alt')?.value || '');
      const newAlt = chooseAlt(attrs, src);
      setAttr(attrs, 'width', dims.width);
      setAttr(attrs, 'height', dims.height);
      setAttr(attrs, 'alt', escapeAttr(newAlt));

      const srcsetAttr = getAttr(attrs, 'srcset');
      if (srcsetAttr) {
        srcsetAttr.value = escapeAttr(await normalizeSrcset(srcsetAttr.value, file, metaOf));
      }

      if (idx === heroIdx) {
        setAttr(attrs, 'loading', 'eager');
        setAttr(attrs, 'fetchpriority', 'high');
        report.heroes.push({ page: file, src, width: dims.width, height: dims.height, alt: newAlt });
      } else {
        setAttr(attrs, 'loading', 'lazy');
        removeAttr(attrs, 'fetchpriority');
      }
      // Keep a stable, readable attribute order: width, height near the front is not required.
      const afterStr = buildTag(attrs, selfClose);
      if (afterStr !== beforeStr) {
        replacements[idx] = afterStr;
        changeCount++;
        const base = path.basename(src);
        if (SPECIAL_ALT[base] || oldAlt !== newAlt) {
          report.changes.push({
            page: file,
            imgIndex: idx,
            src,
            hero: idx === heroIdx,
            before: { alt: oldAlt, width: getAttr(parseTag(beforeStr).attrs, 'width')?.value, height: getAttr(parseTag(beforeStr).attrs, 'height')?.value, loading: getAttr(parseTag(beforeStr).attrs, 'loading')?.value, fetchpriority: getAttr(parseTag(beforeStr).attrs, 'fetchpriority')?.value },
            after: { alt: newAlt, width: dims.width, height: dims.height, loading: idx === heroIdx ? 'eager' : 'lazy', fetchpriority: idx === heroIdx ? 'high' : null },
          });
        }
        if (SPECIAL_ALT[base]) specialAltUsage.push({ page: file, base, alt: newAlt });
      }
    }

    // Replace tags from the end so earlier offsets stay valid.
    for (let idx = matches.length - 1; idx >= 0; idx--) {
      const m = matches[idx];
      const r = replacements[idx];
      if (r) out = out.slice(0, m.index) + r + out.slice(m.index + m[0].length);
    }
    if (out !== before) {
      fs.writeFileSync(fp, out);
      report.modifiedPages++;
    }
    report.totalImgs += parsed.length;
  }

  report.missingFiles = missingFiles;
  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log('pages:', report.pages, 'images:', report.totalImgs, 'modified pages:', report.modifiedPages);
  console.log('heroes:', report.heroes.length, 'special-alt imgs:', specialAltUsage.length, 'missing files:', missingFiles.length);
  for (const e of missingFiles) console.log('  MISSING', e);
  console.log('report:', REPORT);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
