const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
 try{
 for(const width of [360,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});
  const absent=[];page.on('request',r=>{if(/cheatsheets\/T(?!01)\d+.json/.test(r.url()))absent.push(r.url())});
  await page.goto('http://127.0.0.1:8781/#cheatsheet-T01/queue-order');
  const answer=page.locator('.cheat-toggle').first(), mark=page.locator('.cheat-mark').first();
  await answer.waitFor();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'cheat-queue-order');
  assert.equal(await answer.getAttribute('aria-expanded'),'false');
  await answer.focus(); await page.keyboard.press('Enter');
  assert.equal(await answer.getAttribute('aria-expanded'),'true');
  await page.getByRole('button',{name:'全解答を隠す'}).click();
  assert.equal(await answer.getAttribute('aria-expanded'),'false');
  const inline=page.locator('[data-block-id=consumer-processing] .cheat-toggle');await inline.click();assert.equal(await inline.getAttribute('aria-expanded'),'true');
  await page.getByRole('checkbox',{name:'苦手のみ'}).check();assert(await page.getByRole('status').filter({hasText:'苦手に登録した項目はありません'}).isVisible());await page.getByRole('checkbox',{name:'苦手のみ'}).uncheck();
  await mark.click();
  await page.reload();await mark.waitFor();
  assert.equal(await mark.getAttribute('aria-pressed'),'true');
  await page.getByRole('checkbox',{name:'苦手のみ'}).check();
  assert.equal(await page.locator('.cheat-table tbody tr:visible').count(),1);assert(!(await inline.isVisible()));
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('.cheat-print-blank:visible').count(),3);
  await page.evaluate(()=>document.body.dataset.cheatPrint='answers');
  assert.equal(await page.locator('.cheat-print-answer:visible').count(),3);
  const pdf=await page.pdf({format:'A4'}); assert(pdf.subarray(0,4).equals(Buffer.from('%PDF')));
  await page.emulateMedia({media:'screen',colorScheme:'dark'});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('#cheatsheets > a').click();
  await page.getByRole('searchbox').fill('メッセージグループID');
  await page.locator('#cheatsheets li a').first().waitFor();
  assert(!(await page.locator('#cheatsheets li').allTextContents()).join('').includes('メッセージグループID'));
  await page.goBack();await answer.waitFor();
  await page.goForward();await page.getByRole('searchbox').waitFor();
  await page.goBack();await answer.waitFor();
  await page.evaluate(()=>localStorage.setItem('sap03-cheatsheet-weak-v1','{broken'));
  await page.reload();await answer.waitFor();
  assert.equal(await mark.getAttribute('aria-pressed'),'false');
  await page.locator('#cheat-lang').selectOption('en');
  await page.getByText('Ordering orders',{exact:true}).first().waitFor();
  await page.evaluate(()=>location.hash='#flashcards-04');
  await page.locator('#flashcards:visible').waitFor();
  await page.evaluate(()=>location.hash='#day-04');
  await page.locator('#lesson:visible').waitFor();
  assert.deepEqual(absent,[]);await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
