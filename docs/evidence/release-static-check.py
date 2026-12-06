"""Current candidate checks; no browser or network claims."""
from pathlib import Path
from lxml import html
from PIL import Image
import json,re,subprocess,hashlib,zipfile
root=Path(__file__).resolve().parents[2];src=root/'src'; h=html.fromstring((src/'index.html').read_text());js=(src/'js/translations.js').read_text();d=json.loads(js[js.index('{'):js.rindex('}')+1]);css=(src/'css/styles.css').read_text();res=[]
def check(id,name,fn):
 try:
  detail=fn();res.append(dict(id=id,description=name,result='PASS',actual=str(detail or 'Assertions passed')))
 except Exception as e:res.append(dict(id=id,description=name,result='FAIL',actual=str(e)))
def markers():
 expected={'intro','education','subjects','activities','projects','plans','contact','privacy'}
 assert set(h.xpath('//*[@data-section]/@data-section'))==expected
 assert {x[1:] for x in h.xpath('//nav/a/@href')}==expected
 assert set(h.xpath('//*[@data-testid]/@data-testid'))>={'lang-en','lang-ru','lang-kk','menu','theme-toggle'}
 return '8 section and navigation markers; 5 test identifiers'
def trans():
 assert set(d)=={'en','ru','kk'}
 assert set(d['en'])==set(d['ru'])==set(d['kk'])
 for key in h.xpath('//*[@data-i18n]/@data-i18n | //*[@data-alt]/@data-alt | //*[@data-aria]/@data-aria | //*[@data-alt-key]/@data-alt-key'):
  assert all(d[lang].get(key) for lang in d),key
 assert all('\u2014' not in v for lang in d.values() for v in lang.values())
 return f'{len(d["en"])} keys per language; all referenced keys present; no em dashes'
def assets():
 files=set(h.xpath('//img/@src | //script/@src | //link/@href | //*[@data-image]/@data-image'))
 for m in re.findall(r'url\(["\']?([^)"\']+)',css):
  if not m.startswith(('data:','#')): assert (src/'css'/m).is_file(),m
 for f in files:assert (src/f).is_file(),f
 imgs=h.xpath('//img')
 for el in imgs:
  assert 'alt' in el.attrib and int(el.get('width'))>0 and int(el.get('height'))>0,el.attrib
  if not el.get('alt'):assert el.get('aria-hidden')=='true'
  if el.get('src').endswith('.webp'):
   im=Image.open(src/el.get('src'));im.load();assert im.size==(int(el.get('width')),int(el.get('height'))),el.get('src')
 for el in h.xpath('//*[@data-full]'):
  im=Image.open(src/el.get('data-full'));im.load()
  assert im.size==(int(el.get('data-full-width')),int(el.get('data-full-height')))
 return f'{len(imgs)} image elements; {len(files)} local resource paths; 4 original-size files; WebP decode and dimensions verified' 
def local():
 for f in ('main.js','translations.js'):subprocess.run(['node','--check',str(src/'js'/f)],check=True)
 assert css.count('{')==css.count('}')
 return 'JS syntax and CSS brace balance'
def privacy():
 links=h.xpath('//a/@href');assert all(x.startswith(('#','https://')) or (src/x).is_file() for x in links)
 assert not h.xpath('//form|//input')
 assert '24B032141' not in (src/'index.html').read_text()
 assert set(re.findall(r"localStorage.setItem\('([^']+)'", (src/'js/main.js').read_text()))=={'preferredTheme','preferredLanguage'}
 return 'HTTPS-only external destinations; no form inputs, student ID, or additional storage keys'
def original():
 manifest=root/'docs/evidence/media-sha256.txt'
 paths={str(f.relative_to(root)) for f in (src/'assets').rglob('*.webp')}
 entries={}
 for line in manifest.read_text().splitlines():
  digest,name=line.split('  ',1);entries[name]=digest
 assert paths==set(entries),'Media inventory differs'
 for name,digest in entries.items():
  assert hashlib.sha256((root/name).read_bytes()).hexdigest()==digest,name
  im=Image.open(root/name)
  assert not im.getexif(),name
 return f'{len(entries)} WebP files match current snapshot hashes; no EXIF entries; not proof of copyright permission'
def mock():
 return subprocess.check_output(['node','docs/evidence/release-mock-test.cjs'],cwd=root,text=True).strip()
for t in [('S01','Required markers and navigation',markers),('S02','Translation dictionary and text rules',trans),('S03','Assets and intrinsic sizes',assets),('S04','Syntax check',local),('S05','Privacy and link scheme',privacy),('S06','Current media integrity',original),('S07','Mocked DOM interactions',mock)]:check(*t)
out=root/'docs/evidence/release-static-results.json';out.write_text(json.dumps(res,ensure_ascii=False,indent=2)+'\n')
for r in res:print(r['result'],r['id'],r['description'],r['actual'])
assert all(r['result']=='PASS' for r in res)
