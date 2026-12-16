#!/usr/bin/env node
/**
 * Minify served CSS/JS assets in app/public that are not already minified.
 * Files named *.min.* are left alone; single-line files are treated as already
 * minified. Uses esbuild (already installed for Astro/Vite) as a transform-only
 * minifier, so no bundling or code changes happen beyond whitespace/syntax
 * shortening.
 */
const fs = require('fs');
const path = require('path');
const esbuild = require('../app/node_modules/esbuild');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'app/public');
const REPORT = '/data/tmp/opencode/tiptophybrid-minify-report.json';

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

(async () => {
  const files = walk(PUBLIC)
    .filter((f) => /\.(css|js)$/i.test(f))
    .filter((f) => !/\.min\.(css|js)$/i.test(f))
    .sort();
  const changed = [];
  const skipped = [];
  for (const f of files) {
    const before = fs.readFileSync(f, 'utf8');
    const nonEmptyLines = before.split(/\r?\n/).filter((l) => l.trim()).length;
    if (nonEmptyLines <= 1) {
      skipped.push({ file: path.relative(PUBLIC, f), reason: 'single-line (already minified)' });
      continue;
    }
    const ext = path.extname(f).toLowerCase();
    const loader = ext === '.css' ? 'css' : 'js';
    const res = await esbuild.transform(before, {
      loader,
      minify: true,
      legalComments: 'inline',
      target: loader === 'css' ? ['chrome80', 'safari13'] : ['es2018'],
      charset: 'utf8',
    });
    const after = res.code.trim() + '\n';
    if (after.length >= before.length) {
      skipped.push({ file: path.relative(PUBLIC, f), reason: 'no size reduction' });
      continue;
    }
    fs.writeFileSync(f, after);
    changed.push({
      file: path.relative(PUBLIC, f),
      beforeBytes: Buffer.byteLength(before),
      afterBytes: Buffer.byteLength(after),
      savedBytes: Buffer.byteLength(before) - Buffer.byteLength(after),
    });
    console.log(
      `${path.relative(PUBLIC, f)}: ${Buffer.byteLength(before)} -> ${Buffer.byteLength(after)} B (-${(
        (1 - Buffer.byteLength(after) / Buffer.byteLength(before)) * 100
      ).toFixed(1)}%)`
    );
  }
  const report = {
    generatedAt: new Date().toISOString(),
    changed,
    skipped,
    totals: {
      filesChanged: changed.length,
      beforeBytes: changed.reduce((a, b) => a + b.beforeBytes, 0),
      afterBytes: changed.reduce((a, b) => a + b.afterBytes, 0),
      savedBytes: changed.reduce((a, b) => a + b.savedBytes, 0),
    },
  };
  fs.mkdirSync(path.dirname(REPORT), { recursive: true });
  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log('totals:', report.totals);
  console.log('skipped (already minified/single-line):', skipped.length);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
