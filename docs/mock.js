'use strict';
(() => {
  const duration = 180 * 60 * 1000;
  const key = id => 'sap03-mock-v1-' + id;
  const deadline = s => s.startedAt + duration;
  const remaining = (s, now) => Math.max(0, Math.min(duration / 1000,
    Math.ceil((deadline(s) - now) / 1000)));
  const timeLabel = n => [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60]
    .map(v => String(v).padStart(2, '0')).join(':');
  function signature(paper) {
    // Answer indices are only reusable with the same question/option order and answer key.
    const text = JSON.stringify(paper.questions.map(q => [q.id,q.task,q.stem,q.options,q.correct,q.en.stem,q.en.options]));
    let hash = 0x811c9dc5;
    for (let i=0; i<text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i),0x01000193);
    return (hash >>> 0).toString(16);
  }
  const create = (paper, now) => ({
    version: 1, paper: paper.id, signature: signature(paper), startedAt: now,
    submittedAt: null, reason: null, position: 0, answers: {}, marked: [],
  });
  const finish = (s, now) => s.submittedAt !== null ? s : {
    ...s, submittedAt: now >= deadline(s) ? deadline(s) : Math.max(s.startedAt, now),
    reason: now >= deadline(s) ? 'expired' : 'manual',
  };
  const reconcile = (s, now) => now >= deadline(s) ? finish(s, now) : s;
  function matchesSignature(state, paper) {
    const current = signature(paper);
    // REV-MOCK-PRECISE-PREMISES: wording only; IDs, option order and scoring are unchanged.
    // Match the exact current signature before accepting a predecessor of the same edition.
    return state.signature === current
      || (paper.id === 'A3' && current === '78a2dd8d'
        && ['d244b62d', '64f04b3b'].includes(state.signature))
      || (paper.id === 'B2' && current === 'aa49577b' && state.signature === '7237a7af');
  }
  function validState(s, paper) {
    if (!s || s.version !== 1 || s.paper !== paper.id || !matchesSignature(s, paper)
      || !Number.isSafeInteger(s.startedAt) || s.startedAt < 0
      || !Number.isInteger(s.position) || s.position < 0 || s.position >= paper.questions.length
      || !s.answers || typeof s.answers !== 'object' || Array.isArray(s.answers)
      || !Array.isArray(s.marked) || new Set(s.marked).size !== s.marked.length) return false;
    if (s.submittedAt === null ? s.reason !== null
      : (!Number.isSafeInteger(s.submittedAt) || s.submittedAt < s.startedAt
      || s.submittedAt > deadline(s) || !['expired', 'manual'].includes(s.reason)
      || (s.reason === 'expired' ? s.submittedAt !== deadline(s) : s.submittedAt === deadline(s)))) return false;
    const byId = new Map(paper.questions.map(q => [q.id, q]));
    return s.marked.every(id => byId.has(id)) && Object.entries(s.answers).every(([id, values]) => {
      const q = byId.get(id);
      return q && Array.isArray(values) && values.length <= q.correct.length
        && new Set(values).size === values.length
        && values.every(v => Number.isInteger(v) && v >= 0 && v < q.options.length);
    });
  }
  function storage(getStorage) {
    return {
      load(paper) {
        try {
          const raw = getStorage().getItem(key(paper.id));
          if (raw === null) return { state: null, error: null };
          const state = JSON.parse(raw);
          return validState(state, paper)
            ? { state, error: null } : { state: null, error: 'invalid' };
        } catch (err) { return { state: null, error: err instanceof SyntaxError ? 'invalid' : 'blocked' }; }
      },
      save(state) {
        try { getStorage().setItem(key(state.paper), JSON.stringify(state)); return true; }
        catch { return false; }
      },
    };
  }
  const isCorrect = (q, answers) => {
    const picked = answers[q.id] || [];
    return picked.length === q.correct.length && q.correct.every(i => picked.includes(i));
  };
  function score(paper, answers) {
    const domains = Array.from({length: 5}, () => ({correct: 0, total: 0}));
    let correct = 0;
    for (const q of paper.questions) {
      const d = domains[Number(q.task[0]) - 1];
      d.total++;
      if (isCorrect(q, answers)) { d.correct++; correct++; }
    }
    return { correct, total: paper.questions.length, domains };
  }
  // Only the explicitly published A2 review edition can be attempted before completion.
  const isPublicReview = (p, id) => id === 'A2' && p?.id === id && p.status === 'sample' && p.publicReview === true;
  const a2Label = p => isPublicReview(p, 'A2') ? '模試 A（改訂レビュー版）' : '模試 A（改訂版）';
  function usablePaper(p, id) {
    if (!p || p.id !== id || (p.status !== 'complete' && !isPublicReview(p, id)) || !Array.isArray(p.questions) || p.questions.length !== 75) return false;
    const ids = new Set();
    return p.questions.every(q => {
      if (!q || typeof q.id !== 'string' || !q.id.startsWith(id + '-') || ids.has(q.id)
        || typeof q.stem !== 'string' || typeof q.en?.stem !== 'string' || !/^[1-5]\.[1-5]$/.test(q.task)
        || !Array.isArray(q.options) || !Array.isArray(q.correct) || q.correct.length < 1) return false;
      const n = q.options.length;
      if ((q.correct.length === 1 ? n !== 4 : n < 5 || q.correct.length >= n)
        || new Set(q.correct).size !== q.correct.length || q.correct.some(i => !Number.isInteger(i) || i < 0 || i >= n)
        || [q.options, q.rationales, q.en.options, q.en.rationales].some(a =>
          !Array.isArray(a) || a.length !== n || a.some(v => typeof v !== 'string' || !v.trim()))) return false;
      ids.add(q.id);
      return true;
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {duration, deadline, remaining, timeLabel, create, reconcile, finish, storage, score, validState, usablePaper};
    return;
  }

  const panel = document.getElementById('mock');
  const language = document.getElementById('question-lang');
  const routeMatch = /^#mock(?:-(A[23]?|B2?))?$/;
  const newerEditions = {A:['A3','A2'], A2:['A3'], B:['B2']};
  const editionLabels = {A:'模試 A', A2:'模試 A（改訂版）', A3:'模試 A（新版）', B:'模試 B', B2:'模試 B（新版）'};
  const editionLabel = (id, paper) => id === 'A2' && paper ? a2Label(paper) : editionLabels[id];
  const papers = new Map(), attempts = new Map();
  const persist = storage(() => window.localStorage);
  const labels = ['クラウドアーキテクチャ', 'セキュリティ・ガバナンス', 'コスト最適化', '回復力・移行・事業継続', '運用・自動化'];
  let activeHash, timer, confirmation = false, retry = false;
  const make = (parent, tag, text, attrs = {}) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    parent.append(node);
    return node;
  };
  const button = (p, caption, handler, attrs = {}) => {
    const el = make(p, 'button', caption, { type: 'button', ...attrs });
    el.onclick = handler;
    return el;
  };
  const link = (p, caption, href) => make(p, 'a', caption, {href});
  const heading = (p, title, attrs = {}) => make(p, 'h2', title, {tabindex: '-1', ...attrs});
  const languageOf = q => language.value === 'en' ? q.en : q;
  const languageCode = () => language.value === 'en' ? 'en' : 'ja';
  function getPaper(id) {
    if (!papers.has(id)) papers.set(id, fetch('mocks/' + id + '.json')
      .then(async r => r.status === 404 ? null
        : r.ok ? await r.json() : Promise.reject(new Error('fetch')))
      .then(p => p === null || (p.status === 'sample' && !isPublicReview(p, id)) ? {paper: null, error: false}
        : usablePaper(p, id) ? {paper: p, error: false} : {paper: null, error: true})
      .catch(() => ({paper: null, error: true})));
    return papers.get(id);
  }
  async function availableAlternatives(id) {
    const editions = await Promise.all((newerEditions[id] || []).map(async id => {
      const {paper} = await getPaper(id);
      return {id, paper};
    }));
    return editions.filter(e => e.paper);
  }
  function attempt(paper) {
    if (!attempts.has(paper.id)) attempts.set(paper.id, persist.load(paper));
    return attempts.get(paper.id);
  }
  function commit(record, s) {
    record.state = s;
    record.error = persist.save(s) ? null : 'blocked';
  }
  function reconcileRecord(rec) {
    if (!rec.state) return;
    const after = reconcile(rec.state, Date.now());
    if (after !== rec.state) { commit(rec, after); confirmation = false; }
  }
  function saveStatus(p, rec) {
    const status = make(p, 'p', '', {role:'status', class:'mock-storage'});
    function update() {
      status.textContent = rec.error === 'blocked' ? '端末に保存できません。この画面を閉じると回答を再開できない場合があります。'
        : rec.error === 'invalid' ? '保存済みの模試を読み込めませんでした。' : '';
    }
    update();
    return update;
  }
  function answerNav(p, paper, s, onPick) {
    const nav = make(p, 'nav', undefined, {'aria-label':'設問ナビ'});
    const row = make(nav, 'div', undefined, {class:'mock-questions'});
    const items = paper.questions.map((q, i) => button(row, String(i + 1), () => onPick(i)));
    function update() {
      items.forEach((b, i) => {
        const id = paper.questions[i].id;
        const answered = !!s.answers[id]?.length, marked = s.marked.includes(id);
        b.textContent = String(i + 1) + (answered ? ' ✓' : '') + (marked ? ' ★' : '');
        b.setAttribute('aria-label', '設問 ' + (i + 1) + (answered ? '、回答済み' : '、未回答') + (marked ? '、見直し' : ''));
        if (i === s.position) b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
      });
    }
    update();
    return update;
  }
  async function render(h, focus = false) {
    clearInterval(timer);
    panel.replaceChildren();
    const match = routeMatch.exec(h);
    if (!match) return;
    const id = match[1];
    if (!id) {
      heading(panel,'総合模試');
      const ul = make(panel,'ul');
      for (const family of ['A','B']) {
        const initial = link(make(ul,'li'),editionLabel(family),'#mock-'+family);
        // Load families independently so an unavailable newer form cannot hide older editions.
        void availableAlternatives(family).then(alternates => {
          if (!alternates.length || h !== activeHash || !ul.isConnected) return;
          if (family === 'A') initial.textContent = '模試 A（初版）';
          const row = initial.parentElement;
          for (const {id, paper} of alternates) {
            const item = document.createElement('li');
            link(item,editionLabel(id,paper),'#mock-'+id);
            row.before(item);
          }
        });
      }
      return;
    }
    const top = heading(panel,editionLabel(id));
    const back = link(panel,'← 総合模試','#mock');
    if (newerEditions[id]) {
      void availableAlternatives(id).then(alternates => {
        if (!alternates.length || h !== activeHash || !back.isConnected) return;
        if (id === 'A') top.textContent = '模試 A（初版）';
        const choices = document.createElement('ul');
        choices.className = 'mock-editions';
        for (const next of alternates) {
          link(make(choices,'li'),editionLabel(next.id,next.paper),'#mock-'+next.id);
        }
        back.after(choices);
      });
    }
    const pending = make(panel,'p','読み込み中', {role:'status'});
    const {paper, error} = await getPaper(id);
    if (h !== activeHash || !pending.isConnected) return;
    pending.remove();
    if (id === 'A2' && paper) top.textContent = editionLabel(id,paper);
    if (!paper) {
      make(panel,'p', error ? '模試を読み込めませんでした。' : '準備中', {role:'status'});
      if (error) button(panel,'再読み込み',() => { papers.delete(id); render(h); });
      return;
    }
    const rec = attempt(paper);
    reconcileRecord(rec);
    const s = rec.state;
    if (!s || retry) {
      if (retry) {
        make(panel,'p','再受験すると以前の結果が置き換わります。');
        button(panel,'戻る',() => { retry = false; render(h); });
      }
      if (id === 'A2') {
        const lang = languageCode();
        make(panel,'p',lang === 'en'
          ? 'This review edition retains the service assumptions used when it was written. For current study, use the newer Mock A edition.'
          : 'この改訂レビュー版は、作成時のサービス仕様を前提にしています。現在の仕様で学習する場合は、模試 A（新版）を利用してください。',
          {lang,class:'mock-edition-notice'});
      }
      make(panel,'p','75問 / 180分');
      saveStatus(panel,rec);
      button(panel,'開始',() => {
        if (rec.state && !retry) return;
        retry = false; commit(rec,create(paper,Date.now())); render(h,true);
      }, {class:'primary'});
      if (focus) top.focus();
      return;
    }
    if (s.submittedAt !== null) {
      showResults(h,paper,rec,s);
      if (focus) top.focus();
      return;
    }
    const updateStorage = saveStatus(panel,rec);
    let confirmText;
    const updateConfirm = () => {
      if (confirmText) confirmText.textContent = '未回答 ' + unanswered() + '問。提出しますか？';
    };
    const unanswered = () => paper.questions.length - Object.keys(s.answers).length;
    const clock = make(panel,'p',timeLabel(remaining(s,Date.now())),{role:'timer','aria-label':'残り時間',class:'mock-clock'});
    const tick = () => {
      if (s.submittedAt !== null || activeHash !== h) return;
      const seconds = remaining(s,Date.now());
      clock.textContent = timeLabel(seconds);
      if (!seconds) { reconcileRecord(rec); render(h,true); }
    };
    timer = setInterval(tick,250);
    const active = () => {
      if (s !== rec.state || activeHash !== h) return false;
      if (Date.now() >= deadline(s)) { reconcileRecord(rec); render(h,true); return false; }
      return true;
    };
    const go = pos => {
      if (active() && pos >= 0 && pos < paper.questions.length) {
        s.position = pos; commit(rec,s); confirmation = false; render(h,true);
      }
    };
    const navFragment = document.createDocumentFragment();
    const updateNav = answerNav(navFragment,paper,s,go);
    const q = paper.questions[s.position], t = languageOf(q);
    const selected = () => s.answers[q.id] || [];
    const fs = make(panel,'fieldset');
    const stem = make(fs,'legend',(s.position+1) + '. ' + t.stem,{lang:languageCode(),tabindex:'-1',class:'mock-stem'});
    make(fs,'p', languageCode() === 'en' ? 'Select ' + q.correct.length : q.correct.length + 'つ選択',
      {lang:languageCode()});
    const msg = make(fs,'p','',{role:'status'});
    t.options.forEach((x,i) => {
      const label = make(fs,'label',undefined,{class:'choice'});
      const input = make(label,'input',undefined,{
        name:'mock-' + q.id,type:q.correct.length === 1 ? 'radio' : 'checkbox',value:String(i),
      });
      input.checked = selected().includes(i);
      make(label,'span',String.fromCharCode(65+i) + '. ' + x,{lang:languageCode(),class:'mock-option-text'});
      input.onchange = () => {
        if (!active()) return;
        const already = selected();
        if (input.checked && !already.includes(i) && q.correct.length > 1 && already.length >= q.correct.length) {
          input.checked = false;
          msg.textContent = '選択数は ' + q.correct.length + ' 個までです。';
          return;
        }
        msg.textContent = '';
        const next = q.correct.length === 1 ? [i]
          : input.checked ? [...already,i] : already.filter(n => n !== i);
        if (next.length) s.answers[q.id] = next; else delete s.answers[q.id];
        commit(rec,s); updateStorage(); updateNav(); updateConfirm();
      };
    });
    const controls = make(panel,'div',undefined,{class:'mock-actions'});
    const mark = button(controls,'見直し',() => {
      if (!active()) return;
      s.marked = s.marked.includes(q.id) ? s.marked.filter(id => id !== q.id) : [...s.marked,q.id];
      mark.setAttribute('aria-pressed',String(s.marked.includes(q.id)));
      commit(rec,s); updateStorage(); updateNav();
    },{'aria-pressed':String(s.marked.includes(q.id))});
    button(controls,'回答をクリア',() => {
      if (!active()) return;
      delete s.answers[q.id];
      fs.querySelectorAll('input').forEach(i => { i.checked = false; });
      msg.textContent = ''; commit(rec,s); updateStorage(); updateNav(); updateConfirm();
    });
    button(controls,'前の設問',() => go(s.position-1),s.position === 0 ? {disabled:''} : {});
    button(controls,'次の設問',() => go(s.position+1),s.position + 1 === paper.questions.length ? {disabled:''} : {});
    if (confirmation) {
      confirmText = make(panel,'p',undefined,{role:'status'});
      updateConfirm();
      const confirm = button(panel,'提出を確定',() => {
        if (!active()) return;
        commit(rec,finish(s,Date.now())); confirmation = false; render(h,true);
      },{class:'primary'});
      button(panel,'回答に戻る',() => { confirmation = false; render(h,true); });
      if (focus) confirm.focus();
    } else {
      button(panel,'提出',() => { if (active()) { confirmation = true; render(h,true); } },{class:'primary'});
      if (focus) stem.focus();
    }
    panel.append(navFragment);
    tick();
  }
  function showResults(h,paper,rec,s) {
    const g = score(paper,s.answers);
    make(panel,'p',s.reason === 'expired' ? '時間切れで提出しました。' : '提出済み');
    saveStatus(panel,rec);
    const pc = (a,b) => b ? Math.round(100*a/b) + '%' : '—';
    make(panel,'h3','総合結果');
    make(panel,'p','正答 ' + g.correct + ' / ' + g.total + '（' + pc(g.correct,g.total) + '）');
    make(panel,'p','この模試の正答率です。AWS公式試験の換算スコアではありません。');
    const table = make(make(panel,'div',undefined,{class:'tablewrap'}),'table');
    make(table,'caption','分野別成績');
    const headers = make(make(table,'thead'),'tr');
    ['分野','正答数','正答率'].forEach(t => make(headers,'th',t,{scope:'col'}));
    const tbody = make(table,'tbody');
    g.domains.forEach((x,i) => {
      const row = make(tbody,'tr');
      make(row,'th',(i+1)+'. '+labels[i],{scope:'row'});
      make(row,'td',x.correct+' / '+x.total);
      make(row,'td',pc(x.correct,x.total));
    });
    button(panel,'再受験',() => { retry = true; render(h,true); });
    make(panel,'h3','全肢解説');
    paper.questions.forEach((q,i) => {
      const t = languageOf(q), lang = languageCode();
      const details = make(panel,'details',undefined,{class:'mock-result'});
      make(details,'summary','設問 ' + (i+1) + ' · ' + (isCorrect(q,s.answers) ? '正解' : '不正解'));
      make(details,'p',t.stem,{lang,class:'mock-stem'});
      if (paper.id === 'A2' && q.id === 'A2-50') {
        const notice = make(details,'aside',undefined,{lang,class:'mock-current-spec'});
        make(notice,'h4',lang === 'en' ? 'Current specification (this edition’s score is unchanged)' : '現行仕様の補足（この版の採点は変更しません）');
        make(notice,'p',lang === 'en'
          ? 'Agentless replication in AWS Transform MGN is no longer available for new deployments. For a new migration, AWS recommends installing the AWS Replication Agent on each source server. If software cannot be installed on the guest operating systems, reassess that constraint or consider another migration approach rather than applying this edition’s historical answer.'
          : 'AWS Transform MGNのエージェントレス複製は、新規導入には利用できません。新規の移行では、AWSは移行元の各サーバーにAWS Replication Agentを入れる方式を推奨しています。ゲストOSへのソフトウェアの導入が禁止されたままなら、その制約の見直し、または別の移行方法を検討します。この版の旧正答を新規導入には適用しません。');
        link(notice,lang === 'en' ? 'AWS documentation: Agentless replication overview' : 'AWS公式：エージェントレス複製の概要',
          'https://docs.aws.amazon.com/mgn/latest/ug/installing-vcenter-overview-mgn.html');
      }
      const letters = values => values.map(n => String.fromCharCode(65+n)).join(', ');
      make(details,'p','回答：' + (letters(s.answers[q.id] || []) || '未回答') + ' ／ 正答：' + letters(q.correct));
      t.options.forEach((v,j) => {
        make(details,'h4',String.fromCharCode(65+j) + '. ' + v,{lang,class:'mock-option-text'});
        make(details,'p',t.rationales[j],{lang});
      });
      const list = make(details,'ul');
      (q.sources || []).filter(src => typeof src?.url === 'string' && src.url.startsWith('https://'))
        .forEach(src => link(make(list,'li'),src.title,src.url));
    });
  }
  window.sapMock = {
    route(h) {
      const yes = routeMatch.test(h);
      panel.hidden = !yes;
      if (h !== activeHash) { activeHash = h; confirmation = false; retry = false; render(h); }
      return yes;
    }
  };
  language.addEventListener('change',() => {
    if (routeMatch.test(activeHash || '')) render(activeHash);
  });
  document.addEventListener('visibilitychange',() => {
    if (document.visibilityState === 'visible') {
      const match = routeMatch.exec(activeHash || '');
      const rec = match && attempts.get(match[1]);
      if (rec?.state && rec.state.submittedAt === null && Date.now() >= deadline(rec.state)) {
        reconcileRecord(rec); render(activeHash,true);
      }
    }
  });
})();
