const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const url = process.argv[2] || 'http://localhost:8000';
const scope = new URL(url).protocol === 'https:' ? 'hosted' : 'local';
const output = path.join(__dirname, 'browser-' + scope);
if (fs.existsSync(path.join(output,'results.json'))) {
  fs.renameSync(output, output + '-previous-' + new Date().toISOString().replace(/[:.]/g,'-'));
}
fs.mkdirSync(output, { recursive: true });
const results = [];
const sections = ['intro','education','subjects','projects','activities','plans','contact','privacy'];
const langs = ['en','ru','kk'];
const screen = async (page, name) => {
  await page.screenshot({ path: path.join(output, name + '.png'), animations: 'disabled' });
};
async function test(id, ac, description, fn) {
  try {
    const actual = await fn();
    results.push({id, ac, description, result:'PASS', actual: actual || 'Assertions passed'});
  } catch(error) {
    results.push({id, ac, description, result:'FAIL', actual: String(error.message)});
  }
  console.log(results.at(-1).result + ' ' + id + ' ' + description);
  if (results.at(-1).result === 'FAIL') console.log(results.at(-1).actual);
}
const currentSection = page => page.evaluate(() => {
  const bottom = document.querySelector('.header').getBoundingClientRect().bottom;
  return [...document.querySelectorAll('[data-section]')].find(s => {
    const r = s.getBoundingClientRect();
    return r.top <= bottom + 2 && r.bottom > bottom + 2;
  })?.dataset.section;
});
const waitForLanguage = (page, lang) => page.waitForFunction(l =>
  document.documentElement.lang === l &&
  !document.documentElement.classList.contains('language-switching'), lang);
const selectLanguage = async (page, lang) => {
  if (await page.locator('html').getAttribute('lang') !== lang) {
    await page.getByTestId('lang-' + lang).click();
  }
  await waitForLanguage(page, lang);
};
const go = async (page, section) => {
  await page.locator('[data-section="'+section+'"]').evaluate(el => el.scrollIntoView({behavior:'instant',block:'start'}));
  await page.waitForTimeout(150);
};
(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  const errors = [];
  const failedResources = [];
  const context = await browser.newContext({ viewport:{width:1440,height:900}, reducedMotion:'reduce' });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('requestfailed', r => { if(r.url().startsWith(new URL(url).origin)) failedResources.push(r.url()+' '+r.failure()?.errorText); });
  page.on('response', r => { if(r.url().startsWith(new URL(url).origin) && r.status() >= 400) failedResources.push(r.status()+' '+r.url()); });
  await page.goto(url,{waitUntil:'load'});
  await page.evaluate(() => document.fonts.ready);
  await test('B01','AC-03','Home, introduction and three marked language controls',async()=>{
    assert.equal(await page.locator('[data-section="intro"] h1').isVisible(),true);
    for(const lang of langs) assert.equal(await page.getByTestId('lang-'+lang).isVisible(),true);
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    await screen(page,'desktop-en-home');
  });
  await test('B02','AC-01','Eight desktop navigation destinations',async()=>{
    for(const section of sections){
      await page.locator('#navigation a[href="#'+section+'"]').click();
      await page.waitForFunction(s => location.hash === '#'+s,section);
      await page.waitForTimeout(200);
      const visible = await page.locator('[data-section="'+section+'"]').evaluate(el=>{
        const r=el.getBoundingClientRect(); return r.bottom>0 && r.top<innerHeight;
      });
      assert.equal(visible,true,section);
    }
  });
  for(const lang of langs){
    await test('B03-'+lang,'AC-02','Translated text, metadata and section preservation: '+lang,async()=>{
      await selectLanguage(page, lang === 'en' ? 'ru' : 'en');
      await page.evaluate(async () => {
        await document.fonts.ready;
        const section = document.querySelector('[data-section="projects"]');
        const header = document.querySelector('.header');
        window.scrollTo({
          top: scrollY + section.getBoundingClientRect().top - header.getBoundingClientRect().bottom + 150,
          behavior: 'instant'
        });
      });
      await page.waitForTimeout(250);
      const position = () => page.evaluate(() => {
        const headerBottom = document.querySelector('.header').getBoundingClientRect().bottom;
        const projectTop = document.querySelector('[data-section="projects"]').getBoundingClientRect().top;
        return {scrollY,headerBottom,projectTop,offset:headerBottom-projectTop};
      });
      const before = await position();
      assert.equal(await currentSection(page),'projects','SETUP: failed to position inside Projects before clicking: '+JSON.stringify(before));
      const button = page.getByTestId('lang-'+lang);
      const box = await button.boundingBox();
      assert.ok(box,'Language button must be visible');
      const x=box.x+box.width/2, y=box.y+box.height/2;
      assert.equal(await page.evaluate(({x,y,lang}) => document.elementFromPoint(x,y)?.closest('[data-lang]')?.dataset.lang === lang,{x,y,lang}),true,'Language button is not under the real pointer');
      await page.mouse.click(x,y);
      await waitForLanguage(page,lang);
      await page.waitForTimeout(250);
      const after = await position();
      assert.equal(await currentSection(page),'projects','SWITCH: active section changed after language click: '+JSON.stringify({before,after}));
      assert.ok(Math.abs(before.offset-after.offset)<=5,'SWITCH: offset changed by more than 5px: '+JSON.stringify({before,after}));
      const mismatches = await page.evaluate(l=>{
        const d=translations[l];
        const out=[];
        if(document.title!==d['page.title']) out.push('title');
        if(document.querySelector('meta[name="description"]').content!==d['page.description']) out.push('description');
        for(const [attr,value] of [['data-i18n','textContent'],['data-alt','alt']]){
          for(const el of document.querySelectorAll('['+attr+']')){
            const key=el.getAttribute(attr);
            if(!Object.hasOwn(d,key)||el[value]!==d[key]) out.push(key);
          }
        }
        return out;
      },lang);
      assert.deepEqual(mismatches,[]);
      await go(page,'intro');
      await screen(page,'desktop-'+lang+'-home');
      return 'All translated text and metadata matched; Projects offset '+before.offset.toFixed(1)+'px → '+after.offset.toFixed(1)+'px';
    });
  }
  await test('B04','AC-13','Language persists after reload',async()=>{
    await selectLanguage(page,'kk');
    await page.reload({waitUntil:'load'});
    assert.equal(await page.locator('html').getAttribute('lang'),'kk');
  });
  await test('B05','AC-12','Manual slideshow wrap and both Blender model switches',async()=>{
    await selectLanguage(page,'en');
    await go(page,'projects');
    const counter=page.locator('.slide-count');
    const before=await counter.textContent();
    await page.locator('[data-game-next]').click();
    assert.notEqual(await counter.textContent(),before);
    await page.locator('[data-game-prev]').click();
    assert.equal(await counter.textContent(),before);
    for(const target of ['shack-image','axe-image']){
      const controls=page.locator('button[data-target="'+target+'"]');
      for(const button of await controls.all()){
        const expected=await button.getAttribute('data-image');
        await button.focus();
        await page.keyboard.press('Enter');
        assert.equal(await page.locator('#'+target).getAttribute('src'),expected);
        assert.equal(await button.getAttribute('aria-pressed'),'true');
        await page.locator('#'+target).evaluate(img=>img.decode());
      }
    }
    await screen(page,'desktop-projects');
  });
  await test('B06','AC-11','Keyboard focus and reduced-motion carousel/vinyl',async()=>{
    await page.locator('[data-game-next]').focus();
    const focus=await page.locator('[data-game-next]').evaluate(el=>{
      const c=getComputedStyle(el); return el===document.activeElement && el.matches(':focus-visible') && c.outlineStyle!=='none' && parseFloat(c.outlineWidth)>0;
    });
    assert.equal(focus,true);
    assert.equal(await page.locator('.vinyl').evaluate(el=>getComputedStyle(el).animationName),'none');
    await go(page,'projects');
    const before=await page.locator('.slide-count').textContent();
    await page.waitForTimeout(2350);
    assert.equal(await page.locator('.slide-count').textContent(),before);
    await screen(page,'keyboard-focus');
  });
  await test('B07','','All embedded images decode; no missing alt attributes',async()=>{
    const broken = await page.evaluate(async()=>{
      const imgs=[...document.images];
      for(const img of imgs) img.loading='eager';
      return (await Promise.all(imgs.map(async img=>{
        try{await img.decode();return img.hasAttribute('alt')?null:'missing alt: '+img.src;}
        catch{return 'decode failed: '+img.src;}
      }))).filter(Boolean);
    });
    assert.deepEqual(broken,[]);
    return 'All '+await page.locator('img').count()+' image elements decoded';
  });
  const mobile=await browser.newContext({viewport:{width:375,height:812},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'});
  const mp=await mobile.newPage();
  mp.on('pageerror', e=>errors.push(e.message));
  await mp.goto(url,{waitUntil:'load'});
  await mp.evaluate(()=>document.fonts.ready);
  for(const lang of langs){
    await test('B08-'+lang,'AC-10','375px viewport and mobile navigation: '+lang,async()=>{
      await selectLanguage(mp,lang);
      await go(mp,'intro');
      const checkWidth=async()=>{
        const width=await mp.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
        assert.ok(width.scroll<=width.viewport+1,JSON.stringify(width));
      };
      await checkWidth();
      await screen(mp,'mobile-'+lang+'-home');
      for(const section of sections){
        await mp.getByTestId('menu').click();
        assert.equal(await mp.locator('#navigation').isVisible(),true);
        await checkWidth();
        await mp.locator('#navigation a[href="#'+section+'"]').click();
        await mp.waitForFunction(s=>location.hash==='#'+s,section);
        assert.equal(await mp.getByTestId('menu').getAttribute('aria-expanded'),'false');
        await checkWidth();
      }
      await go(mp,'projects'); await screen(mp,'mobile-'+lang+'-projects');
      return '375px overflow and menu navigation passed; visual readability still requires manual review';
    });
  }
  const motion=await browser.newContext({viewport:{width:1440,height:900}});
  const ap=await motion.newPage();
  await ap.goto(url,{waitUntil:'load'});
  await test('B09','','Finite automatic slideshow with motion enabled',async()=>{
    await ap.locator('.game-slides').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
    await ap.waitForFunction(()=>document.querySelector('.slide-count').textContent==='3 / 3',{},{timeout:8500});
    await ap.waitForTimeout(2450);
    assert.equal(await ap.locator('.slide-count').textContent(),'3 / 3');
  });
  await test('B10','','No detected page script errors or failed local asset requests',async()=>{
    assert.deepEqual(errors,[]);
    assert.deepEqual(failedResources,[]);
  });
  if(scope==='hosted'){
    await test('B11','AC-14','Hosted HTTPS and no insecure loaded resources',async()=>{
      assert.ok(page.url().startsWith('https://'));
      const insecure=await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.startsWith('http://')).map(e=>e.name));
      assert.deepEqual(insecure,[]);
      assert.deepEqual(failedResources,[]);
      return 'HTTPS URL and local resource requests passed; separate secrets audit required';
    });
  }
  await browser.close();
  const file=path.join(output,'results.json');
  fs.writeFileSync(file,JSON.stringify({url,scope,date:new Date().toISOString(),browser:'Installed Google Chrome via Playwright, headless',results},null,2));
  console.log('\nSaved '+file);
  console.log(results.filter(r=>r.result==='PASS').length+' PASS; '+results.filter(r=>r.result==='FAIL').length+' FAIL');
})().catch(e=>{console.error(e);process.exitCode=1;});
