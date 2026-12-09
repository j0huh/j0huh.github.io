from pathlib import Path
import json, urllib.request
root=Path(__file__).resolve().parent
for p in json.loads((root/'figure-sources.json').read_text()):
    if not p['source'] or 'Related' in p['caption']: continue
    folder=root/'assets/papers'
    if any(folder.glob(p['id']+'.*')): continue
    try:
        req=urllib.request.Request(p['source'],headers={'User-Agent':'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=25) as r:
            kind=r.headers.get_content_type()
            ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'}.get(kind)
            if not ext: raise ValueError('Not an image: '+kind)
            data=r.read()
        (folder/(p['id']+'.'+ext)).write_bytes(data)
        print('Saved',p['id'])
    except Exception as e: print('Skipped',p['id'],e)
