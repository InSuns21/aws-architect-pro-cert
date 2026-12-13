'use strict';
// Requires Playwright and an installed Chromium. Start the site on 127.0.0.1:8781.
// Options: MOCK_BROWSER_URL=http://127.0.0.1:8781/ CHROMIUM_EXECUTABLE=/path/to/chromium
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {duration} = require('../docs/mock.js');
const base = process.env.MOCK_BROWSER_URL || 'http://127.0.0.1:8781/';
const now = new Date('2026-12-13T03:00:00Z');
const makeFixture = () => ({
  id:'A',status:'complete',questions:Array.from({length:75},(_,i)=>{
    const n = i === 1 ? 5 : 4, id = 'A-' + String(i+1).padStart(2,'0');
    return {
      id, task:(i%5+1)+'.1', stem:'日本語の模擬問題 ' + id,
      options:Array.from({length:n},(_,j)=>'選択肢 '+(j+1)), correct:n===5?[0,2]:[1],
      rationales:Array.from({length:n},(_,j)=>'テスト専用解説 '+(j+1)),
      en:{stem:'English mock question '+id, options:Array.from({length:n},(_,j)=>'Option '+(j+1)),
        rationales:Array.from({length:n},(_,j)=>'TEST-ONLY rationale '+(j+1))},
      sources:[{title:'AWS',url:'https://aws.amazon.com/certification/'}],
    };
  }),
});
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {}),
    args:['--no-sandbox','--disable-dev-shm-usage'],
  });
  try {
    const broken = [];
    const page = await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
    page.on('pageerror',e=>broken.push(e.message));
    const panel = page.locator('#mock');
    const opt = panel.locator('input');
    const click = (name) => panel.getByRole('button',{name,exact:true}).click();
    const waitText = async (t) => panel.getByText(t,{exact:true}).first().waitFor();
    await page.route('**/mocks/A.json',r=>r.fulfill({json:makeFixture()}));
    await page.route('**/mocks/B.json',r=>r.fulfill({status:404,body:''}));
    await page.clock.install({time:now});
    await page.goto(base+'#mock-A',{waitUntil:'domcontentloaded'});
    await click('開始');
    await panel.getByRole('timer').waitFor();
    assert.match(await panel.getByRole('timer').textContent(),/^(03:00:00|02:59:[0-5][0-9])$/);
    await opt.nth(1).check();
    await click('見直し');
    await page.locator('#question-lang').selectOption('en');
    await panel.getByText('1. English mock question A-01',{exact:true}).waitFor();
    assert(await opt.nth(1).isChecked());
    assert(!await panel.getByText(/TEST-ONLY rationale/).count());
    await click('次の設問');
    await opt.nth(0).check();
    await opt.nth(2).check();
    await opt.nth(3).click();
    assert(!(await opt.nth(3).isChecked()));
    const started = await page.evaluate(()=>JSON.parse(localStorage.getItem('sap03-mock-v1-A')).startedAt);
    await page.clock.setSystemTime(new Date(started+40*60*1000));
    await page.reload({waitUntil:'domcontentloaded'});
    await panel.getByText('2. English mock question A-02',{exact:true}).waitFor();
    assert(await opt.nth(0).isChecked() && await opt.nth(2).isChecked());
    assert.match(await panel.getByRole('timer').textContent(),/^02:(20:00|19:[0-5][0-9])$/);
    assert.equal(await panel.getByRole('button',{name:'設問 1、回答済み、見直し',exact:true}).count(),1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await click('提出');
    await waitText('未回答 73問。提出しますか？');
    assert(!await panel.getByText(/TEST-ONLY rationale/).count());
    await click('回答に戻る');
    await click('提出');
    await click('提出を確定');
    await waitText('正答 2 / 75（3%）');
    await panel.locator('summary').first().click();
    await waitText('TEST-ONLY rationale 1');
    await page.locator('#question-lang').selectOption('ja');
    await waitText('正答 2 / 75（3%）');
    await panel.locator('summary').first().click();
    await waitText('テスト専用解説 1');
    await click('再受験');
    await click('戻る');
    await waitText('提出済み');
    await click('再受験');
    await click('開始');
    await panel.getByRole('timer').waitFor();
    assert(!await opt.nth(1).isChecked());
    await opt.nth(1).check();
    const restarted = await page.evaluate(()=>JSON.parse(localStorage.getItem('sap03-mock-v1-A')).startedAt);
    await page.clock.setSystemTime(new Date(restarted+duration+60_000));
    await page.reload({waitUntil:'domcontentloaded'});
    await waitText('時間切れで提出しました。');
    await waitText('正答 1 / 75（1%）');
    await page.locator('a[href="#mock"]').first().click();
    await panel.getByRole('link',{name:'模試 B',exact:true}).click();
    await waitText('準備中');
    assert.equal(await panel.getByRole('button',{name:'開始',exact:true}).count(),0);
    await page.locator('a[href="#flashcards"]').first().click();
    await page.locator('#flashcards h2').waitFor();
    assert(!await panel.isVisible());
    assert.deepEqual(broken,[]);
    console.log('mobile: unavailable paper, 180-minute timer, exact multiple-response, hidden pre-submit keys, language, flags, resume, scoring, restart, automatic expiry, and route isolation passed');

    const desktop = await browser.newPage({viewport:{width:1280,height:900}});
    await desktop.route('**/mocks/A.json',r=>r.fulfill({json:makeFixture()}));
    await desktop.addInitScript(()=>{
      const put=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v) {
        if(k.startsWith('sap03-mock-')) throw new DOMException('storage denied','QuotaExceededError');
        return put.call(this,k,v);
      };
    });
    await desktop.goto(base+'#day-27',{waitUntil:'domcontentloaded'});
    await desktop.locator('#lesson').getByRole('link',{name:'模試 A',exact:true}).click();
    await desktop.getByRole('button',{name:'開始',exact:true}).click();
    await desktop.getByRole('status').filter({hasText:'端末に保存できません。'}).waitFor();
    await desktop.locator('#mock input').first().check();
    assert(await desktop.locator('#mock input').first().isChecked());
    console.log('desktop: direct entry from Day 27 and usable in-memory operation with storage failure passed');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
