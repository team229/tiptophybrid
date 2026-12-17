#!/usr/bin/env node
/** Compare Part A asset/speed metrics between baseline (optional) and current build. */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'app', 'dist');
const BASELINE = '/data/tmp/opencode/tipto-baseline/app/dist';
const OUT = '/data/tmp/opencode/tiptophybrid-speed-verify.json';
const PAGES = {
  home: '/index.html',
  blog: '/how-long-does-a-toyota-hybrid-battery-last/index.html',
  location: '/hybrid-vehicle-specialist-upland-ca/index.html',
  'free-estimate': '/free-estimate/index.html',
};

function analyze(dist, rel) {
  const file = path.join(dist, rel);
  const html = fs.readFileSync(file, 'utf8');
  const raw = Buffer.byteLength(html);
  const gzip = zlib.gzipSync(Buffer.from(html), { level: 9 }).length;
  const inlineCss = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].reduce((n, m) => n + Buffer.byteLength(m[1]), 0);
  const inlineJs = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].reduce((n, m) => n + Buffer.byteLength(m[1]), 0);
  const localScripts = [...html.matchAll(/<script\b[^>]*\bsrc="(\/[^"]+)"/gi)].map((m) => {
    const src = m[1].replace(/&amp;/g, '&');
    const p = path.join(dist, src.split('?')[0]);
    return { src, bytes: fs.existsSync(p) ? fs.statSync(p).size : 0 };
  });
  const styleLinks = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/gi)].map((m) => m[1]);
  const globalCss = [...html.matchAll(/<link\b[^>]*rel="preload"[^>]*as="style"[^>]*href="(\/[^"]+\.css)"[^>]*>/gi)].map((m) => m[1])[0] || null;
  const globalCssPath = globalCss ? path.join(dist, globalCss.split('?')[0]) : null;
  const home = rel === '/index.html';
  const hero = html.match(/<img\b[^>]*class="home-hero-img"[^>]*>/i)?.[0] || '';
  const heroSrc = hero.match(/\bsrc="([^"]+)"/i)?.[1] || '';
  const imgPreloads = [...html.matchAll(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*href="([^"]+)"[^>]*>/gi)].map((m) => m[1]);
  return {
    htmlRawBytes: raw,
    htmlGzipBytes: gzip,
    inlineCssBytes: inlineCss,
    inlineJsBytes: inlineJs,
    localScriptCount: localScripts.length,
    localScriptBytes: localScripts.reduce((n, s) => n + s.bytes, 0),
    localScripts: localScripts.map((s) => s.src),
    stylesheetLinks: styleLinks.length,
    nonBlockingGlobalCss: globalCss,
    globalCssBytes: globalCssPath && fs.existsSync(globalCssPath) ? fs.statSync(globalCssPath).size : 0,
    homepageHeroImg: home ? { present: !!hero, src: heroSrc, lazy: /loading="lazy"/i.test(hero), fetchpriority: /fetchpriority="high"/i.test(hero), preloadedMatch: imgPreloads.includes(heroSrc) } : null,
    preloadImageHrefs: imgPreloads,
    fontPreload: /<link\b(?=[^>]*rel="preload")(?=[^>]*as="font")(?=[^>]*href="\/wp-content\/fonts\/g-poppins-2\.woff2")[^>]*>/i.test(html),
    title: (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '',
    h1: (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || '',
  };
}

const report = { baselineAvailable: fs.existsSync(path.join(BASELINE, 'index.html')), before: {}, after: {}, checks: {} };
for (const [name, rel] of Object.entries(PAGES)) {
  report.after[name] = analyze(DIST, rel);
  if (report.baselineAvailable) report.before[name] = analyze(BASELINE, rel);
}
const a = report.after;
report.checks = {
  homeHeroIsImgNotLazy: a.home.homepageHeroImg?.present === true && a.home.homepageHeroImg?.lazy === false,
  homeHeroPreloadMatches: a.home.homepageHeroImg?.present === true && a.home.homepageHeroImg?.preloadedMatch === true,
  homeHeroFetchPriorityHigh: a.home.homepageHeroImg?.fetchpriority === true,
  fontPreloaded: Object.values(a).every((x) => x.fontPreload),
  globalCssNonBlocking: Object.values(a).every((x) => !!x.nonBlockingGlobalCss),
  locationOnlyCoreScripts: a.location.localScriptCount === 4,
  blogOnlyCoreScripts: a.blog.localScriptCount === 4,
  formPageScriptsReduced: a['free-estimate'].localScriptCount === 4,
};
fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
