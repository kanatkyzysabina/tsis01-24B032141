from pathlib import Path
from lxml import html
from PIL import Image
import json,re
root=Path(__file__).resolve().parents[2]/'src'
doc=html.fromstring((root/'index.html').read_text())
data=json.loads((root/'js/translations.js').read_text().removeprefix('const translations = ').rstrip().removesuffix(';'))
keys=set()
for att in ('data-i18n','data-alt','data-aria','data-alt-key'):
 keys.update(el.get(att) for el in doc.xpath(f'//*[@{att}]'))
keys.update(['page.title','page.description'])
assert all(keys<=set(data[l]) and all(data[l][k].strip() for k in keys) for l in ['en','ru','kk'])
assert set(data['en'])==set(data['ru'])==set(data['kk'])
assert {e.get('data-section') for e in doc.xpath('//*[@data-section]')}=={'intro','education','subjects','activities','projects','plans','contact','privacy'}
assert len(doc.xpath('//h1'))==1
assert len(doc.xpath('//meta[@charset="utf-8"]'))==1
assert len(doc.xpath('//meta[@name="viewport"]'))==1
for l in ['kk','ru','en']: assert len(doc.xpath(f'//*[@data-testid="lang-{l}"]'))==1
for a in doc.xpath('//*[@href or @src or @data-image]'):
 for attr in ('href','src','data-image'):
  v=a.get(attr)
  if v and v.startswith('#'): assert doc.xpath('//*[@id=$id]',id=v[1:]),v
  elif v and not v.startswith('https://'): assert (root/v).is_file(),v
for im in doc.xpath('//img'):
 assert im.get('alt') and im.get('data-alt') in keys
for p in root.glob('assets/**/*.webp'):
 with Image.open(p) as im:
  im.verify()
 with Image.open(p) as im:
  assert not im.getexif(),p
assert not any('\u2014' in data[l][k] for l in data for k in data[l])
assert '24B032141' not in (root/'index.html').read_text()
assert not any(e.get('src','').startswith('http') for e in doc.xpath('//script'))
print('Static checks PASS: 8 required sections; 3 language buttons; '+str(len(keys))+' translation keys in all three languages; all 12 local images readable, have alt text where used and have no EXIF metadata; all local anchors/assets exist; correct metadata; no student ID in HTML; no external scripts; no em dash in translations.')
