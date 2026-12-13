'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const cardIds=require('../docs/flashcards/02.json').flashcards.map(c=>c.id);
const base=process.env.MOCK_BROWSER_URL||'http://127.0.0.1:8781/';
(async()=>{const browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});try{
const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(base+'#day-02');await page.locator('.lesson-toc').waitFor();assert(await page.locator('.lesson-toc a').count()>=7);
assert(await page.locator('.lesson-section').filter({has:page.locator('h3',{hasText:'注文ファンアウト'})}).locator('figure').count()>=1);
await page.locator('.lesson-section').locator('a[href="#service-S21"]').first().click();await page.locator('#services > h2#service-title').filter({hasText:'SNS'}).waitFor();assert.equal(await page.locator('#services .service-entry').count(),1);
await page.goto(base+'#services');await page.locator('.service-category-grid').waitFor();assert(await page.locator('.service-category-grid li').count()>=10);assert.equal(await page.locator('.service-entry').count(),0);
await page.locator('.service-category-grid a[href="#services-category-integration"]').click();await page.locator('.service-name-list').waitFor();assert(await page.locator('.service-name-list a[href="#service-S20"]').count()===1);assert.equal(await page.locator('.service-name-list a[href="#service-S01"]').count(),0);
await page.getByRole('searchbox',{name:'サービス検索'}).fill('DynamoDB');await page.locator('.service-name-list a[href="#service-S30"]').waitFor();assert(await page.locator('.service-category-content h3').count()>=1);
await page.locator('.service-name-list a[href="#service-S30"]').click();await page.locator('#services > h2#service-title').filter({hasText:'DynamoDB'}).waitFor();assert.equal(await page.locator('.service-breadcrumb a[href="#services-category-database"]').count(),1);
await page.goto(base+'#service-S22');await page.locator('.service-topic').first().waitFor();assert(await page.locator('.service-topic').count()>=5);assert(await page.locator('.service-topic table').count()>=5);assert.equal(await page.locator('.service-detail-toc button').count(),6);assert.equal(await page.locator('.service-topic').first().locator('figure img[src$="classic-v2.svg"]').count(),1);assert.equal(await page.locator('.service-topic').last().locator('figure img[src$="event-lifecycle.svg"]').count(),1);await page.locator('.service-detail-toc button').last().click();assert.equal(await page.evaluate(()=>document.activeElement.id),'service-S22-section-6');for (const [target,width] of [[page,1280],[await browser.newPage({viewport:{width:360,height:850}}),360]]) {
 for (const id of ['S20','S21','S22','S30','S116']) {
  await target.goto(base+'#service-'+id);
  const detail=target.locator('#services .service-detail');
  await detail.locator('.service-topic, p').first().waitFor();
  await target.locator('#service-title').waitFor();
  const title=await target.locator('#service-title').textContent();
  assert.equal(await target.getByRole('heading',{name:title,exact:true}).count(),1);
  assert.equal(await detail.locator('a[href="#service-'+id+'"]').count(),0);
  assert(await target.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await target.goto(base+'#service-S22');
 const related=target.locator('.service-detail a[href="#service-S20"]').first();
 await related.click();assert.match(target.url(),/#service-S20$/);
 await target.goBack();await target.locator('#service-title').filter({hasText:'EventBridge'}).waitFor();
 if(width===360) await target.close();
}
await page.goto(base+'#day-03');await page.locator('.lesson-section').first().waitFor();assert(await page.locator('.lesson-section').first().locator('.lesson-block-table').count()>=2);assert(await page.locator('.lesson-section').first().locator('.lesson-points li').count()>=4);assert(await page.locator('.lesson-section').first().locator('figure').count()>=1);assert(await page.locator('.lesson-section').first().getByText('オーケストレーション（Orchestration）',{exact:true}).count()===1);assert(await page.locator('.lesson-section').first().locator('a[href="#service-S19"]').count()>=1);
await page.goto(base+'#day-02/section-4');await page.locator('#lesson-section-4').waitFor();assert(await page.locator('#lesson-section-4').isVisible());
await page.goto(base+'#flashcards-01');await page.locator('.flash-prompt').waitFor();
assert(!/採点に反映される設問/.test(await page.locator('.flash-list').textContent()));
await page.locator('#flash-mode').selectOption('due');
const first=await page.locator('.flash-prompt').textContent();
await page.getByRole('button',{name:'次 →',exact:true}).click();assert.notEqual(await page.locator('.flash-prompt').textContent(),first);
await page.getByRole('button',{name:'← 前',exact:true}).click();assert.equal(await page.locator('.flash-prompt').textContent(),first);
await page.locator('.flash-list button').nth(3).click();const fourth=await page.locator('.flash-prompt').textContent();assert.match(await page.locator('.flash-position').textContent(),/^4 \/ \d+$/);
await page.getByRole('button',{name:'答えを見る',exact:true}).click();await page.getByRole('button',{name:'覚えた',exact:true}).waitFor();
await page.locator('.flash-list button').nth(3).click();assert.equal(await page.locator('.flash-prompt').textContent(),fourth);assert.equal(await page.getByRole('button',{name:'覚えた',exact:true}).count(),0);
const cursor=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('sap03-flash-cursor')));
const savedCursor=await cursor(page);
assert.deepEqual([savedCursor.day,savedCursor.mode],['01','due']);
await page.evaluate(()=>{window.flashRouteProbe=true});
await page.locator('header a[href="#services"]').click();
await page.locator('.service-category-grid').waitFor();
await page.locator('header a[href="#flashcards"]').click();
await page.locator('.flash-prompt').waitFor();
assert(await page.evaluate(()=>window.flashRouteProbe));
assert.equal(await page.locator('.flash-prompt').textContent(),fourth);
assert.deepEqual(await cursor(page),savedCursor);
assert.equal(await page.evaluate(()=>localStorage.getItem('sap03-flash-progress')),null);
await page.reload();await page.locator('.flash-prompt').waitFor();
assert.equal(await page.locator('.flash-prompt').textContent(),fourth);
assert.deepEqual(await cursor(page),savedCursor);
await page.setViewportSize({width:360,height:800});await page.goto(base+'#day-02');await page.locator('.lesson-section').first().waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
await page.goto(base+'#flashcards-01');await page.locator('.flash-prompt').waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.goto(base+'#day-03');await page.locator('.lesson-section').first().waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.goto(base+'#services');await page.locator('.service-category-grid').waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.locator('.service-category-grid a[href="#services-category-network"]').click();await page.locator('.service-name-list').waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));for(const width of [1280,360]) {
 await page.setViewportSize({width,height:820});
 for(const [id,figureCount,sectionNumber] of [['S20',2,2],['S21',1,4]]) {
  await page.goto(base+'#service-'+id);
  const content=page.locator('#services .service-detail-content');
  await content.locator('#service-'+id+'-section-1').waitFor();
  assert(await content.locator('.service-topic').count()>=5);
  assert(await content.locator('.lesson-block table').count()>=3);
  assert.equal(await content.locator('figure').count(),figureCount);
  assert.equal(await content.locator('.service-topic').nth(sectionNumber-1).locator('figure').count(),1);
  for(const img of await content.locator('figure img').all()){
   await img.scrollIntoViewIfNeeded();
   assert(await img.evaluate(async e=>{await e.decode();return !!e.alt&&e.naturalWidth>0}));
  }
  assert.equal(await page.locator('.service-breadcrumb a[href="#services-category-integration"]').count(),1);
  const other=id==='S20'?'S21':'S20';
  assert(await content.locator('a[href="#service-'+other+'"]').count()>0);
  const link=page.locator('.service-detail-toc button').nth(sectionNumber-1);
  await link.focus();await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'service-'+id+'-section-'+sectionNumber);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
 }
}
assert.deepEqual(errors,[]);
const duePage=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
const last=cardIds.at(-1), penultimate=cardIds.at(-2);
await duePage.addInitScript(({ids,last})=>{
 const p=Object.fromEntries(ids.slice(0,-2).map(id=>[id,{level:2,due:'2099-12-31',rating:'good'}]));
 localStorage.setItem('sap03-flash-progress',JSON.stringify(p));
 localStorage.setItem('sap03-flash-cursor',JSON.stringify({day:'02',mode:'due',id:last}));
},{ids:cardIds,last});
const rate=async(p,name)=>{
 await p.getByRole('button',{name:'答えを見る',exact:true}).click();
 await p.getByRole('button',{name,exact:true}).click();
};
const listed=p=>p.locator('.flash-list button');
const cardTitle=p=>p.locator('.flash-prompt').textContent();
await duePage.goto(base+'#flashcards-02');await duePage.locator('.flash-prompt').waitFor();
assert.equal(await listed(duePage).count(),2);
assert.equal((await cursor(duePage)).id,last);
const lastTitle=await cardTitle(duePage);
await rate(duePage,'忘れた');
assert.equal(await listed(duePage).count(),2);
assert.equal((await cursor(duePage)).id,penultimate);
await listed(duePage).nth(1).click();
assert.equal(await cardTitle(duePage),lastTitle);
await rate(duePage,'覚えた');
assert.equal(await listed(duePage).count(),1);
assert.notEqual(await cardTitle(duePage),lastTitle);
assert.equal((await cursor(duePage)).id,penultimate);
await rate(duePage,'覚えた');
await duePage.getByText('対象カードなし',{exact:true}).waitFor();
assert.equal(await listed(duePage).count(),0);
assert.equal((await cursor(duePage)).id,undefined);
await duePage.locator('#flash-mode').selectOption('all');
assert.equal(await listed(duePage).count(),cardIds.length);
await listed(duePage).last().click();
assert.equal(await cardTitle(duePage),lastTitle);
await rate(duePage,'覚えた');
assert.equal(await listed(duePage).count(),cardIds.length);
assert(await duePage.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
await duePage.close();

const noStorage=await browser.newPage();
await noStorage.addInitScript(()=>{
 const set=Storage.prototype.setItem;
 Storage.prototype.setItem=function(key,value){
  if(key.startsWith('sap03-flash-'))throw new DOMException('Test quota','QuotaExceededError');
  return set.call(this,key,value);
 };
});
await noStorage.goto(base+'#flashcards-02');await noStorage.locator('.flash-prompt').waitFor();
await noStorage.locator('.flash-cursor-warning').waitFor({state:'visible'});
await noStorage.locator('#flash-mode').selectOption('due');
const deniedN=await listed(noStorage).count();
await listed(noStorage).nth(2).click();
const deniedPrompt=await cardTitle(noStorage);
await noStorage.locator('header a[href="#services"]').click();
await noStorage.locator('.service-category-grid').waitFor();
await noStorage.locator('header a[href="#flashcards"]').click();
await noStorage.locator('.flash-prompt').waitFor();
assert.equal(await noStorage.locator('#flash-day').inputValue(),'02');
assert.equal(await noStorage.locator('#flash-mode').inputValue(),'due');
assert.equal(await cardTitle(noStorage),deniedPrompt);
await rate(noStorage,'覚えた');
assert.equal(await listed(noStorage).count(),deniedN-1);
await noStorage.getByText('端末への保存に失敗しました。',{exact:true}).waitFor();
assert.equal(await noStorage.evaluate(()=>localStorage.getItem('sap03-flash-cursor')),null);
assert.equal(await noStorage.evaluate(()=>localStorage.getItem('sap03-flash-progress')),null);
await noStorage.close();
console.log('study UX: existing desktop/mobile routes; no-rating navigation; same-document and reload resume; due-mode last card, same-day reappearance, remove/empty, all-mode retention and quota-failure in-memory resume passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
