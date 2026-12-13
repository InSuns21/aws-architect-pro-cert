'use strict';
// Requires Playwright and an installed Chromium. Start docs on http://127.0.0.1:8782/.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.STUDY_PATH_BROWSER_URL||'http://127.0.0.1:8782/';
const docs=path.resolve(__dirname,'../docs');
const data=rel=>JSON.parse(fs.readFileSync(path.join(docs,rel),'utf8'));
const manifest=data('manifest.json');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i).padStart(2,'0'));
const expected=['01',...range(31,34),...range(2,26),...range(35,41),...range(27,30),'42'];
const expectedFor=rows=>[...expected.filter(id=>rows.some(d=>d.id===id)),...rows.map(x=>x.id).filter(id=>!expected.includes(id))];
const order=page=>page.locator('#days .day a').evaluateAll(links=>links.map(a=>a.getAttribute('href').substring(5)));
(async()=>{
  const br=await chromium.launch({
    ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {}),
    args:['--no-sandbox','--disable-dev-shm-usage'],
  });
  try {
    const question=data('questions/02.json').questions[3], cards=data('flashcards/02.json').flashcards;
    assert(question && cards.length>=2);
    const stored={
      'sap03-done':{'02':true},
      'sap03-mistakes':{['02:'+question.id]:{day:'02',id:question.id}},
      'sap03-flash-progress':{[cards[0].id]:{level:2,due:'2099-12-31'}},
    };
    const desktop=await br.newPage({viewport:{width:1280,height:900}});
    const errors=[];desktop.on('pageerror',x=>errors.push(x.message));
    await desktop.addInitScript(values=>{
      for(const [k,v] of Object.entries(values))localStorage.setItem(k,JSON.stringify(v));
    },stored);
    await desktop.goto(base,{waitUntil:'domcontentloaded'});
    const links=desktop.locator('#days .day a');
    await links.first().waitFor();
    const expectedCurrent=expectedFor(manifest);
    assert.deepEqual(await order(desktop),expectedCurrent);
    await desktop.locator('#progress').filter({hasText:new RegExp('学習完了 1 / '+manifest.length+'日')}).waitFor();
    const doneRow=desktop.locator('#days .day').filter({has:desktop.locator('a[href="#day-02"]')});
    assert.equal(await doneRow.locator('.state').textContent(),'学習済み');
    await links.first().focus();await desktop.keyboard.press('Tab');
    assert.equal(await desktop.evaluate(()=>document.activeElement.getAttribute('href')),'#day-31');
    await desktop.keyboard.press('Enter');
    await desktop.locator('#lesson h2').filter({hasText:/^Day 31/}).waitFor();
    await desktop.locator('#lesson a[href="#"]').first().click();
    await links.first().waitFor();

    for(const day of manifest){
      await desktop.evaluate(id=>document.querySelector('#days a[href="#day-'+id+'"]').click(),day.id);
      await desktop.waitForFunction(({id,title})=>{
        const lesson=document.querySelector('#lesson');
        return !lesson.hidden && location.hash==='#day-'+id
          && lesson.querySelector('h2')?.textContent==='Day '+id+' — '+title;
      },day);
      await desktop.evaluate(()=>document.querySelector('#lesson a[href="#"]').click());
      await desktop.waitForFunction(()=>!location.hash && !document.querySelector('#home').hidden);
    }

    await desktop.locator('header a[href="#review"]').click();
    assert((await desktop.locator('#review legend').textContent()).includes(question.stem));
    await desktop.locator('header a[href="#flashcards"]').click();
    await desktop.locator('#flash-day').selectOption('02');
    await desktop.locator('#flashcards').getByRole('button',{name:'開始',exact:true}).click();
    await desktop.locator('#flashcards h3').filter({hasText:cards[1].prompt}).waitFor();
    const observed=await desktop.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,JSON.parse(localStorage.getItem(k))])),Object.keys(stored));
    assert.deepEqual(observed,stored);
    assert.deepEqual(errors,[]);
    console.log('desktop: '+manifest.length+' actual routes, native keyboard order/activation, saved completion/incorrect answers/card due date, and unchanged history keys passed');

    const next=String(manifest.length+1).padStart(2,'0');
    const future={id:next,title:'追加の学習日',task:'1.1',topics:'追加日',target:'テスト',flashcardTarget:20};
    const rows=[...manifest,future];
    const phone=await br.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
    await phone.route('**/manifest.json',r=>r.fulfill({json:rows}));
    await phone.goto(base,{waitUntil:'domcontentloaded'});
    await phone.locator('#days .day a').first().waitFor();
    assert.deepEqual(await order(phone),expectedFor(rows));
    assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await phone.locator('#progress').filter({hasText:new RegExp('学習完了 0 / '+rows.length+'日')}).waitFor();
    await phone.locator('#days a[href="#day-'+next+'"]').tap();
    await phone.locator('#lesson h2').filter({hasText:'Day '+next+' — '+future.title}).waitFor();
    console.log('360px mobile: no page overflow, appended future day remains visible/reachable, progress denominator includes it');
  }finally{await br.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
