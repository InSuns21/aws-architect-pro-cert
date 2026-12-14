'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const docs = path.resolve(__dirname, '../docs');
const read = name => JSON.parse(fs.readFileSync(path.join(docs, name), 'utf8'));
const exists = name => fs.existsSync(path.join(docs, name));
const optional = (name, fallback) => exists(name) ? read(name) : fallback;
const base = new URL(process.env.MOCK_BROWSER_URL || 'http://127.0.0.1:8781/');
const days = read('manifest.json');
const groups = read('service-categories.json');
const services = read('services.json');
const mocks = fs.readdirSync(path.join(docs, 'mocks')).filter(name => /^[A-Z][0-9]*\.json$/.test(name))
  .map(name => ({ id: name.slice(0, -5), data: read('mocks/' + name) }));
const dayData = days.map(d => ({
  day: d,
  lesson: optional('content/' + d.id + '.json', { sections: [] }),
  quiz: optional('questions/' + d.id + '.json', { questions: [] }),
  flash: optional('flashcards/' + d.id + '.json', { flashcards: [] }),
}));
const serviceData = services.map(s => ({
  service: s,
  group: groups.find(g => g.serviceIds.includes(s.id)),
  detail: exists('service-details/' + s.id + '.json') ? read('service-details/' + s.id + '.json') : null,
}));

async function verify(browser, width) {
  const p = await browser.newPage({ viewport: { width, height: 850 } });
  p.setDefaultTimeout(15000);
  const failures = [];
  p.on('pageerror', e => failures.push(e.message));
  await p.route('**/*', r => new URL(r.request().url()).origin === base.origin ? r.continue() : r.abort());
  const hashes = new Set(['#']);
  const local = name => new URL(name, base).href;
  const links = async locator => (await locator.evaluateAll(els => els.map(el => el.hash))).sort();
  const move = async (hash, section, ready) => {
    await p.evaluate(h => { location.hash = h; }, hash);
    await p.locator(ready).first().waitFor();
    const active = await p.locator('main > section:not([hidden])').evaluateAll(els => els.map(el => el.id));
    assert.deepEqual(active, [section], hash);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), hash + ' overflows its viewport');
    hashes.add(hash);
  };
  const figures = async (scope, expected, hash) => {
    const images = p.locator(scope + ' figure img');
    assert.equal(await images.count(), expected.length, hash);
    for (const fig of expected) {
      const img = images.and(p.locator('img[src=' + JSON.stringify(fig.src) + ']'));
      assert.equal(await img.count(), 1, hash + ' ' + fig.src);
      await img.scrollIntoViewIfNeeded();
      await p.waitForFunction(src => [...document.images].some(e => e.getAttribute('src') === src && e.complete && e.naturalWidth > 0), fig.src);
      assert(await img.evaluate(async e => {
        try { await e.decode(); } catch { return false; }
        return e.naturalWidth > 0 && e.alt.trim().length > 0;
      }), hash + ' invalid image or missing alt text: ' + fig.src);
    }
  };

  try {
    await p.goto(local(''));
    await p.locator('#days a[href^="#day-"]').first().waitFor();
    const homeDayLinks = await links(p.locator('#days a[href^="#day-"]'));
    assert.deepEqual([...new Set(homeDayLinks)], days.map(d => '#day-' + d.id).sort());
    await move('#review', 'review', '#review h2');
    assert.equal(await p.locator('#review fieldset').count(), 0);

    const example = dayData.find(d => d.quiz.status === 'complete');
    const question = example.quiz.questions[0];
    await move('#day-' + example.day.id + '/questions', 'lesson', '#lesson fieldset');
    const field = p.locator('#lesson fieldset').first();
    const lang = p.locator('#question-lang');
    const choices = q => q.options.map((o, i) => String.fromCharCode(65 + i) + '. ' + o);
    const wrong = question.options.findIndex((_, i) => !question.correct.includes(i));
    await field.locator('input').nth(wrong).check();
    await lang.selectOption('en');
    assert.deepEqual(await field.locator('label span').allTextContents(), choices(question.en));
    assert(await field.locator('input').nth(wrong).isChecked());
    await field.getByRole('button', { name: 'Submit', exact: true }).click();
    await field.getByText('Incorrect', { exact: true }).waitFor();
    await lang.selectOption('ja');
    await field.getByText('不正解', { exact: true }).waitFor();
    assert.deepEqual(await field.locator('.result > p[lang=ja]').allTextContents(), question.rationales.map((value, i) => String.fromCharCode(65 + i) + '. ' + value));
    await move('#review', 'review', '#review fieldset');
    const review = p.locator('#review fieldset');
    assert.equal(await review.count(), 1);
    assert((await review.locator('legend').textContent()).includes(question.stem));
    for (const i of question.correct) await review.locator('input').nth(i).check();
    await review.getByRole('button', { name: '解答', exact: true }).click();
    await review.getByText('正解', { exact: true }).waitFor();
    await p.reload();
    await p.locator('#review').getByText('誤答はありません。', { exact: true }).waitFor();
    await move('#flashcards', 'flashcards', '#flashcards .flash-prompt');

    for (const { day, lesson, quiz, flash } of dayData) {
      const h = '#day-' + day.id;
      await move(h, 'lesson', '#lesson h2:text-is(' + JSON.stringify('Day ' + day.id + ' — ' + day.title) + ')');
      assert.equal(await p.locator('#lesson .lesson-section').count(), lesson.sections.length, h);
      assert.equal(await p.locator('#lesson fieldset').count(), quiz.questions.length, h);
      await figures('#lesson', lesson.diagrams || [], h);
      const toggle = p.locator('#lesson .lesson-toc-toggle');
      if (width <= 820) {
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', h);
        assert(!(await p.locator('#lesson-toc-items').isVisible()), h);
        await toggle.focus();
        await p.keyboard.press('Enter');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true', h);
      } else {
        assert(!(await toggle.isVisible()), h);
      }
      const toc = p.locator('#lesson .lesson-toc a[href$="/questions"]');
      await toc.focus();
      await p.keyboard.press('Enter');
      assert.equal(await p.evaluate(() => document.activeElement.id), 'lesson-questions', h);
      assert.equal(new URL(p.url()).hash, h + '/questions', h);
      if (flash.flashcards.length) {
        await move('#flashcards-' + day.id, 'flashcards', '#flashcards .flash-prompt');
        assert.equal(await p.locator('#flash-day').inputValue(), day.id);
        assert.equal(await p.locator('.flash-list button').count(), flash.flashcards.length, day.id);
      }
    }

    await move('#services', 'services', '#services .service-category-grid');
    assert.deepEqual(await links(p.locator('.service-category-grid a')), groups.map(g => '#services-category-' + g.id).sort());
    for (const g of groups) {
      const h = '#services-category-' + g.id;
      await move(h, 'services', '.service-category-nav a[aria-current=page][href="' + h + '"]');
      assert.deepEqual(await links(p.locator('.service-name-list a')), g.serviceIds.map(id => '#service-' + id).sort(), h);
    }
    await p.getByRole('searchbox', { name: 'サービス検索' }).fill('DynamoDB');
    await p.locator('.service-name-list a[href="#service-S30"]').waitFor();
    await p.getByRole('searchbox', { name: 'サービス検索' }).fill('absolutely_no_matching_aws_service');
    assert.equal(await p.locator('.service-name-list a').count(), 0);

    for (const { service, group, detail } of serviceData) {
      const id = service.id;
      const h = '#service-' + id;
      await move(h, 'services', '#services [data-service-id="' + id + '"]');
      assert.equal(await p.locator('#service-title').textContent(), service.name, h);
      assert.equal(await p.locator('.service-breadcrumb a[href="#services-category-' + group.id + '"]').count(), 1, h);
      if (detail?.sections?.length) {
        await p.locator('#service-' + id + '-section-1').waitFor();
        assert.equal(await p.locator('.service-topic').count(), detail.sections.length, h);
        await figures('#services', detail.diagrams || [], h);
      } else if (!detail) {
        await p.locator('#services').getByText('詳細執筆前', { exact: true }).waitFor();
      }
    }
    await move('#mock', 'mock', '#mock h2');
    const availableMocks = mocks.filter(({id,data}) => data.status === 'complete' ||
      (id === 'A2' && data.status === 'sample' && data.publicReview === true));
    for (const {id,data} of availableMocks) {
      const link = p.locator('#mock a[href="#mock-' + id + '"]');
      await link.waitFor();
      if (id === 'A2' && data.publicReview === true) assert.equal(await link.textContent(), '模試 A（改訂レビュー版）');
    }
    for (const {id,data} of availableMocks) {
      await move('#mock-' + id, 'mock', '#mock button:text-is("開始")');
      if (id === 'A2' && data.publicReview === true) await p.locator('#mock h2:text-is("模試 A（改訂レビュー版）")').waitFor();
    }

    assert.deepEqual(failures, [], width + ' JS errors');
    console.log(width + 'px: ' + hashes.size + ' distinct routes; all registered days, categories, services and available decks/mocks');
  } finally {
    await p.close();
  }
}

(async () => {
  const executablePath = process.env.CHROMIUM_EXECUTABLE;
  const browser = await chromium.launch(executablePath ? { executablePath } : {});
  try {
    await Promise.all([360, 1280].map(w => verify(browser, w)));
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
