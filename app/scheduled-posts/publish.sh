#!/usr/bin/env bash
# Publish one scheduled Tip Top Hybrid blog post and deploy the site.
# Usage: publish.sh <slug> [--dryrun]
# Requires BUNNY_API_KEY in the environment for the CDN purge.
set -euo pipefail
SLUG="${1:?slug required}"
DRY="${2:-}"
APP=/work/tiptophybrid.com/app
LOG="$APP/scheduled-posts/publish.log"

exec >>"$LOG" 2>&1
echo "=== $(date -Is) publishing $SLUG (dryrun=${DRY:-no})"

python3 - "$SLUG" <<'PY'
import json, re, sys, html
slug = sys.argv[1]
APP = '/work/tiptophybrid.com/app'
sched = json.load(open(APP + '/scheduled-posts/posts.json'))
entry = next(p for p in sched if p['slug'] == slug)
# Future-post guard: every post uses the standard single-post template and body classes.
entry['template'] = 'entry-content'
if not (entry.get('bodyClass') or '').strip():
    entry['bodyClass'] = (f'wp-singular single single-post post-{slug} post-{slug} category-blog '
                          'wp-theme-pro x-integrity x-full-width-layout-active elementor-default')
# Future-post guard: the layout adds the single canonical BlogPosting (author Jacob Hilo).
# Drop any Article / BlogPosting / NewsArticle node shipped inside the content fragment so a
# post can never render a second, differently-authored article schema.
frag_path = f'{APP}/src/content/{slug}.html'
if __import__('os').path.exists(frag_path):
    frag = open(frag_path).read()
    def _clean(node):
        if isinstance(node, list):
            return [y for y in (_clean(x) for x in node) if y is not None]
        if isinstance(node, dict):
            if node.get('@type') in ('Article', 'BlogPosting', 'NewsArticle'):
                return None
            if isinstance(node.get('@graph'), list):
                node['@graph'] = [y for y in (_clean(x) for x in node['@graph']) if y is not None]
            return node
        return node
    def _strip(m):
        try:
            obj = json.loads(m.group(2))
        except Exception:
            return m.group(0)
        cleaned = _clean(obj)
        if not cleaned or (isinstance(cleaned, dict) and cleaned.get('@graph') == []):
            return ''
        return m.group(1) + json.dumps(cleaned, indent=1, ensure_ascii=False) + m.group(3)
    new_frag = re.sub(r'(<script type="application/ld\+json">\s*)(\{.*?\})(\s*</script>)', _strip, frag, flags=re.S)
    if new_frag != frag:
        open(frag_path, 'w').write(new_frag)
        print('fragment: removed duplicate article schema')
pages = json.load(open(APP + '/src/data/pages.json'))
if not any(p['slug'] == slug for p in pages):
    pages.append(entry)
    json.dump(pages, open(APP + '/src/data/pages.json', 'w'), indent=2, ensure_ascii=False)
    print('pages.json: added', slug)
else:
    print('pages.json: already present', slug)

archive = APP + '/src/content/blogs.html'
h = open(archive).read()
if f'<article id="post-{slug}"' not in h:
    frag = open(f'{APP}/src/content/{slug}.html').read()
    m = re.search(r'<p class="wp-block-paragraph">(.*?)</p>', frag, re.S)
    text = html.unescape(re.sub('<[^>]+>', '', m.group(1))) if m else ''
    if len(text) > 180:
        text = text[:180].rsplit(' ', 1)[0] + ' …'
    title = html.escape(html.unescape(entry.get('title') or entry['seo']['title']))
    t_attr = title.replace('&', '&amp;').replace('"', '&quot;')
    img = entry['image_slug'] + '.webp'
    card = f'''<article id="post-{slug}" class="post type-post status-publish format-standard hentry category-uncategorized">
  <div class="entry-featured">
    <a href="__ASSET_BASE__/{slug}/" class="entry-thumb" title="Permalink to: &quot;{t_attr}&quot;"><img width="1200" height="675" src="__ASSET_BASE__/wp-content/uploads/2026/12/{img}" class="attachment-entry-fullwidth size-entry-fullwidth wp-post-image" alt="{title}" decoding="async" loading="lazy"></a>  </div>
  <div class="entry-wrap">
<header class="entry-header">
    <h2 class="entry-title">
    <a href="__ASSET_BASE__/{slug}/" title="Permalink to: &quot;{t_attr}&quot;">{title}</a>
  </h2>
    </header>
<div class="entry-content excerpt">
  <p>{html.escape(text)}</p>
<div><a href="__ASSET_BASE__/{slug}/" class="more-link">Read more about {title}</a></div>
</div>
  </div>
</article>'''
    i = h.find('<article')
    h = h[:i] + card + '\n' + h[i:]
    open(archive, 'w').write(h)
    print('archive: card inserted')
else:
    print('archive: card already present')
PY

cd "$APP"
npm run build >/dev/null 2>&1 && echo "build: ok"

# Future-post guard: verify the built post uses the standard template, header and single BlogPosting.
python3 - "$SLUG" <<'POSTCHECK'
import json, re, sys
slug = sys.argv[1]
html = open(f'/work/tiptophybrid.com/app/dist/{slug}/index.html').read()
errs = []
body = re.search(r'<body[^>]*class="([^"]*)"', html)
bc = body.group(1) if body else ''
for cls in ('single-post', 'category-blog', 'wp-theme-pro'):
    if cls not in bc:
        errs.append('body class missing ' + cls)
if '<header id="masthead"' not in html:
    errs.append('site header #masthead missing')
nodes = []
def walk(n):
    if isinstance(n, dict):
        if n.get('@type'):
            nodes.append(n)
        for k in ('@graph', 'mainEntity', 'itemListElement'):
            if k in n:
                for x in (n[k] if isinstance(n[k], list) else [n[k]]):
                    walk(x)
    elif isinstance(n, list):
        for x in n: walk(x)
for b in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S):
    try: walk(json.loads(b))
    except Exception: pass
bps = [n for n in nodes if n.get('@type') == 'BlogPosting']
arts = [n for n in nodes if n.get('@type') in ('Article', 'NewsArticle')]
if len(bps) != 1:
    errs.append(f'expected 1 BlogPosting, found {len(bps)}')
else:
    a = bps[0].get('author')
    if not (isinstance(a, dict) and a.get('@type') == 'Person' and a.get('name') == 'Jacob Hilo'):
        errs.append('BlogPosting author is not Person Jacob Hilo: ' + json.dumps(a)[:80])
if arts:
    errs.append(f'found {len(arts)} Article/NewsArticle schema node(s)')
if errs:
    print('POST CHECK FAILED: ' + '; '.join(errs))
    sys.exit(1)
print('post check: ok (standard body classes, #masthead header, 1 BlogPosting by Jacob Hilo)')
POSTCHECK

if [[ "$DRY" == "--dryrun" ]]; then
  echo "dryrun: not deploying"
  exit 0
fi

cd /work
bash scripts/bunny/deploy.sh tiptophybrid.com --purge >/dev/null 2>&1 && echo "deploy: ok"
CODE=$(curl -s -o /dev/null -w '%{http_code}' "https://www.tiptophybrid.com/$SLUG/")
echo "live check: $CODE https://www.tiptophybrid.com/$SLUG/"
[[ "$CODE" == "200" ]]
