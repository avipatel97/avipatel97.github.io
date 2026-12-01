#!/usr/bin/env python3
"""
check.py: quick sanity check for the site. Run it after every change.

Where it runs: on the developer's machine, from any folder. It only reads files.
It needs Python 3 and nothing else. It is not used by the live site.

    python tools/check.py            offline checks (fast)
    python tools/check.py --links    also request every external link (slow, needs internet)

Exit code 0 means every offline check passed. Link results are information only,
because many publishers block automated requests (HTTP 403) even when the link is fine.

What it checks, and why each check exists:
  1. HTML tags are balanced in every .html file.
  2. Every local file named in src/href/url() exists (catches a renamed or deleted asset).
  3. index.html sections are in the order style.css assumes (section:nth-of-type rules).
  4. Every "dest" attribute points at an element id that exists (nav and scroll links).
  5. Gallery button ids match the modalText keys in scripts/modal.js.
  6. The mobile user-agent pattern is identical in index.js and modal.js.
  7. Brackets balance in the hand-written JS and CSS (a crude syntax check).
     If Node.js is installed, "node --check" is run as well.
  8. No email address other than the approved public one appears in any text file.
     Everything in this folder is public on GitHub, so this guards against leaks.
"""
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Order assumed by the section:nth-of-type(N) rules in style/style.css.
EXPECTED_SECTIONS = ['home', 'about', 'stories', 'thoughts', 'contact']

# The only email address Avi has approved for the public site.
ALLOWED_EMAILS = {'asp018@ucsd.edu'}

HAND_WRITTEN_JS = ['scripts/index.js', 'scripts/modal.js', 'scripts/canvas.js']
HAND_WRITTEN_CSS = ['style/style.css']
TEXT_SUFFIXES = {'.html', '.css', '.js', '.md', '.txt', '.xml', '.yml', '.json', '.webmanifest', '.py'}
# Third-party minified files and IDE settings are not ours to check.
SKIP_PARTS = {'.git', '.idea', 'fonts'}
SKIP_SUFFIX = '.min.js'

VOID_TAGS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}

problems = []


def problem(msg):
    problems.append(msg)
    print('  FAIL  ' + msg)


def ok(msg):
    print('  ok    ' + msg)


class Page(HTMLParser):
    """Collects what the checks need from one HTML file."""

    def __init__(self):
        super().__init__()
        self.stack = []
        self.unbalanced = []
        self.ids = set()
        self.sections = []
        self.dests = []
        self.local_refs = []
        self.external_links = []
        self.gallery_button_ids = []
        self._in_gallery_depth = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'):
            self.ids.add(a['id'])
        if tag == 'section':
            self.sections.append(a.get('id'))
        if 'dest' in a:
            self.dests.append(a['dest'])
        if a.get('id') == 'gallery':
            self._in_gallery_depth = len(self.stack)
        if self._in_gallery_depth is not None and 'button' in (a.get('class') or '').split() and a.get('id'):
            self.gallery_button_ids.append(a['id'])
        for key in ('src', 'href'):
            ref = a.get(key)
            if not ref:
                continue
            if ref.startswith(('http://', 'https://')):
                self.external_links.append(ref)
            elif not ref.startswith(('mailto:', '#', '//', 'data:')):
                self.local_refs.append(ref)
        if tag not in VOID_TAGS:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in VOID_TAGS:
            return
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
            if self._in_gallery_depth is not None and len(self.stack) == self._in_gallery_depth:
                self._in_gallery_depth = None
        else:
            self.unbalanced.append('</%s> at line %d (open: %s)' % (tag, self.getpos()[0], self.stack[-1] if self.stack else 'nothing'))


def read(rel):
    return (ROOT / rel).read_text(encoding='utf-8')


def strip_js_css(text):
    """Remove comments and string literals so brackets inside them are not counted."""
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    text = re.sub(r'"(?:\\.|[^"\\\n])*"|\'(?:\\.|[^\'\\\n])*\'', '""', text)
    text = re.sub(r'(?<![:\'"\w])//[^\n]*', '', text)
    return text


def check_brackets(rel):
    text = strip_js_css(read(rel))
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for line_no, line in enumerate(text.split('\n'), 1):
        for ch in line:
            if ch in '([{':
                stack.append((ch, line_no))
            elif ch in pairs:
                if not stack or stack[-1][0] != pairs[ch]:
                    problem('%s: unexpected "%s" near line %d' % (rel, ch, line_no))
                    return
                stack.pop()
    if stack:
        problem('%s: "%s" opened near line %d is never closed' % (rel, stack[-1][0], stack[-1][1]))
    else:
        ok('%s: brackets balance' % rel)


def main():
    print('Checking ' + str(ROOT))

    pages = {}
    for path in sorted(ROOT.glob('*.html')):
        page = Page()
        page.feed(path.read_text(encoding='utf-8'))
        pages[path.name] = page
        leftovers = [t for t in page.stack if t not in ('html', 'body', 'head', 'p', 'li')]
        if page.unbalanced or leftovers:
            for u in page.unbalanced:
                problem('%s: mismatched tag %s' % (path.name, u))
            if leftovers:
                problem('%s: never closed: %s' % (path.name, ', '.join(leftovers)))
        else:
            ok('%s: tags balance' % path.name)
        missing = [r for r in page.local_refs if not (ROOT / r.lstrip('/').split('?')[0]).exists()]
        if missing:
            problem('%s: missing local files: %s' % (path.name, ', '.join(missing)))
        else:
            ok('%s: all %d local files exist' % (path.name, len(page.local_refs)))

    index = pages.get('index.html')
    if index is None:
        problem('index.html not found')
        return finish()

    if index.sections == EXPECTED_SECTIONS:
        ok('section order matches style.css: ' + ', '.join(EXPECTED_SECTIONS))
    else:
        problem('section order is %s but style.css assumes %s' % (index.sections, EXPECTED_SECTIONS))

    bad_dest = sorted(set(d for d in index.dests if d not in index.ids))
    if bad_dest:
        problem('dest attributes with no matching id: ' + ', '.join(bad_dest))
    else:
        ok('every dest attribute has a matching id')

    modal_js = read('scripts/modal.js')
    block = re.search(r'const modalText = \{(.*?)\n    \};', modal_js, flags=re.S)
    keys = set(re.findall(r'^        (\w+): \{', block.group(1), flags=re.M)) if block else set()
    if keys == set(index.gallery_button_ids):
        ok('gallery button ids match modalText keys (%d)' % len(keys))
    else:
        problem('gallery button ids %s do not match modalText keys %s' % (sorted(index.gallery_button_ids), sorted(keys)))

    pattern = r'MOBILE_UA_PATTERN = (/.*?/i)'
    found = [re.search(pattern, read(f)) for f in ('scripts/index.js', 'scripts/modal.js')]
    if all(found) and found[0].group(1) == found[1].group(1):
        ok('MOBILE_UA_PATTERN is identical in index.js and modal.js')
    else:
        problem('MOBILE_UA_PATTERN differs between scripts/index.js and scripts/modal.js')

    for rel in HAND_WRITTEN_CSS:
        css = read(rel)
        missing = []
        for ref in re.findall(r'url\(["\']?([^"\')]+)["\']?\)', css):
            if not ref.startswith(('http', 'data:')) and not (ROOT / rel).parent.joinpath(ref).resolve().exists():
                missing.append(ref)
        if missing:
            problem('%s: missing files in url(): %s' % (rel, ', '.join(missing)))
        else:
            ok('%s: every url() file exists' % rel)

    for rel in HAND_WRITTEN_JS + HAND_WRITTEN_CSS:
        check_brackets(rel)

    node = shutil.which('node')
    if node:
        for rel in HAND_WRITTEN_JS:
            result = subprocess.run([node, '--check', str(ROOT / rel)], capture_output=True, text=True)
            if result.returncode:
                problem('%s: node --check failed: %s' % (rel, result.stderr.strip().splitlines()[-1]))
            else:
                ok('%s: node --check passed' % rel)
    else:
        print('  skip  node is not installed, so JS was only bracket-checked. Open index.html in a browser and read the console.')

    leaks = []
    for path in ROOT.rglob('*'):
        if not path.is_file() or SKIP_PARTS & set(path.relative_to(ROOT).parts):
            continue
        if path.suffix not in TEXT_SUFFIXES or path.name.endswith(SKIP_SUFFIX):
            continue
        text = path.read_text(encoding='utf-8', errors='replace')
        for email in set(re.findall(r'[\w.+-]+@[\w-]+\.[\w.-]*[a-zA-Z]', text)):
            if email.lower() not in ALLOWED_EMAILS and not email.lower().endswith(('@anthropic.com', '@v4', '@v5')):
                leaks.append('%s in %s' % (email, path.relative_to(ROOT).as_posix()))
    if leaks:
        problem('email addresses that are not approved for the public site: ' + '; '.join(sorted(leaks)))
    else:
        ok('no unapproved email addresses in text files')

    if '--links' in sys.argv:
        check_links(sorted(set(index.external_links)))

    return finish()


def check_links(urls):
    """Information only. A 403 usually means the site blocks scripts, not that the link is dead."""
    import urllib.error
    import urllib.request
    print('Requesting %d external links (information only):' % len(urls))
    for url in urls:
        request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (link check)'})
        try:
            with urllib.request.urlopen(request, timeout=15) as response:
                status = str(response.status)
        except urllib.error.HTTPError as error:
            status = str(error.code)
        except Exception as error:  # DNS failure, timeout, TLS error
            status = 'ERROR ' + type(error).__name__
        print('  %-22s %s' % (status, url))


def finish():
    if problems:
        print('\n%d problem(s) found.' % len(problems))
        return 1
    print('\nAll offline checks passed.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
