#!/usr/bin/env python3
"""Remove the old clickboostmedia Person from the captured JSON-LD.

For every page in app/src/data/pages.json, drop Person nodes named
"clickboostmedia" (or pointing at /author/clickboostmedia/), any property that
references their @id, and any leftover string with that URL. Both the parsed
`jsonld` and the rendered `jsonldRaw` copies are kept in sync.

Usage: python3 tools/clean-blog-schema.py
"""
import json
from pathlib import Path

PAGES = Path(__file__).resolve().parent.parent / 'app/src/data/pages.json'


def bad_person(node):
    if not isinstance(node, dict) or node.get('@type') != 'Person':
        return False
    return 'clickboostmedia' in json.dumps(node).lower()


def clean(node, dropped_ids):
    if isinstance(node, list):
        out = []
        for item in node:
            if bad_person(item):
                if item.get('@id'):
                    dropped_ids.add(item['@id'])
                continue
            out.append(clean(item, dropped_ids))
        return out
    if isinstance(node, dict):
        out = {}
        for key, value in node.items():
            if key == 'author' and isinstance(value, dict) and value.get('@id') in dropped_ids:
                continue
            if isinstance(value, str) and 'clickboostmedia' in value:
                continue
            out[key] = clean(value, dropped_ids)
        return out
    return node


def main():
    pages = json.loads(PAGES.read_text())
    changed = 0
    for page in pages:
        dropped = set()
        # collect ids first so references can be removed in the same pass
        for block in page.get('jsonldRaw', []):
            try:
                clean(json.loads(block), dropped)
            except json.JSONDecodeError:
                pass
        for block in page.get('jsonld', []):
            clean(block, dropped)
        if not dropped and 'clickboostmedia' not in json.dumps(page.get('jsonld')):
            continue
        raw = []
        for block in page.get('jsonldRaw', []):
            try:
                obj = json.loads(block)
            except json.JSONDecodeError:
                raw.append(block)
                continue
            obj = clean(obj, dropped)
            raw.append(json.dumps(obj, ensure_ascii=False, separators=(',', ':')))
        page['jsonldRaw'] = raw
        page['jsonld'] = clean(page.get('jsonld', []), dropped)
        changed += 1
    PAGES.write_text(json.dumps(pages, indent=2, ensure_ascii=False) + '\n')
    print(f'cleaned {changed} pages')


if __name__ == '__main__':
    main()
