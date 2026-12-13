'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const docs=path.resolve(__dirname,'../docs');
const ctx=vm.createContext({fetch:()=>new Promise(()=>{})});
vm.runInContext(fs.readFileSync(path.join(docs,'app.js'),'utf8'),ctx);
const order=vm.runInContext('orderStudyDays',ctx);
const ids=rows=>Array.from(rows,x=>x.id);
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i).padStart(2,'0'));
const expected=['01',...range(31,34),...range(2,26),...range(35,41),...range(27,30),'42'];
const actual=JSON.parse(fs.readFileSync(path.join(docs,'manifest.json'),'utf8'));
test('planned sequence preserves each manifest record exactly once and never mutates the input',()=>{
  const frozen=Object.freeze(actual.map(Object.freeze));
  const out=order(frozen);
  const current=new Set(ids(frozen));
  const wanted=[...expected.filter(id=>current.has(id)),...ids(frozen).filter(id=>!expected.includes(id))];
  assert.notEqual(out,frozen);
  assert.deepEqual(ids(out),wanted);
  assert.equal(new Set(ids(out)).size,frozen.length);
  assert(Array.from(out).every(row=>frozen.includes(row)));
  assert.deepEqual(ids(frozen),range(1,frozen.length));
});
test('future unique IDs remain visible in manifest order after the recommended sequence',()=>{
  const rows=['100','44','01','31','43','02','42'].map(id=>({id}));
  assert.deepEqual(ids(order(rows)),['01','31','02','42','100','44','43']);
});
test('partial and empty manifests do not generate broken placeholder rows',()=>{
  assert.deepEqual(ids(order([{id:'30'},{id:'09'},{id:'31'}])),['31','09','30']);
  assert.deepEqual(ids(order([])),[]);
});
