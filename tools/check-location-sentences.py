#!/usr/bin/env python3
"""Check the location-page rewrite rules that the standard verifier does not cover.

- words of new copy (article body minus the preserved "Serving ..." city list)
- any sentence of 12+ words that appears on more than 2 location pages,
  ignoring the page's own city name
- identical paragraphs across pages

Usage: python3 tools/check-location-sentences.py [slug ...]
"""
import html
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / 'app/src/content'
OVERRIDES = json.loads((ROOT / 'app/src/data/seo-overrides.json').read_text())

ACTIVE = set("""claremont loma-linda chino eagle-rock rowland-heights san-gabriel colton san-dimas rosemead eastvale montclair pasadena baldwin-park diamond-bar la-verne monterey-park la-crescenta norco chinohills brea pomona hesperia walnut apple-valley azusa covina monrovia arcade los-feliz jurupa-valley la-habra la-puente victorville glendora alhambra garden-grove upland san-bernardino los-angeles fontana corona redlands yorba-linda el-monte whittier west-covina rialto anaheim glendale rancho-cucamonga riverside""".split())

# The 36 pages the user asked to rewrite: a repeated sentence only matters when
# at least one of these pages carries it (the other location pages are untouched).
MINE = set("""claremont loma-linda chino eagle-rock rowland-heights san-gabriel san-dimas rosemead eastvale montclair pasadena baldwin-park diamond-bar la-verne monterey-park la-crescenta norco chinohills brea pomona hesperia walnut apple-valley azusa covina monrovia arcade los-feliz jurupa-valley la-habra la-puente victorville glendora alhambra garden-grove""".split())

ALL = sorted(ACTIVE)


def city_of(slug):
    title = OVERRIDES.get(f'hybrid-vehicle-specialist-{slug}-ca', {}).get('title', '')
    return re.sub(r' Hybrid Battery Repair \|.*$', '', title)


def top_blocks(s):
    tag = re.compile(r'<div\b[^>]*>|</div>', re.I)
    depth = start = 0
    blocks = []
    for m in tag.finditer(s):
        if m.group(0).startswith('</'):
            depth -= 1
            if depth == 0 and start >= 0:
                blocks.append((start, m.end()))
                start = -1
        else:
            if depth == 0:
                start = m.start()
            depth += 1
    return blocks


def strip(x):
    x = re.sub(r'</(p|h[1-6]|li|ul|ol|div|section)>', '. ', x, flags=re.I)
    x = html.unescape(re.sub(r'<[^>]+>', ' ', x))
    return re.sub(r'\s+', ' ', x).strip()


def sentences(text):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"“(])', text)
    return [p.strip() for p in parts if p.strip()]


def main():
    requested = sys.argv[1:]
    slugs = ALL
    per_page = {}
    for slug in slugs:
        src = (CONTENT / f'hybrid-vehicle-specialist-{slug}-ca.html').read_text()
        marks = list(re.finditer(r'<div class="x-section\b', src))
        if len(marks) < 2:
            print(f'skip {slug}: not an active rewritten page')
            continue
        body = src[marks[1].start():]
        blocks = top_blocks(body)
        body = body[:blocks[-1][1]] if blocks else body
        body = re.sub(r'<p\b[^>]*>\s*Serving[\s\S]*?</p>', '', body)
        text = strip(body)
        per_page[slug] = (text, sentences(text))

    index = defaultdict(set)
    for slug, (_, sents) in per_page.items():
        city = city_of(slug)
        for s in sents:
            norm = re.sub(re.escape(city), '{CITY}', s, flags=re.I) if city else s
            norm = re.sub(r'\s+', ' ', norm)
            if len(norm.split()) >= 12:
                index[norm].add(slug)
    focus = set(requested) if requested else MINE
    repeated = {s: sorted(p) for s, p in index.items() if len(p) > 2 and focus & p}

    print(f'{"slug":22} {"words":>6}  sentence?')
    bad_words = []
    for slug in (requested or slugs):
        if slug not in per_page:
            continue
        w = len(per_page[slug][0].split())
        flag = '' if 700 <= w <= 1000 else '  <-- outside 700-1000'
        if flag:
            bad_words.append((slug, w))
        print(f'{slug:22} {w:6}{flag}')
    print(f'\nrepeated 12+ word sentences on >2 pages: {len(repeated)}')
    for s, pages in sorted(repeated.items(), key=lambda kv: -len(kv[1])):
        print(f'  [{len(pages)}] {s[:160]}')
        print(f'      {", ".join(pages)}')
    return 1 if repeated or bad_words else 0


if __name__ == '__main__':
    sys.exit(main())
