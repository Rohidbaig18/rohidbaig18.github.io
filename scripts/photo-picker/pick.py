"""Pick one photo per slot (deduped across all sites), write scripts/photos.json and a review sheet.
overrides.json: {"site/slot/i": n} picks candidate n for that slot; {"site/slot/i": "query:..."} uses another query's list."""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from slots import SLOTS

HERE = os.path.dirname(__file__)
ROOT = 'C:/claude/rohid-portfolio'
cand = json.load(open(os.path.join(HERE, 'cand.json'), encoding='utf-8'))
ov_path = os.path.join(HERE, 'overrides.json')
ov = json.load(open(ov_path, encoding='utf-8')) if os.path.exists(ov_path) else {}
WIDE = {'hero'}  # slots that may be shown full width

def sized(c, key):
    w = 1920 if key in WIDE and c['w'] >= 1920 else 960 if key not in WIDE else 1280
    if c['w'] < w:
        w = 1280 if c['w'] >= 1280 else 960
    return re.sub(r'/\d+px-', f'/{w}px-', c['thumb'].split('?')[0])

def clean(t):
    t = re.sub(r'^File:|\.(jpe?g|png|webp)$', '', t, flags=re.I).replace('_', ' ')
    return t[:90]

used, out, sheet = set(), {}, []
for site, slots in SLOTS.items():
    out[site] = {}
    sheet.append(f'<h2 id="{site}">{site}</h2>')
    for key, queries in slots.items():
        out[site][key] = []
        for i, q in enumerate(queries):
            k = f'{site}/{key}/{i}'
            o = ov.get(k)
            lst = cand.get(q, [])
            if isinstance(o, str) and o.startswith('query:'):
                name, _, n = o[6:].partition('#')
                lst = cand.get(name, [])
                o = int(n) if n else None
            choice = None
            if isinstance(o, int) and o < len(lst):
                choice = o
            else:
                for n, c in enumerate(lst):
                    if c['page'] not in used:
                        choice = n
                        break
            row = f'<div class="slot"><b>{k}</b> <i>{html.escape(q)}</i> ({len(lst)})<div class="row">'
            if choice is None:
                row += '<span class="miss">NO PHOTO</span>'
            else:
                c = lst[choice]
                used.add(c['page'])
                out[site][key].append({
                    'src': sized(c, key), 'alt': q[0].upper() + q[1:],
                    'title': clean(c['title']), 'artist': c['artist'], 'license': c['license'], 'page': c['page'],
                })
            for n, c in enumerate(lst[:10]):
                t = re.sub(r'/\d+px-', '/330px-', c['thumb'])
                row += f'<figure class="{"on" if n == choice else ""}{" dup" if c["page"] in used and n != choice else ""}"><img src="{t}" loading="lazy"><figcaption>{n}{" Q" if c["quality"] else ""}</figcaption></figure>'
            sheet.append(row + '</div></div>')

json.dump(out, open(f'{ROOT}/scripts/photos.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
os.makedirs(f'{ROOT}/public/_vet', exist_ok=True)
open(f'{ROOT}/public/_vet/index.html', 'w', encoding='utf-8').write(
    '<!doctype html><meta charset=utf-8><style>body{font:13px system-ui;margin:10px;background:#222;color:#eee}.row{display:flex;gap:4px;margin:2px 0 10px}'
    'figure{margin:0;position:relative;opacity:.55}figure.on{opacity:1;outline:4px solid #3c6}figure.dup{opacity:.2}img{width:150px;height:100px;object-fit:cover;display:block}'
    'figcaption{position:absolute;left:2px;top:2px;background:#000;padding:0 4px}.miss{color:#f55;font-weight:700}h2{margin:20px 0 4px}</style>' + ''.join(sheet))
miss = [f'{s}/{k}' for s, v in out.items() for k, l in v.items() if len(l) < len(SLOTS[s][k])]
print('missing:', miss)

# photos.js for the hand-built sites (only what the pages need)
prem = {k: out[k] for k in ('urban-spoon', 'spice-route', 'hungry-fork')}
open(f'{ROOT}/public/demos/_premium/photos.js', 'w', encoding='utf-8').write(
    '/* Real photos for the hand-built demos, picked from Wikimedia Commons (openly licensed).\n'
    '   Generated from scripts/photos.json. Credits are listed in each site\'s footer. */\n'
    'window.PHOTOS = ' + json.dumps(prem, ensure_ascii=False, indent=1) + '\n')
