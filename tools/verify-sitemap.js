#!/usr/bin/env node
/** Validate the built sitemap.xml: lastmod everywhere, clean format, live 200 pages only. */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const DIST = path.join(APP, 'dist');
const OUT = '/data/tmp/opencode/tiptophybrid-sitemap-verify.json';
const ORIGIN = 'https://www.tiptophybrid.com';
const TODAY = '2026-12-17';
const OLD_BLOGS = [
  'how-long-do-hybrid-batteries-last',
  'how-long-does-a-hybrid-battery-really-last-signs-its-time-for-replacement',
  'how-to-extend-the-life-of-a-hybrid-car-battery',
  'oem-vs-reconditioned-hybrid-batteries-which-one-should-you-choose',
  'hybrid-battery-reconditioning-vs-replacement-which-option-saves-you-more-money',
  'toyota-prius-hybrid-battery-replacement-cost-2026',
  'where-to-get-affordable-hybrid-battery-replacement-near-you',
  'what-is-a-hybrid-transaxle-and-why-does-it-fail',
  'toyota-prius-not-starting-but-dashboard-lights-are-on-common-causes-and-what-to-do',
  'can-a-prius-hybrid-battery-be-repaired-instead-of-replaced',
];
const KEEP = [
  'how-long-does-a-toyota-hybrid-battery-last',
  'how-to-extend-the-life-of-your-hybrid-battery-and-avoid-expensive-repairs',
  'new-vs-reconditioned-hybrid-battery-which-one-should-you-choose',
  'hybrid-battery-replacement-cost',
  'what-does-a-hybrid-transaxle-do-when-it-fails',
  'why-your-toyota-prius-wont-start-7-hidden-hybrid-issues-explained',
  'how-to-tell-if-your-prius-needs-a-new-hybrid-battery-or-just-a-repair',
];
const RETIRED = ['rollin-heights', 'pinon-hills', 'phelan', 'hunters-ridge', 'sierra-lakes', 'cajon-junction', 'wrightwood', 'nealeys', 'crestline', 'baldy-mesa', 'glen-helen', 'lugo', 'alray', 'helendale', 'muscoy', 'lytle-creek', 'lake-arrowhead', 'oak-hills', 'adelanto', 'etiwanda'];
const OLD_CONTACT = 'get-in-touch-upland-auto-body-car-repair-services';

const xml = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
const rows = urls.map((u) => ({
  loc: (u.match(/<loc>([^<]+)<\/loc>/) || [])[1] || '',
  lastmods: [...u.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]),
  hasChangefreq: /<changefreq>/.test(u),
  hasPriority: /<priority>/.test(u),
}));
const now = new Date();
const lastmodRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+00:00$/;
const invalidLastmod = [];
const futureLastmod = [];
for (const r of rows) {
  if (r.lastmods.length !== 1 || !lastmodRe.test(r.lastmods[0])) invalidLastmod.push({ loc: r.loc, lastmods: r.lastmods });
  else {
    const t = new Date(r.lastmods[0]);
    if (Number.isNaN(t.getTime()) || t.getTime() > now.getTime() + 5 * 60 * 1000) futureLastmod.push({ loc: r.loc, lastmod: r.lastmods[0] });
  }
}
const allLastmods = rows.flatMap((r) => r.lastmods);
const locSet = new Set(rows.map((r) => r.loc));
const oldIncluded = [...OLD_BLOGS, ...RETIRED.map((s) => `hybrid-vehicle-specialist-${s}-ca`), OLD_CONTACT].filter((s) => [...locSet].some((l) => l.includes(`/${s}/`)));
const missingKeep = KEEP.filter((k) => !locSet.has(`${ORIGIN}/${k}/`));
const missingLive = [];
for (const r of rows) {
  if (!r.loc.startsWith(ORIGIN + '/')) { missingLive.push(r.loc); continue; }
  const rel = r.loc.slice((ORIGIN + '/').length);
  const candidate = rel === '' ? path.join(DIST, 'index.html') : path.join(DIST, rel, 'index.html');
  if (!fs.existsSync(candidate)) missingLive.push(r.loc);
}
const todayCount = allLastmods.filter((d) => d.startsWith(TODAY)).length;
const earlierCount = allLastmods.length - todayCount;
const byDate = {};
for (const d of allLastmods) { const k = d.slice(0, 10); byDate[k] = (byDate[k] || 0) + 1; }

const report = {
  urlCount: rows.length,
  uniqueLocs: locSet.size,
  urlsWithExactlyOneLastmod: rows.filter((r) => r.lastmods.length === 1).length,
  changefreqCount: rows.filter((r) => r.hasChangefreq).length,
  priorityCount: rows.filter((r) => r.hasPriority).length,
  invalidLastmodCount: invalidLastmod.length,
  futureLastmodCount: futureLastmod.length,
  allLastmodFormatValid: invalidLastmod.length === 0,
  allLastmodNotFuture: futureLastmod.length === 0,
  todayDate: TODAY,
  todayCount,
  earlierCount,
  dateCounts: byDate,
  distinctLastmods: [...new Set(allLastmods)],
  includesAllSevenKeep: missingKeep.length === 0,
  missingKeep,
  includesServiceAreas: locSet.has(`${ORIGIN}/service-areas/`),
  excludedOldAndRetired: oldIncluded.length === 0,
  oldIncluded,
  everyUrlHasLiveBuiltPage: missingLive.length === 0,
  missingLive,
  hasUrlset: /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/.test(xml),
  sample: rows.slice(0, 3),
};
const fails = [];
if (report.urlCount !== 127 || report.uniqueLocs !== 127) fails.push('urlCount');
if (report.urlsWithExactlyOneLastmod !== 127 || !report.allLastmodFormatValid) fails.push('lastmod');
if (!report.allLastmodNotFuture) fails.push('future');
if (report.changefreqCount || report.priorityCount) fails.push('changefreq/priority');
if (todayCount !== 127) fails.push('todayCount');
if (!report.includesAllSevenKeep || !report.includesServiceAreas || !report.excludedOldAndRetired) fails.push('urlSet');
if (!report.everyUrlHasLiveBuiltPage) fails.push('livePages');
if (!report.hasUrlset) fails.push('xml');
fs.writeFileSync(OUT, JSON.stringify({ report, fails }, null, 2));
console.log(JSON.stringify({ report, fails }, null, 2));
process.exit(fails.length ? 1 : 0);
