"""Check the deployable artifact rather than mirroring component implementation."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / 'out'
class Document(HTMLParser):
    def __init__(self):
        super().__init__(); self.links=[]; self.assets=[]; self.canonical=None; self.h1=0; self.title=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='a' and a.get('href'): self.links.append(a['href'])
        if tag in ('img','script') and a.get('src'): self.assets.append(a['src'])
        if tag=='link' and a.get('rel')=='canonical': self.canonical=a['href']
        if tag=='h1': self.h1+=1
        if tag=='title': self.title=True

def resolve(url):
    p=ROOT/unquote(urlparse(url).path).lstrip('/')
    return p/'index.html' if p.is_dir() else p

errors=[]; pages=list(ROOT.rglob('*.html')); internal=0
for file in pages:
    source=file.read_text(); doc=Document(); doc.feed(source)
    if 'genesis' in source.lower(): errors.append(f'{file}: removed portfolio content')
    if 'novahelmstudios@gmail.com' in source: errors.append(f'{file}: obsolete email')
    if doc.h1!=1: errors.append(f'{file}: expected one h1, got {doc.h1}')
    if not doc.title: errors.append(f'{file}: no title')
    for url in doc.links+doc.assets:
        parsed=urlparse(url)
        if not parsed.scheme and parsed.path.startswith('/'):
            internal+=1
            if not resolve(url).exists(): errors.append(f'{file}: broken local reference {url}')
    if '404' not in str(file.relative_to(ROOT)) and (not doc.canonical or not doc.canonical.startswith('https://novahelmstudios.com/')):
        errors.append(f'{file}: invalid canonical {doc.canonical}')
for loc in ET.parse(ROOT/'sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc'):
    if not loc.text.startswith('https://novahelmstudios.com/') or not resolve(loc.text).exists(): errors.append(f'Invalid sitemap URL: {loc.text}')
if (ROOT/'projects/genesis').exists(): errors.append('Removed route exists')
if (ROOT/'CNAME').read_text().strip()!='novahelmstudios.com': errors.append('Incorrect domain')
report={'pages':len(pages),'localReferencesChecked':internal,'errors':errors}
Path('docs/engineering/export-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
raise SystemExit(bool(errors))
