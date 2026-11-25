#!/usr/bin/env python3
"""Extract each captured page's Cornerstone inline CSS into app/src/styles/pages/.

Every WordPress page carries its own `cs-inline-css` block with generated
classes (m13z-*, e1439-*). The rebuild only shipped the homepage copy, so pages
rendered from captured fragments lost their page-builder layout. This script
writes one stylesheet per page containing only the rules whose selectors use a
class that does not exist in the homepage stylesheet (app/src/styles/cs.css).
Rules already provided globally are left out to keep pages small and to avoid
overriding the replica's own overrides.
"""
import glob
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'capture', 'raw')
OUT = os.path.join(ROOT, 'app', 'src', 'styles', 'pages')
HOME_CSS = os.path.join(ROOT, 'app', 'src', 'styles', 'cs.css')

STYLE_RE = re.compile(r'<style[^>]*id="cs-inline-css"[^>]*>(.*?)</style>', re.S)
CLASS_RE = re.compile(r'\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)')


def split_rules(css):
    """Yield (prelude, body) pairs at one nesting level."""
    i, n = 0, len(css)
    while i < n:
        # skip whitespace and comments
        while i < n and css[i] in ' \t\r\n':
            i += 1
        if i >= n:
            break
        if css.startswith('/*', i):
            end = css.find('*/', i + 2)
            i = n if end < 0 else end + 2
            continue
        start = i
        while i < n and css[i] not in '{;':
            i += 1
        if i >= n:
            break
        if css[i] == ';':
            # at-rule without a block (@charset, @import)
            i += 1
            continue
        prelude = css[start:i].strip()
        i += 1  # consume '{'
        depth, body_start = 1, i
        while i < n and depth:
            if css[i] == '{':
                depth += 1
            elif css[i] == '}':
                depth -= 1
            i += 1
        body = css[body_start:i - 1]
        yield prelude, body


def filter_css(css, known):
    out = []
    for prelude, body in split_rules(css):
        if prelude.startswith('@media') or prelude.startswith('@supports'):
            inner = filter_css(body, known)
            if inner.strip():
                out.append(f'{prelude}{{{inner}}}')
            continue
        if prelude.startswith('@'):
            continue  # @font-face / @keyframes are already in the global sheet
        classes = set(CLASS_RE.findall(prelude))
        if classes - known:
            out.append(f'{prelude}{{{body}}}')
    return ''.join(out)


def main():
    known = set(CLASS_RE.findall(open(HOME_CSS, encoding='utf-8').read()))
    os.makedirs(OUT, exist_ok=True)
    written = 0
    for path in sorted(glob.glob(os.path.join(RAW, '*.html'))):
        slug = os.path.splitext(os.path.basename(path))[0]
        html = open(path, encoding='utf-8', errors='ignore').read()
        m = STYLE_RE.search(html)
        if not m:
            continue
        css = m.group(1).replace('https://www.tiptophybrid.com', '')
        page_css = filter_css(css, known).strip()
        target = os.path.join(OUT, slug + '.css')
        if page_css:
            with open(target, 'w', encoding='utf-8') as fh:
                fh.write(page_css + '\n')
            written += 1
        elif os.path.exists(target):
            os.remove(target)
    print(f'wrote {written} page stylesheets to {OUT}')


if __name__ == '__main__':
    main()
