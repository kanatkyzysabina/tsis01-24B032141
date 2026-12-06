const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const url = process.argv[2] || 'http://localhost:8000';
const scope = new URL(url).protocol === 'https:' ? 'hosted' : 'local';
const output = path.join(__dirname, 'browser-release-' + scope);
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
  const browser = await chromium.launch(process.env.BROWSER_PATH ? {executablePath:process.env.BROWSER_PATH,headless:true,args:['--no-sandbox']} : {channel:'chrome',headless:true});
  const errors = [];
  const failedResources = [];
  const context = await browser.newContext({ viewport:{width:1440,height:900}, reducedMotion:'reduce' });
  const page = await context.newPage();
  const monitor = p => {
  p.on('pageerror', e => errors.push(e.message));
  p.on('requestfailed', r => { if(r.url().startsWith(new URL(url).origin)) failedResources.push(r.url()+' '+r.failure()?.errorText); });
  p.on('response', r => { if(r.url().startsWith(new URL(url).origin) && r.status() >= 400) failedResources.push(r.status()+' '+r.url()); });
  };
  monitor(page);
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
  await test('B05','AC-12','Manual slideshow wrap and both project view switches',async()=>{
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
  const mp=await mobile.newPage(); monitor(mp);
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
  const ap=await motion.newPage(); monitor(ap);
  await ap.goto(url,{waitUntil:'load'});
  await test('B09','','Finite automatic slideshow with motion enabled',async()=>{
    await ap.locator('.game-slides').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
    await ap.waitForFunction(()=>document.querySelector('.slide-count').textContent==='3 / 3',{},{timeout:8500});
    await ap.waitForTimeout(2450);
    assert.equal(await ap.locator('.slide-count').textContent(),'3 / 3');
  });
  await test('B16','','Dancer remains still until manually activated',async()=>{
    const figure=ap.locator('.dance-paper');
    const body=figure.locator('.dancer-body');
    const button=ap.locator('[data-dance-play]');
    await figure.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
    await ap.waitForFunction(()=>document.querySelector('.dance-paper').classList.contains('scroll-enter'));
    assert.equal(await body.evaluate(el=>getComputedStyle(el).animationName),'none');
    await button.click();
    assert.equal(await body.evaluate(el=>getComputedStyle(el).animationName),'dancer-step');
    await ap.waitForFunction(()=>!document.querySelector('.dance-paper').classList.contains('dance-replay'),{},{timeout:8500});
    assert.equal(await body.evaluate(el=>getComputedStyle(el).animationName),'none');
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
  await test('B12','AC-15','Day and night theme, accessible label, persistence and all languages',async()=>{
    await page.goto(url); await selectLanguage(page,'en');
    const toggle=page.getByTestId('theme-toggle');
    assert.equal(await page.locator('html').getAttribute('data-theme'),'day');
    await toggle.focus(); await page.keyboard.press('Enter');
    assert.equal(await page.locator('html').getAttribute('data-theme'),'night');
    assert.equal(await toggle.getAttribute('aria-pressed'),'true');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'night');
    for(const lang of langs){
      await selectLanguage(page,lang);
      assert.equal(await toggle.getAttribute('aria-pressed'),'true');
      assert.ok((await toggle.getAttribute('aria-label')).length>5);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await go(page,'intro'); await screen(page,'night-'+lang+'-home');
    }
    await selectLanguage(page,'en');
    await go(page,'projects'); await screen(page,'night-projects');
    await go(page,'activities'); await screen(page,'night-activities');
    await page.setViewportSize({width:375,height:812});
    for(const lang of langs){
      await selectLanguage(page,lang);
      await go(page,'intro'); assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await screen(page,'night-mobile-'+lang);
    }
    await toggle.click(); assert.equal(await page.locator('html').getAttribute('data-theme'),'day');
    await selectLanguage(page,'en');
  });
  await test('B13','AC-13; AC-15','Preferences safely work when storage is unavailable',async()=>{
    const c=await browser.newContext({viewport:{width:375,height:812},reducedMotion:'reduce'});
    await c.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage denied')}}));
    const p=await c.newPage(); monitor(p); await p.goto(url);
    await selectLanguage(p,'ru'); await p.getByTestId('theme-toggle').click();
    assert.equal(await p.locator('html').getAttribute('data-theme'),'night');
    await p.reload();
    assert.equal(await p.locator('html').getAttribute('lang'),'en');
    assert.equal(await p.locator('html').getAttribute('data-theme'),'day'); await c.close();
  });
  await test('B14','AC-12; AC-16','Keyboard gallery viewer and expandable course notes',async()=>{
    await page.setViewportSize({width:1440,height:900});
    await go(page,'subjects');
    const notes=page.locator('.course-details');
    assert.equal(await notes.count(),8);
    for(const lang of langs){
      await selectLanguage(page,lang);
      const sibling=notes.nth(1).locator('xpath=ancestor::li');
      const before=(await sibling.boundingBox()).height;
      await notes.first().locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await notes.first().getAttribute('open'),'');
      assert.equal(await notes.first().locator('p').isVisible(),true);
      assert.ok(Math.abs((await sibling.boundingBox()).height-before)<2,'Adjacent course card resized');
      await notes.first().locator('summary').click();
      assert.equal(await notes.first().getAttribute('open'),null);
    }
    await selectLanguage(page,'en');
    await go(page,'activities');
    const first=page.locator('[data-art-index="0"]');
    await first.focus();await page.keyboard.press('Enter');
    const dialog=page.locator('#art-viewer');
    assert.equal(await dialog.isVisible(),true);
    assert.equal(await dialog.locator('.art-dialog-count').textContent(),'1 / 4');
    await page.keyboard.press('ArrowRight');
    assert.equal(await dialog.locator('.art-dialog-count').textContent(),'2 / 4');
    await page.waitForFunction(()=>document.querySelector('.art-stage img')?.src.endsWith('art-02-full.webp'));
    await dialog.locator('.art-full').evaluate(img=>img.decode());
    for(let i=0;i<4;i++){
      await page.keyboard.press('ArrowRight');
      const n=(i+2)%4+1;
      await page.waitForFunction(n=>document.querySelector('.art-stage img')?.src.endsWith('art-0'+n+'-full.webp'),n);
      assert.ok((await dialog.locator('.art-original').getAttribute('href')).endsWith('art-0'+n+'-full.webp'));
    }
    await screen(page,'art-viewer');
    await page.keyboard.press('Escape');
    assert.equal(await dialog.isVisible(),false);
    assert.equal(await first.evaluate(el=>el===document.activeElement),true);
  });
  await test('B15','AC-12','Choose decorative record sleeves with keyboard',async()=>{
    await go(page,'activities');
    const sleeve=page.locator('[data-record-index="2"]');await sleeve.focus();await page.keyboard.press('Enter');
    assert.equal(await sleeve.getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('.record-current').textContent(),'Jack Stauber');
    assert.equal(await page.locator('.vinyl').getAttribute('data-sleeve'),'2');
  });
  await test('B10','','No detected page script errors or failed local asset requests',async()=>{
    assert.deepEqual(errors,[]);
    assert.deepEqual(failedResources,[]);
  });
  await browser.close();
  const file=path.join(output,'results.json');
  fs.writeFileSync(file,JSON.stringify({url,scope,date:new Date().toISOString(),browser:process.env.BROWSER_PATH ? 'Chromium via Playwright, headless' : 'Installed Google Chrome via Playwright, headless',results},null,2));
  console.log('\nSaved '+file);
  console.log(results.filter(r=>r.result==='PASS').length+' PASS; '+results.filter(r=>r.result==='FAIL').length+' FAIL');
  if(results.some(r=>r.result==='FAIL'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
