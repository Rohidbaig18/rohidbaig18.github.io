"""Search Wikimedia Commons for every slot query and cache candidates to cand.json."""
import json, os, re, sys, time, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
from slots import SLOTS

HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, 'cand.json')
UA = 'PortfolioDemoPhotoPicker/1.0 (static demo site build; contact via repo)'
GOOD = ('Quality images', 'Featured pictures', 'Valued images')
BAD = re.compile(r'menu|logo|map|sign|board|label|packag|advert|poster|diagram|screenshot|chart|stamp|card|coin|statue|painting|drawing|illustration|museum|svg', re.I)

cache = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {}

def api(params):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)
    d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=40))
    if 'error' in d:
        raise RuntimeError(d['error'].get('code'))
    return d

def search(q):
    hits = api({'action': 'query', 'format': 'json', 'list': 'search', 'srnamespace': 6, 'srlimit': 40, 'srsearch': q})
    titles = [h['title'] for h in hits['query']['search'] if re.search(r'\.(jpe?g|png|webp)$', h['title'], re.I)]
    rank = {t: i for i, t in enumerate(titles)}
    out = []
    for b in range(0, len(titles), 25):
        d = api({'action': 'query', 'format': 'json', 'titles': '|'.join(titles[b:b + 25]), 'prop': 'imageinfo|categories', 'cllimit': 'max',
                 'clcategories': 'Category:Quality images|Category:Featured pictures on Wikimedia Commons',
                 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 1280, 'iiextmetadatafilter': 'LicenseShortName|Artist'})
        for p in d.get('query', {}).get('pages', {}).values():
            ii = (p.get('imageinfo') or [{}])[0]
            w, h = ii.get('width', 0), ii.get('height', 0)
            if w < 1100 or h < 700 or 'thumburl' not in ii:
                continue
            m = ii.get('extmetadata', {})
            lic = m.get('LicenseShortName', {}).get('value', '')
            if not re.search(r'CC0|Public domain|CC BY(-SA)? ?[1-4]', lic, re.I) or re.search(r'NC|ND', lic):
                continue
            if BAD.search(p['title']):
                continue
            artist = re.sub(r'<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()
            out.append({'title': p['title'], 'w': w, 'h': h, 'thumb': ii['thumburl'], 'page': ii['descriptionurl'],
                        'license': lic, 'artist': artist[:80] or 'Unknown', 'quality': bool(p.get('categories')), 'index': rank.get(p['title'], 99)})
    out.sort(key=lambda c: (not c['quality'], not (1.2 <= c['w'] / c['h'] <= 1.9), c['index']))
    return out

queries = sorted({q for site in SLOTS.values() for qs in site.values() for q in qs})
todo = [q for q in queries if not cache.get(q)]
print(len(queries), 'queries,', len(todo), 'to fetch')
for i, q in enumerate(todo):
    for attempt in range(8):
        try:
            cache[q] = search(q)
            print(f'{i + 1}/{len(todo)} {q}: {len(cache[q])}', flush=True)
            break
        except Exception as e:
            print('retry', q, e, flush=True)
            time.sleep(6 * (attempt + 1))
    json.dump(cache, open(OUT, 'w', encoding='utf-8'))
    time.sleep(1.5)
