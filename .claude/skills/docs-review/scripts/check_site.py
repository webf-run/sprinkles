#!/usr/bin/env python3
"""Checks the built docs site (`pnpm run build:site` writes dist-site/).

Reports every internal link or anchor that doesn't resolve, and, for the
pages given with --pages, each page's title and its h2 and h3 headings.

Usage, from the repo root:
  python3 .claude/skills/docs-review/scripts/check_site.py
  python3 .claude/skills/docs-review/scripts/check_site.py --pages /styling/basic /layout/card

Exits with 1 when a link or anchor is broken.
"""
import argparse
import html
import os
import re
import sys


def load(dist):
    pages = {}
    for root, _, files in os.walk(dist):
        for name in files:
            if not name.endswith('.html'):
                continue
            path = os.path.join(root, name)[len(dist):]
            url = path[: -len('/index.html')] if path.endswith('/index.html') else path[:-5]
            with open(os.path.join(root, name), encoding='utf8') as f:
                pages[url or '/'] = f.read()
    return pages


def text(fragment):
    return html.unescape(re.sub(r'<[^>]+>', '', fragment)).strip()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--dist', default='dist-site')
    parser.add_argument('--pages', nargs='*', default=[])
    args = parser.parse_args()

    if not os.path.isdir(args.dist):
        sys.exit(f'{args.dist} not found: run `pnpm run build:site` first')

    pages = load(args.dist.rstrip('/'))
    ids = {url: set(re.findall(r'\sid="([^"]+)"', page)) for url, page in pages.items()}

    broken = set()
    for url, page in pages.items():
        for path, anchor in re.findall(r'href="(/[^"#?]*)(#[^"]*)?"', page):
            path = html.unescape(path).rstrip('/') or '/'
            if path.startswith('/_astro') or '.' in path.split('/')[-1]:
                continue
            if path not in pages:
                broken.add((url, path + anchor, 'no such page'))
            elif anchor and anchor[1:] not in ids[path]:
                broken.add((url, path + anchor, 'no such heading'))

    for page, target, why in sorted(broken):
        print(f'broken link on {page}: {target} ({why})')
    print(f'{len(pages)} pages, {len(broken)} broken links')

    for url in args.pages:
        page = pages.get(url.rstrip('/') or '/')
        if page is None:
            print(f'\n{url}: not built')
            continue
        title = re.search(r'<h1[^>]*id="_top"[^>]*>(.*?)</h1>', page, re.S)
        print(f'\n{url}: "{text(title.group(1)) if title else "(no title)"}"')
        # Starlight wraps the page's own headings; headings inside live
        # examples aren't wrapped, so they're left out.
        pattern = r'<div class="sl-heading-wrapper level-h([23])"><h[23][^>]*>(.*?)</h[23]>'
        for level, heading in re.findall(pattern, page, re.S):
            print(f'  {"  " if level == "3" else ""}h{level} {text(heading)}')

    sys.exit(1 if broken else 0)


if __name__ == '__main__':
    main()
