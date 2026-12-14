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
    await page.route('**/mocks/A2.json',r=>r.fulfill({status:404,body:''}));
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
    await panel.getByRole('link',{name:'模試 B',exact:true}).waitFor();
    assert.equal(await panel.getByRole('link',{name:'模試 A（改訂版）',exact:true}).count(),0);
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
    const unpublished = await browser.newPage({viewport:{width:360,height:850}});
    const hidden = makeFixture();
    hidden.id = 'A2'; hidden.status = 'sample';
    for (const q of hidden.questions) q.id = q.id.replace(/^A-/, 'A2-');
    await unpublished.route('**/mocks/A2.json',r=>r.fulfill({json:hidden}));
    await unpublished.goto(base+'#mock-A2');
    await unpublished.locator('#mock').getByText('準備中',{exact:true}).waitFor();
    assert.equal(await unpublished.locator('#mock').getByRole('button',{name:'開始',exact:true}).count(),0);
    await unpublished.close();
    for (const width of [360,1280]) for (const reviewing of [false,true]) {
      const versionPage = await browser.newPage({viewport:{width,height:850}});
      const before = makeFixture();
      const edited = structuredClone(before);
      edited.id = 'A2';
      if (reviewing) Object.assign(edited,{status:'sample',publicReview:true});
      const editionLabel = reviewing ? '模試 A（改訂レビュー版）' : '模試 A（改訂版）';
      for (const q of edited.questions) q.id = q.id.replace(/^A-/, 'A2-');
      edited.questions[0].stem += ' 改訂版';
      const oldKey = 'sap03-mock-v1-A', newKey = 'sap03-mock-v1-A2';
      const errors=[];
      versionPage.on('pageerror',e=>errors.push(e.message));
      await versionPage.route('**/mocks/A.json',r=>r.fulfill({json:before}));
      await versionPage.route('**/mocks/A2.json',r=>r.fulfill({json:edited}));
      await versionPage.goto(base+'#mock-A');
      const mock=versionPage.locator('#mock');
      const clickVersion=name=>mock.getByRole('button',{name,exact:true}).click();
      await clickVersion('開始');
      await mock.locator('input').nth(1).check();
      const saved = await versionPage.evaluate(k=>localStorage.getItem(k),oldKey);
      await mock.getByRole('link',{name:editionLabel,exact:true}).click();
      await clickVersion('開始');
      assert.equal(await mock.locator('input:checked').count(),0);
      await mock.locator('input').nth(2).check();
      const newSaved = await versionPage.evaluate(k=>localStorage.getItem(k),newKey);
      assert(newSaved && newSaved !== saved);
      await versionPage.reload();
      assert(await mock.locator('input').nth(2).isChecked());
      assert.equal(await versionPage.evaluate(k=>localStorage.getItem(k),oldKey),saved);
      await mock.getByRole('link',{name:'← 総合模試',exact:true}).click();
      await mock.getByRole('link',{name:'模試 A（初版）',exact:true}).click();
      await mock.getByRole('heading',{name:'模試 A（初版）',exact:true}).waitFor();
      assert(await mock.locator('input').nth(1).isChecked());
      await clickVersion('提出'); await clickVersion('提出を確定');
      await mock.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      await versionPage.goto(base+'#mock-A2');
      await mock.getByRole('heading',{name:editionLabel,exact:true}).waitFor();
      await mock.locator('input').nth(2).waitFor();
      assert(await mock.locator('input').nth(2).isChecked());
      await versionPage.goto(base+'#mock-A');
      await mock.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      assert.equal(await versionPage.evaluate(k=>localStorage.getItem(k),newKey),newSaved);
      assert(await versionPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      await versionPage.close();
      console.log(width,'mock A and A2: old resume and score preserved, new attempt isolated');
    }
    for (const width of [360,1280]) {
      const page = await browser.newPage({viewport:{width,height:850}});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      const fixture = (id, status='complete') => {
        const paper = makeFixture();
        paper.id = id; paper.status = status;
        for (const q of paper.questions) q.id = q.id.replace(/^A-/, id+'-');
        return paper;
      };
      const pages = {A:fixture('A'), A2:fixture('A2','sample'), A3:fixture('A3'), B:fixture('B'), B2:fixture('B2','sample')};
      pages.A2.publicReview = true;
      const multi = pages.A3.questions[0];
      multi.correct = [0,2,4];
      multi.stem += '\n\n変更できない条件。\n監査の要件。';
      multi.en.stem += '\n\nA constraint that cannot change.\nAn audit requirement.';
      const longToken = 'serviceControlPolicyExplanatoryToken'.repeat(6);
      multi.options[0] += ' ' + longToken;
      multi.en.options[0] += ' ' + longToken;

      for (const c of [multi,multi.en]) {
        c.options.push('Option 5','Option 6');
        c.rationales.push('Rationale 5','Rationale 6');
      }
      for (const id of Object.keys(pages)) {
        await page.route('**/mocks/'+id+'.json',r=>r.fulfill({json:pages[id]}));
      }
      const panel=page.locator('#mock');
      const go = id => page.goto(base+'#mock'+(id ? '-'+id : ''));
      const click = name => panel.getByRole('button',{name,exact:true}).click();
      const saved = id => page.evaluate(id => localStorage.getItem('sap03-mock-v1-'+id),id);
      await page.clock.install({time:now});
      await go('');
      const catalog = panel.getByRole('link',{name:'模試 A（新版）',exact:true});
      await catalog.waitFor();
      assert.equal(await panel.locator('li > a').evaluateAll(a=>a.map(x=>x.hash).join(',')),'#mock-A3,#mock-A2,#mock-A,#mock-B');
      await go('B2'); await panel.getByText('準備中',{exact:true}).waitFor();
      assert.equal(await panel.getByRole('button',{name:'開始',exact:true}).count(),0);
      for (const id of ['A','A2','B']) {
        await go(id); await click('開始'); await panel.locator('input').nth(1).check();
        if (id==='A2') continue; // Keep one older edition in progress, the other two submitted.
        await click('提出'); await click('提出を確定');
        await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      }
      const originals = await Promise.all(['A','A2','B'].map(saved));
      assert(originals.every(Boolean));
      await go('A2');
      await panel.getByRole('link',{name:'模試 A（新版）',exact:true}).click();
      await click('開始'); assert.equal(await panel.locator('input:checked').count(),0);
      assert.equal(await panel.locator('input').count(),6);
      const stem = panel.locator('legend.mock-stem');
      const visibleLineBreak = node => {
        const text = node.firstChild;
        const i = text.data.indexOf('\n\n');
        if (i < 0 || getComputedStyle(node).whiteSpace !== 'pre-line') return false;
        const first = new Range(), second = new Range();
        first.setStart(text,0); first.setEnd(text,1);
        second.setStart(text,i+2); second.setEnd(text,i+3);
        return second.getBoundingClientRect().top-first.getBoundingClientRect().top >= parseFloat(getComputedStyle(node).fontSize)*2;
      };
      assert(await stem.evaluate(visibleLineBreak));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.locator('#question-lang').selectOption('en');
      assert((await stem.textContent()).includes(multi.en.stem));
      assert(await stem.evaluate(visibleLineBreak));

      for(const i of [0,2,4]) await panel.locator('input').nth(i).check();
      await page.reload();await panel.locator('input:checked').last().waitFor();
      assert.deepEqual(await panel.locator('input:checked').evaluateAll(inputs=>inputs.map(e=>+e.value)),[0,2,4]);
      await click('提出'); await click('提出を確定');
      await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      const firstResult = panel.locator('details.mock-result').first();
      await firstResult.locator('summary').click();
      assert(await firstResult.locator('.mock-stem').evaluate(visibleLineBreak));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      pages.B2.status='complete';
      await go(''); await page.reload();
      await panel.getByRole('link',{name:'模試 B（新版）',exact:true}).click();
      await click('開始');
      assert.equal(await panel.locator('input:checked').count(),0);
      await panel.locator('input').nth(1).check();
      const startedAt = JSON.parse(await saved('B2')).startedAt;
      await page.clock.setSystemTime(new Date(startedAt+duration+1000));
      await page.reload();
      await panel.getByText('時間切れで提出しました。',{exact:true}).waitFor();
      assert.deepEqual(await Promise.all(['A','A2','B'].map(saved)),originals);
      assert(await saved('A3') && await saved('B2'));
      await go('A2');
      await panel.getByText('時間切れで提出しました。',{exact:true}).waitFor();
      // A2 reaches its own deadline after re-opening; the original saved bytes were compared before opening it.
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(width,'mock A3 and B2: sample hidden, new links, three answers, exact scores, expiry and unchanged older records');
    }

    const a3QuestionIndex = require('../docs/mocks/A3.json').questions.findIndex(q=>q.id==='A3-39');
    assert(a3QuestionIndex >= 0);
    for (const width of [360,1280]) for (const mode of ['active','submitted','expired']) {
      const page = await browser.newPage({viewport:{width,height:850}});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      const startedAt=now.getTime()-(mode==='expired' ? duration+1_000 : 60_000);
      const saved = {
        version:1,paper:'A3',signature:'d244b62d',startedAt,position:a3QuestionIndex,
        answers:{'A3-39':[2]},marked:['A3-39'],
        submittedAt:mode==='submitted' ? startedAt+30_000 : null,reason:mode==='submitted' ? 'manual' : null,
      };
      // The real A3 paper is fetched, not a synthetic fixture.
      await page.addInitScript(state=>{
        if (!localStorage.getItem('sap03-mock-v1-A3')) {
          localStorage.setItem('sap03-mock-v1-A3',JSON.stringify(state));
          localStorage.setItem('sap03-mock-v1-A','unrelated-history-sentinel');
        }
      },saved);
      await page.clock.install({time:now});
      await page.goto(base+'#mock-A3');
      const panel=page.locator('#mock'), opt=panel.locator('input[name="mock-A3-39"]');
      if (mode==='active') {
        const stem=panel.locator('legend.mock-stem');
        await stem.filter({hasText:'Essentialsは旧 Infrequent Access'}).waitFor();
        assert.equal(await opt.count(),4);
        assert(await opt.nth(2).isChecked());
        assert.equal(await panel.getByRole('button',{name:'見直し',exact:true}).getAttribute('aria-pressed'),'true');
        assert.match(await panel.getByRole('timer').textContent(),/^02:(59:00|58:[0-5][0-9])$/);
        assert.equal(await panel.locator('details.mock-result').count(),0);
        assert.equal(await panel.getByText(/名称のみで/).count(),0);
        await page.locator('#question-lang').selectOption('en');
        await stem.filter({hasText:'Essentials is the current name'}).waitFor();
        await page.reload();
        await stem.filter({hasText:'Essentials is the current name'}).waitFor();
        assert(await opt.nth(2).isChecked());
        assert.equal(await panel.locator('details.mock-result').count(),0);
        assert.equal(await panel.getByText(/rename only/).count(),0);
        await panel.getByRole('button',{name:'提出',exact:true}).click();
        await panel.getByRole('button',{name:'提出を確定',exact:true}).click();
      }
      await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      const q39=panel.locator('details.mock-result').nth(a3QuestionIndex);
      await q39.locator('summary').click();
      await q39.locator('.mock-stem').filter({hasText:/Essentials/}).waitFor();
      const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('sap03-mock-v1-A3')));
      assert.equal(stored.startedAt,startedAt);
      assert.equal(stored.reason,mode==='expired' ? 'expired' : 'manual');
      if(mode==='submitted') assert.equal(stored.submittedAt,saved.submittedAt);
      if(mode==='expired') {
        await panel.getByText('時間切れで提出しました。',{exact:true}).waitFor();
        assert.equal(stored.submittedAt,startedAt+duration);
      }
      assert.deepEqual(stored.answers,saved.answers);
      assert.deepEqual(stored.marked,saved.marked);
      assert.equal(await page.evaluate(()=>localStorage.getItem('sap03-mock-v1-A')),'unrelated-history-sentinel');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(width,'CloudWatch Logs Essentials rename: previous A3 '+mode+' preserved');
    }

    for (const width of [360,1280]) for (const [id, prior, other, focus] of [
      ['A3','64f04b3b','7237a7af','A3-53'],
      ['B2','7237a7af','64f04b3b','B2-66'],
    ]) for (const mode of ['active','submitted','expired','unknown','cross-edition']) {
      const actual = require('../docs/mocks/' + id + '.json');
      const pos = actual.questions.findIndex(q => q.id === focus);
      const ans = actual.questions[pos].correct;
      const page = await browser.newPage({viewport:{width,height:850}});
      const startedAt = now.getTime() - (mode === 'expired' ? duration + 1000 : 60_000);
      const key = 'sap03-mock-v1-' + id;
      const otherKey = 'sap03-mock-v1-' + (id === 'A3' ? 'B2' : 'A3');
      const stale = ['unknown','cross-edition'].includes(mode);
      const record = {
        version:1,paper:id,signature:mode === 'unknown' ? 'ffffffff' : mode === 'cross-edition' ? other : prior,
        startedAt,position:pos,answers:{[focus]:ans},marked:[focus],
        submittedAt:mode === 'submitted' ? startedAt + 30_000 : null,reason:mode === 'submitted' ? 'manual' : null,
      };
      await page.addInitScript(({key,otherKey,record}) => {
        if (localStorage.getItem(key) === null) localStorage.setItem(key,JSON.stringify(record));
        if (localStorage.getItem(otherKey) === null) localStorage.setItem(otherKey,'other-paper-record');
      },{key,otherKey,record});
      await page.clock.install({time:now});
      await page.goto(base+'#mock-'+id);
      const panel = page.locator('#mock');
      const saved = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)),key);
      if (stale) {
        await panel.getByText('保存済みの模試を読み込めませんでした。',{exact:true}).waitFor();
        assert.equal(await panel.locator('details.mock-result').count(),0);
        assert.deepEqual(await saved(),record);
      } else if (mode === 'active') {
        const stem = panel.locator('legend.mock-stem');
        await stem.filter({hasText:actual.questions[pos].stem}).waitFor();
        const input = panel.locator('input[name="mock-'+focus+'"]').nth(ans[0]);
        assert(await input.isChecked());
        assert.equal(await panel.getByRole('button',{name:'見直し',exact:true}).getAttribute('aria-pressed'),'true');
        assert.match(await panel.getByRole('timer').textContent(),/^02:(59:00|58:[0-5][0-9])$/);
        assert.deepEqual(await saved(),record);
        await page.locator('#question-lang').selectOption('en');
        await stem.filter({hasText:actual.questions[pos].en.stem}).waitFor();
        await page.reload();
        await stem.filter({hasText:actual.questions[pos].en.stem}).waitFor();
        assert(await input.isChecked());
        assert.deepEqual(await saved(),record);
        assert.equal(await panel.locator('details.mock-result').count(),0);
      } else {
        await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
        const result = panel.locator('details.mock-result').nth(pos);
        await result.locator('summary').click();
        await result.locator('.mock-stem').filter({hasText:actual.questions[pos].stem}).waitFor();
        await page.locator('#question-lang').selectOption('en');
        await panel.locator('details.mock-result').nth(pos).locator('summary').click();
        await panel.locator('details.mock-result').nth(pos).locator('.mock-stem').filter({hasText:actual.questions[pos].en.stem}).waitFor();
        assert.deepEqual(await saved(),mode === 'submitted' ? record : {...record,submittedAt:startedAt+duration,reason:'expired'});
      }
      assert.equal(await page.evaluate(k=>localStorage.getItem(k),otherKey),'other-paper-record');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.close();
      console.log(width,id,mode,'precise premises exact compat');
    }

    const a2Paper = require('../docs/mocks/A2.json');
    const a2Index = a2Paper.questions.findIndex(q=>q.id==='A2-50');
    const mockCore = require('../docs/mock.js');
    assert(a2Index >= 0);
    for (const width of [360,1280]) for (const preexistingResult of [false,true]) {
      const p=await browser.newPage({viewport:{width,height:850}});
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      await p.clock.install({time:now});
      const saved=mockCore.create(a2Paper,now.getTime()-60_000);
      saved.position=a2Index; saved.answers['A2-50']=[0]; saved.marked=['A2-50'];
      const oldResult=mockCore.finish(saved,saved.startedAt+30_000);
      if (preexistingResult) await p.addInitScript(state=>{
        if (!localStorage.getItem('sap03-mock-v1-A2')) localStorage.setItem('sap03-mock-v1-A2',JSON.stringify(state));
      },oldResult);
      await p.goto(base+'#mock-A2');
      const panel=p.locator('#mock');
      const edition=panel.locator('.mock-edition-notice');
      const teachingNote=panel.locator('.mock-current-spec');
      const click=(name)=>panel.getByRole('button',{name,exact:true}).click();
      const stored=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('sap03-mock-v1-A2')));
      if (!preexistingResult) {
        await edition.filter({hasText:'作成時のサービス仕様'}).waitFor();
        await panel.getByRole('link',{name:'模試 A（新版）',exact:true}).waitFor();
        assert.equal(await teachingNote.count(),0);
        assert.equal(await panel.getByText(/vCenter|エージェントレス|A2-50/).count(),0);
        await p.locator('#question-lang').selectOption('en');
        await edition.filter({hasText:'service assumptions used when it was written'}).waitFor();
        assert.equal(await teachingNote.count(),0);
        await click('開始');
        await panel.getByRole('button',{name:new RegExp('^設問 '+(a2Index+1)+'、')}).click();
        await panel.locator('input[name="mock-A2-50"]').first().check();
        await click('見直し');
        assert.equal(await edition.count(),0);
        assert.equal(await teachingNote.count(),0);
        assert.equal(await panel.getByText(/Agentless replication in AWS Transform MGN is no longer available/).count(),0);
        const underway=await stored();
        await p.reload();
        assert(await panel.locator('input[name="mock-A2-50"]').first().isChecked());
        assert.equal(await panel.getByRole('button',{name:'見直し',exact:true}).getAttribute('aria-pressed'),'true');
        assert.deepEqual(await stored(),underway);
        await click('提出');
        assert.equal(await teachingNote.count(),0);
        await click('提出を確定');
      }
      await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      const previous=await stored();
      if (preexistingResult) assert.deepEqual(previous,oldResult);
      assert.equal(await edition.count(),0);
      assert.equal(await teachingNote.count(),1);
      assert(!await teachingNote.isVisible());
      const review=panel.locator('details.mock-result').nth(a2Index);
      await review.locator('summary').click();
      assert(await teachingNote.isVisible());
      assert.equal(await teachingNote.getByRole('link').getAttribute('href'),'https://docs.aws.amazon.com/mgn/latest/ug/installing-vcenter-overview-mgn.html');
      await p.locator('#question-lang').selectOption('ja');
      await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      await review.locator('summary').click();
      await teachingNote.getByText(/新規導入には利用できません/).waitFor();
      await p.locator('#question-lang').selectOption('en');
      await panel.getByText('正答 1 / 75（1%）',{exact:true}).waitFor();
      await review.locator('summary').click();
      await teachingNote.getByText(/no longer available for new deployments/).waitFor();
      assert.deepEqual(await stored(),previous);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      await p.close();
      console.log(width,'A2 note only: '+(preexistingResult?'submitted result preserved':'pre-start warning, no hints, resume and score'));
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
