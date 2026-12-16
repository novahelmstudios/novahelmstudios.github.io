from html.parser import HTMLParser
from pathlib import Path
import json
import xml.etree.ElementTree as ET

ROOT = Path('out')
DOMAIN = 'https://novahelmstudios.com'
class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(); self.meta = {}; self.canonicals = []; self.jsonld = []; self.title = ''; self.in_title = False; self.in_json = False; self.buffer = ''; self.links = []; self.h1 = 0
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'meta': self.meta[a.get('name', a.get('property', ''))] = a.get('content', '')
        if tag == 'link' and a.get('rel') == 'canonical': self.canonicals.append(a['href'])
        if tag == 'title': self.in_title = True
        if tag == 'h1': self.h1 += 1
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_json = True; self.buffer = ''
        if tag in ['a', 'img']: self.links.append(a.get('href', a.get('src', '')))
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script' and self.in_json:
            self.jsonld.append(json.loads(self.buffer)); self.in_json = False
    def handle_data(self, data):
        if self.in_title: self.title += data
        if self.in_json: self.buffer += data

urls = [e.text for e in ET.parse(ROOT / 'sitemap.xml').findall('.//{*}loc')]
assert len(urls) == 8, urls
seen_titles, seen_descriptions = set(), set()
for url in urls:
    path = url.removeprefix(DOMAIN)
    pagefile = ROOT / path.lstrip('/') / 'index.html'
    raw = pagefile.read_text(); p = Page(raw)
    assert p.canonicals == [url], (url, p.canonicals)
    assert p.title and p.title not in seen_titles, url
    assert p.meta.get('description') and p.meta['description'] not in seen_descriptions, url
    seen_titles.add(p.title); seen_descriptions.add(p.meta['description'])
    for key in ['og:title','og:description','og:url','og:image','og:image:width','og:image:height','og:image:alt','twitter:title','twitter:description','twitter:image','twitter:image:alt']:
        assert p.meta.get(key), (url, key)
    assert p.meta['og:url'] == url
    assert p.meta['twitter:card'] == 'summary_large_image'
    assert 'noindex' not in p.meta.get('robots', '')
    assert p.h1 == 1, (url, p.h1)
    assert 'genesis' not in raw.lower() and 'novahelmstudios@gmail.com' not in raw
    assert 'fonts.googleapis.com' not in raw
    assert (ROOT / p.meta['og:image'].removeprefix(DOMAIN).lstrip('/')).is_file()
    for href in p.links:
        if not href.startswith('/') or href.startswith('//'): continue
        target = ROOT / href.split('#')[0].split('?')[0].lstrip('/')
        assert target.is_file() or (target / 'index.html').is_file(), (url, href)
    if '/projects/' in path and path != '/projects/':
        assert any(x.get('@type') == 'VideoGame' for x in p.jsonld), url
    if path == '/':
        assert {x['@type'] for x in p.jsonld[0]['@graph']} == {'Organization','WebSite'}
assert not (ROOT / 'projects/genesis').exists()
assert 'noindex' in Page((ROOT / '404.html').read_text()).meta.get('robots','')
assert f'Sitemap: {DOMAIN}/sitemap.xml' in (ROOT / 'robots.txt').read_text()
assert (ROOT / 'CNAME').read_text().strip() == 'novahelmstudios.com'
print(f'Passed: {len(urls)} pages, unique metadata, canonical URLs, social assets, JSON-LD, internal links, sitemap, robots, and removed route.')
