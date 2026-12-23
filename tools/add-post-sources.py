#!/usr/bin/env python3
"""Add a short, checked "Sources" block to blog posts with technical or safety claims.

Only links verified to return 200 from this environment are used:
Toyota Hybrid, Toyota Prius, Toyota Owners, DOE AFDC, EPA Green Vehicle Guide.
The block is inserted inside the post (before its JSON-LD or closing </article>)
and skipped when a post already has one.

Usage: python3 tools/add-post-sources.py [--dry-run]
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / 'app/src/content'
PAGES = ROOT / 'app/src/data/pages.json'

TOYOTA_HYBRID = ('https://www.toyota.com/hybrid/', 'Toyota Hybrid')
TOYOTA_PRIUS = ('https://www.toyota.com/prius/', 'Toyota Prius')
TOYOTA_OWNERS = ('https://www.toyota.com/owners/', 'Toyota Owners')
DOE = ('https://afdc.energy.gov/vehicles', 'U.S. Department of Energy, Alternative Fuels Data Center')
EPA = ('https://www.epa.gov/greenvehicles', 'U.S. EPA, Green Vehicle Guide')


def choose(slug: str, headings: str):
    text = (slug + ' ' + headings).lower()
    if 'prius' in text:
        return [TOYOTA_PRIUS, DOE]
    if any(k in text for k in ('battery', 'inverter', 'high-voltage', 'p0a80', 'transaxle')):
        return [TOYOTA_HYBRID, DOE]
    if any(k in text for k in ('brake', 'actuator', 'safety', 'warning', 'not start', 'shaking')):
        return [TOYOTA_HYBRID, TOYOTA_OWNERS]
    if any(k in text for k in ('fuel', 'economy', 'mpg', 'emission', 'weather', 'city-vs', 'oil')):
        return [EPA, DOE]
    return [DOE, TOYOTA_HYBRID]


def block(sources):
    items = ' '.join(f'<a href="{url}" rel="noopener">{label}</a>.' for url, label in sources)
    return ('\n<div class="post-sources"><p><strong>Sources:</strong> ' + items +
            ' These official pages explain hybrid technology, maintenance and efficiency in more detail.</p></div>\n')


def main():
    dry = '--dry-run' in sys.argv
    pages = json.loads(PAGES.read_text())
    done, skipped = 0, 0
    seen = set()
    for page in pages:
        seo = page.get('seo') or {}
        slug = page['slug']
        if not seo.get('published') or page.get('template') != 'entry-content':
            continue
        if slug == 'get-in-touch-upland-auto-body-car-repair-services' or slug in seen:
            continue
        path = CONTENT / f'{slug}.html'
        if not path.exists():
            continue
        seen.add(slug)
        html = path.read_text()
        if 'post-sources' in html:
            skipped += 1
            continue
        src = choose(slug, ' '.join(page.get('headings') or []))
        add = block(src)
        positions = [html.rfind('</article>'), html.rfind('<script type="application/ld+json">')]
        positions = [p for p in positions if p >= 0]
        pos = min(positions) if positions else len(html)
        html = html[:pos] + add + html[pos:]
        if not dry:
            path.write_text(html)
        done += 1
    print(f'{"would add" if dry else "added"} sources to {done} posts, skipped {skipped}')


if __name__ == '__main__':
    main()
