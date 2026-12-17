#!/usr/bin/env node
/**
 * Re-compress every WebP in app/public/wp-content/uploads that is still over
 * 100 KB to under 100 KB (quality 72 -> 70, then progressive resize at q70
 * only when needed), keeping the same filename. Uses the original upload from
 * tools/image-manifest.json as the encode source when available.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('../app/node_modules/sharp');

const ROOT = path.resolve(__dirname, '..');
const UPLOADS = path.join(ROOT, 'app/public/wp-content/uploads');
const MANIFEST = path.join(ROOT, 'tools/image-manifest.json');
const REPORT = '/data/tmp/opencode/tiptophybrid-heavy-webp-report.json';
const LIMIT = 100 * 1000; // strictly under 100 KB

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

(async () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const byWebp = new Map((manifest.items || []).map((it) => [it.webp, it]));
  const files = walk(UPLOADS).filter((f) => /\.webp$/i.test(f) && fs.statSync(f).size > 100 * 1000).sort();
  const rows = [];
  for (const file of files) {
    const url = '/' + path.relative(path.join(ROOT, 'app/public'), file).split(path.sep).join('/');
    const item = byWebp.get(url);
    const origAbs = item ? path.join(ROOT, 'app/public', item.src.replace(/^\//, '')) : null;
    const sourceAbs = origAbs && fs.existsSync(origAbs) ? origAbs : file;
    const oldBytes = fs.statSync(file).size;
    const oldMeta = await sharp(file).metadata();
    let width = Math.min(oldMeta.width, 1200);
    let quality = 72;
    const actions = [];
    const tryEncode = async (w, q) => sharp(sourceAbs).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 4 }).toBuffer();
    let buf = await tryEncode(width, 72);
    if (buf.length >= LIMIT) {
      quality = 70;
      buf = await tryEncode(width, 70);
    }
    let steps = 0;
    while (buf.length >= LIMIT && width > 480 && steps < 20) {
      width = Math.max(480, Math.floor(width * 0.9));
      buf = await tryEncode(width, quality);
      steps++;
    }
    fs.writeFileSync(file, buf);
    const newMeta = await sharp(buf).metadata();
    rows.push({
      webp: url,
      oldBytes,
      oldDims: `${oldMeta.width}x${oldMeta.height}`,
      newBytes: buf.length,
      newDims: `${newMeta.width}x${newMeta.height}`,
      quality,
      resizedFrom: oldMeta.width,
      resizedTo: newMeta.width,
      under100KB: buf.length < LIMIT,
    });
    console.log(`${path.basename(file)}: ${oldBytes} -> ${buf.length} B  ${oldMeta.width}x${oldMeta.height} -> ${newMeta.width}x${newMeta.height} q${quality}`);
  }
  const summary = {
    count: rows.length,
    oldTotal: rows.reduce((a, r) => a + r.oldBytes, 0),
    newTotal: rows.reduce((a, r) => a + r.newBytes, 0),
    maxNew: Math.max(...rows.map((r) => r.newBytes)),
    overLimit: rows.filter((r) => !r.under100KB).map((r) => r.webp),
    qualityCounts: rows.reduce((a, r) => { a[`q${r.quality}`] = (a[`q${r.quality}`] || 0) + 1; return a; }, {}),
    resizedCount: rows.filter((r) => r.resizedTo !== r.resizedFrom).length,
  };
  fs.writeFileSync(REPORT, JSON.stringify({ summary, rows }, null, 2));
  console.log('SUMMARY', JSON.stringify(summary, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
