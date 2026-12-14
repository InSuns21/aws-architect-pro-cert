'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const m=require('../docs/mock.js');
const q=(id,correct,task)=>({
  id:'A-'+id,stem:'問題',options:Array(correct.length===1?4:5).fill('選択肢'),correct,task,
  rationales:Array(correct.length===1?4:5).fill('解説'),
  en:{stem:'Question',options:Array(correct.length===1?4:5).fill('Option'),rationales:Array(correct.length===1?4:5).fill('Rationale')},
});
const paper={id:'A',status:'complete',questions:[q('01',[1],'1.1'),q('02',[0,2],'4.1')]};
const start=1700000000000;
function fakeStorage() {
  const map=new Map();
  return {map,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
}
test('fixed clock and 180-minute absolute deadline survive an inactive tab',()=>{
  const s=m.create(paper,start);
  assert.equal(m.deadline(s),start+10_800_000);
  assert.equal(m.timeLabel(m.remaining(s,start)),'03:00:00');
  assert.equal(m.remaining(s,start+40*60*1000),8400);
  assert.equal(m.remaining(s,start-60_000),10800);
  assert.equal(m.remaining(s,m.deadline(s)-1),1);
  assert.equal(m.remaining(s,m.deadline(s)),0);
  assert.equal(m.reconcile(s,m.deadline(s)-1),s);
  const finished=m.reconcile(s,m.deadline(s)+60_000);
  assert.equal(finished.submittedAt,m.deadline(s));
  assert.equal(finished.reason,'expired');
  assert.equal(m.reconcile(finished,m.deadline(s)+120_000),finished);
});
test('manual submission preserves answers and cannot later become expired',()=>{
  const s=m.create(paper,start);
  s.answers['A-02']=[2,0];
  const done=m.finish(s,start+60_000);
  assert.equal(done.reason,'manual');
  assert.equal(done.submittedAt,start+60_000);
  assert.deepEqual(done.answers,{'A-02':[2,0]});
  assert.equal(m.finish(done,start+20_000_000),done);
});
test('resume persisted selections, navigation, marks and wall-clock start',()=>{
  const fs=fakeStorage(), store=m.storage(()=>fs), s=m.create(paper,start);
  assert.deepEqual(store.load(paper),{state:null,error:null});
  s.answers['A-02']=[2,0];s.position=1;s.marked=['A-01'];
  assert.equal(store.save(s),true);
  assert.deepEqual(m.storage(()=>fs).load(paper),{state:s,error:null});
  assert.equal(m.deadline(store.load(paper).state),start+10_800_000);
  const changed={...paper,questions:[{...paper.questions[0],correct:[2]},paper.questions[1]]};
  assert.deepEqual(store.load(changed),{state:null,error:'invalid'});
});
test('unavailable or malformed storage does not crash the mock',()=>{
  const closed=m.storage(()=>{throw new Error('security');});
  assert.deepEqual(closed.load(paper),{state:null,error:'blocked'});
  assert.equal(closed.save(m.create(paper,start)),false);
  const limited = m.storage(()=>({getItem:()=>null,setItem:()=>{throw new Error('quota');}}));
  assert.equal(limited.load(paper).error,null);
  assert.equal(limited.save(m.create(paper,start)),false);
  const fs=fakeStorage(), store=m.storage(()=>fs);
  fs.map.set('sap03-mock-v1-A','{');
  assert.deepEqual(store.load(paper),{state:null,error:'invalid'});
  assert.equal(m.validState({...m.create(paper,start), answers:{'A-01':[7]}},paper),false);
  assert.equal(m.validState({...m.create(paper,start), marked:['A-99']},paper),false);
});
test('scoring requires the exact selection set and groups by exam domain',()=>{
  assert.equal(m.score(paper,{'A-02':[0]}).correct,0);
  assert.equal(m.score(paper,{'A-02':[0,2,3]}).correct,0);
  assert.deepEqual(m.score(paper,{'A-01':[1],'A-02':[2,0]}),{
    correct:2,total:2,domains:[{correct:1,total:1},{correct:0,total:0},{correct:0,total:0},{correct:1,total:1},{correct:0,total:0}],
  });
});
test('production cannot start a sample, truncated, or malformed paper',()=>{
  assert.equal(m.usablePaper(paper,'A'),false);
  const full={...paper,questions:Array.from({length:75},(_,i)=>q(String(i+1),[1],'1.1'))};
  assert.equal(m.usablePaper(full,'A'),true);
  assert.equal(m.usablePaper({...full,status:'sample'},'A'),false);
  assert.equal(m.usablePaper({...full,questions:[full.questions[0],...full.questions.slice(0,74)]},'A'),false);
  assert.equal(m.usablePaper(full,'B'),false);
});

test('only a full, explicit A2 review sample can be attempted',()=>{
  const a2={id:'A2',status:'sample',publicReview:true,questions:Array.from({length:75},(_,i)=>({...q(String(i+1),[1],'1.1'),id:'A2-'+(i+1)}))};
  assert.equal(m.usablePaper(a2,'A2'),true);
  assert.equal(m.usablePaper({...a2,publicReview:false},'A2'),false);
  assert.equal(m.usablePaper({...a2,questions:a2.questions.slice(0,74)},'A2'),false);
  const other={...a2,id:'B',questions:a2.questions.map(q=>({...q,id:q.id.replace('A2-','B-')}))};
  assert.equal(m.usablePaper(other,'B'),false);
});


const priorPremiseText = require('./fixtures/mock-precise-premises-before.json');
function beforePremiseRevision(paper) {
  const prior = structuredClone(paper);
  for (const q of prior.questions) {
    const v = priorPremiseText[q.id];
    if (!v) continue;
    assert.deepEqual(q.correct,v.correct);
    q.stem = v.stem;
    q.options = v.options;
    q.en.stem = v.enStem;
    q.en.options = v.enOptions;
  }
  return prior;
}

test('the exact A3 log class rename preserves both in-progress and submitted attempts',()=>{
  const current = require('../docs/mocks/A3.json');
  const previous = beforePremiseRevision(current);
  const q = previous.questions.find(q => q.id === 'A3-39');
  q.stem = q.stem.replace("なお、Essentialsは旧 Infrequent Access の現在の名称である。", '');
  q.en.stem = q.en.stem.replace(" Essentials is the current name for the former Infrequent Access class.", '');
  q.options = q.options.map(s => s.replaceAll('Essentials', 'Infrequent Access'));
  q.en.options = q.en.options.map(s => s.replaceAll('Essentials', 'Infrequent Access'));
  assert.equal(m.create(previous,start).signature, 'd244b62d');
  assert.equal(m.create(current,start).signature, '78a2dd8d');
  assert.deepEqual(q.correct,[2]);
  const saved = m.create(previous,start);
  saved.position = current.questions.findIndex(q => q.id === 'A3-39');
  assert.equal(previous.questions[saved.position].id,'A3-39'); saved.answers['A3-39'] = [2]; saved.marked = ['A3-39'];
  const done = m.finish(saved,start+60_000);
  for (const state of [saved,done]) {
    const fs = fakeStorage(), store = m.storage(() => fs);
    assert.equal(store.save(state),true);
    assert.deepEqual(store.load(current),{state,error:null});
    assert.equal(m.score(current,state.answers).correct,1);
  }
  const timedOut = m.reconcile(saved,start+m.duration+1000);
  assert.equal(timedOut.submittedAt,start+m.duration);
  assert.equal(timedOut.reason,'expired');
  assert.equal(m.validState(timedOut,current),true);
  assert.equal(m.score(current,timedOut.answers).correct,1);
  const changed = structuredClone(current);
  changed.questions[saved.position].options.reverse();
  assert.equal(m.validState(saved,changed),false);
  assert.equal(m.validState({...saved,paper:'A2'},{...current,id:'A2'}),false);
  assert.equal(m.validState({...saved,signature:'ffffffff'},current),false);
  assert.equal(m.validState({...saved,answers:{'A3-39':[7]}},current),false);
  assert.equal(m.validState({...saved,marked:['A3-00']},current),false);
});

test('wording revisions resume only exact A3 and B2 predecessors without migrating saved records',()=>{
  const versions = [
    {id:'A3', old:'64f04b3b', next:'78a2dd8d', focus:'A3-53', other:'7237a7af'},
    {id:'B2', old:'7237a7af', next:'aa49577b', focus:'B2-66', other:'64f04b3b'},
  ];
  for (const {id,old,next,focus,other} of versions) {
    const current = require('../docs/mocks/' + id + '.json');
    const prior = beforePremiseRevision(current);
    assert.equal(m.create(prior,start).signature,old);
    assert.equal(m.create(current,start).signature,next);
    const fingerprintIndependentKey = p => p.questions.map(q => [q.id,q.task,q.options.length,q.en.options.length,q.correct]);
    assert.deepEqual(fingerprintIndependentKey(current),fingerprintIndependentKey(prior));
    const saved = m.create(prior,start);
    saved.position = current.questions.findIndex(q => q.id === focus);
    saved.answers[focus] = current.questions[saved.position].correct;
    saved.marked = [focus];
    const submitted = m.finish(saved,start+60_000);
    const expired = m.reconcile(saved,start+m.duration+1);
    assert.equal(expired.submittedAt,start+m.duration);
    assert.equal(expired.reason,'expired');
    for (const state of [saved,submitted,expired]) {
      const fs = fakeStorage(), store = m.storage(() => fs);
      assert.equal(store.save(state),true);
      const raw = fs.getItem('sap03-mock-v1-'+id);
      assert.deepEqual(store.load(current),{state,error:null});
      assert.equal(fs.getItem('sap03-mock-v1-'+id),raw);
      assert.deepEqual(m.score(current,state.answers),m.score(prior,state.answers));
      assert.equal(m.validState({...state,signature:other},current),false);
      assert.equal(m.validState({...state,signature:'ffffffff'},current),false);
      const changed = structuredClone(current);
      changed.questions[0].stem += ' Different content.';
      assert.equal(m.validState(state,changed),false);
    }
  }
});
