#!/usr/bin/env python3
"""Splice authored location-page copy into the existing hero/design.

Usage: python3 tools/build-location-pages.py <authored.json>

The JSON is a list of entries. Each entry keeps the existing hero section and
the existing "Serving ..." city-list paragraph from app/src/content and replaces
the article body with the authored copy, then updates app/src/data/location-faqs.ts
with the same FAQ strings (visible text and JSON-LD come from one source).

Entry fields: slug, city, intro[], route[], problems[], servicesIntro,
services {path: description}, popular, faqs [[q,a]], ctaHtml, nearbyNote,
nearby [slug].
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / 'app/src/content'
FAQ_TS = ROOT / 'app/src/data/location-faqs.ts'
OVERRIDES = json.loads((ROOT / 'app/src/data/seo-overrides.json').read_text())
SHOP = '1894 W 9th St, Upland, CA 91786'

SERVICE_NAMES = {
    '/toyota-prius-battery-repair-replacement/': 'Hybrid battery repair and replacement',
    '/inverter-water-pump-service/': 'Inverter water pump service',
    '/inverter-brake-actuator-repair/': 'Brake actuator and inverter repair',
    '/hybrid-transaxle-drivetrain-service/': 'Hybrid transaxle and drivetrain service',
    '/high-voltage-system-repair/': 'High-voltage system repair',
    '/hybrid-engine-transmission-replacement/': 'Hybrid engine and transmission replacement',
}
H2 = 'mt-10 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl'
P = 'mt-4 text-[1.02rem] leading-[1.8] text-slate-700'
LI_LINK = 'font-semibold text-green-800 underline decoration-green-300 underline-offset-2 hover:text-green-600'


def city_of(slug):
    title = OVERRIDES.get(f'hybrid-vehicle-specialist-{slug}-ca', {}).get('title', '')
    return re.sub(r' Hybrid Battery Repair \|.*$', '', title)


def esc(t):
    return html.escape(t, quote=False)


def para(t):
    return f'<p class="{P}">{t}</p>'


def h2(t):
    return f'<h2 class="{H2}">{t}</h2>'


def build(e):
    slug, city = e['slug'], e['city']
    path = CONTENT / f'hybrid-vehicle-specialist-{slug}-ca.html'
    src = path.read_text()
    # keep the hero section (everything before the second top-level x-section)
    marks = list(re.finditer(r'<div class="x-section\b', src))
    if len(marks) < 2:
        raise SystemExit(f'expected hero + article sections in {path}')
    hero = src[:marks[1].start()].rstrip() + '\n\n'
    serving = re.search(r'<p\b[^>]*>\s*Serving[\s\S]*?</p>', src)
    if not serving:
        raise SystemExit(f'no Serving block in {path}')
    serving_block = serving.group(0)

    parts = ['<div class="x-section">', '  <div class="mx-auto max-w-4xl px-5 py-10">']
    parts.append('    ' + h2(f'Hybrid Repair for {esc(city)} Drivers'))
    for t in e['intro']:
        parts.append('    ' + para(t))
    parts.append('    <div class="mt-4 text-sm leading-relaxed text-slate-600">')
    parts.append(serving_block)
    parts.append('    </div>')
    parts.append('    ' + h2(f'Getting to Our Upland Shop from {esc(city)}'))
    for t in e['route']:
        parts.append('    ' + para(t))
    parts.append('    ' + h2(f'Hybrid Problems We See from {esc(city)} Drivers'))
    for t in e['problems']:
        parts.append('    ' + para(t))
    parts.append('    ' + h2(f'Services for {esc(city)} Hybrid Owners'))
    parts.append('    ' + para(e['servicesIntro']))
    parts.append('    <ul class="mt-4 list-disc space-y-2 pl-5 text-[1.02rem] leading-[1.8] text-slate-700">')
    for href, desc in e['services'].items():
        parts.append(f'      <li><a class="{LI_LINK}" href="{href}">{SERVICE_NAMES[href]}</a> \u2014 {desc}</li>')
    parts.append('    </ul>')
    parts.append('    ' + h2(f'Popular Hybrids We Service in {esc(city)}'))
    parts.append('    ' + para(e['popular']))
    parts.append('    ' + h2(f'Frequently Asked Questions for {esc(city)} Hybrid Owners'))
    parts.append('    <div class="mt-5 space-y-6">')
    for q, a in e['faqs']:
        parts.append('      <div>')
        parts.append(f'        <h3 class="text-lg font-bold text-slate-900">{esc(q)}</h3>')
        parts.append(f'        <p class="mt-2 text-[1.02rem] leading-[1.8] text-slate-700">{esc(a)}</p>')
        parts.append('      </div>')
    parts.append('    </div>')
    parts.append('    ' + h2(f'Book Hybrid Service for Your {esc(city)} Vehicle'))
    parts.append('    ' + para(e['ctaHtml']))
    parts.append('    ' + h2('Nearby Cities We Also Serve'))
    links = ', '.join(
        f'<a class="{LI_LINK}" href="/hybrid-vehicle-specialist-{n}-ca/">{esc(city_of(n))}</a>'
        for n in e['nearby'])
    parts.append('    ' + para(f'{e["nearbyNote"]} {links}.'))
    parts.append('  </div>')
    parts.append('</div>')
    path.write_text(hero + '\n'.join(parts) + '\n')


def update_faqs(entries):
    ts = FAQ_TS.read_text()
    for e in entries:
        slug = f'hybrid-vehicle-specialist-{e["slug"]}-ca'
        body = ',\n'.join(
            '    { q: ' + json.dumps(q, ensure_ascii=False) + ', a: ' + json.dumps(a, ensure_ascii=False) + ' }'
            for q, a in e['faqs'])
        block = f"  '{slug}': [\n{body},\n  ]"
        pat = re.compile(r"  '" + re.escape(slug) + r"': \[[\s\S]*?\n  \]")
        if not pat.search(ts):
            raise SystemExit(f'FAQ entry not found: {slug}')
        ts = pat.sub(lambda m: block, ts, count=1)
    FAQ_TS.write_text(ts)


def main():
    entries = json.loads(Path(sys.argv[1]).read_text())
    for e in entries:
        e.setdefault('city', city_of(e['slug']))
        build(e)
    update_faqs(entries)
    print(f'wrote {len(entries)} pages')


if __name__ == '__main__':
    main()
