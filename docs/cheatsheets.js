(() => {
'use strict';
const key='sap03-cheatsheet-weak-v1', cache=new Map(), revealed=new Set();
let state={}, lang='ja', generation=0, index, labels;
try { const raw=JSON.parse(localStorage.getItem(key)); if(raw && typeof raw==='object' && !Array.isArray(raw)) state=Object.fromEntries(Object.entries(raw).filter(([k,v])=>/^T\d{2}\/[a-z0-9-]+$/.test(k)&&v===true)); } catch {}
const get=path=>fetch(path).then(r=>{if(!r.ok)throw Error(path);return r.json()});
const load=()=>index??=get('cheatsheets/index.json').catch(e=>{index=null;throw e});
const normalization=s=>s.normalize('NFKC').toLowerCase();
function searchable(d){
 if(!d)return '';
 const records=[t(d.title),...d.terms,...d.holes.map(h=>t(h.answer))];
 const strings=x=>{if(typeof x==='string')records.push(x);else if(Array.isArray(x))x.forEach(strings)};
 for(const s of d.sections){records.push(t(s.title));for(const b of s.blocks){if(b.title)records.push(t(b.title));for(const k of ['text','items','rows','headers','caption'])if(b[k])strings(t(b[k]));}}
 return normalization(records.join(' '));
}
const topic=id=>{if(!cache.has(id))cache.set(id,get('cheatsheets/'+id+'.json').catch(e=>{cache.delete(id);throw e}));return cache.get(id)};
const e=(p,tag,text,attrs={})=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);p.append(n);return n};
const t=s=>s[lang], btn=(p,label,click)=>{const n=e(p,'button',label,{type:'button'});n.onclick=click;return n};
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
const getRoot=()=>document.getElementById('cheatsheets');
function related(parent,k,id){load().then(items=>{if(!parent.isConnected)return;const linked=items.filter(x=>x.status!=='planned'&&x[k].includes(id));if(!linked.length)return;const n=e(parent,'p',undefined,{class:'cheat-related'});for(const x of linked)e(n,'a','チートシート：'+x.title.ja,{href:'#cheatsheet-'+x.id});}).catch(()=>{});}
function setup(p){const bar=e(p,'div',undefined,{class:'cheat-toolbar'});e(bar,'label','言語 ',{for:'cheat-lang'});const sel=e(bar,'select',undefined,{id:'cheat-lang'});e(sel,'option','日本語',{value:'ja'});e(sel,'option','English',{value:'en'});sel.value=lang;sel.onchange=()=>{lang=sel.value;display(location.hash,false,'cheat-lang')};return bar}
function renderIndex(p,items){
e(p,'h2','穴埋めチートシート');setup(p);
const q=e(p,'input',undefined,{type:'search','aria-label':'トピック検索',placeholder:'検索'}), result=e(p,'ul');let seq=0;
const update=async()=>{const n=++seq, query=q.value.trim().normalize('NFKC').toLowerCase();
const matches=await Promise.all(items.map(async a=>!query || [t(a.title),...(a.terms||[])].some(v=>v.normalize('NFKC').toLowerCase().includes(query)) || (a.status!=='planned' && searchable(await topic(a.id).catch(()=>null)).includes(query))));
if(n!==seq)return;result.replaceChildren();items.forEach((a,i)=>{if(!matches[i])return;const li=e(result,'li');if(a.status==='planned')e(li,'span',t(a.title)+'（準備中）');else e(li,'a',t(a.title)+(a.status==='sample'?'（試作）':''),{href:'#cheatsheet-'+a.id});});if(!result.children.length)e(result,'li','該当なし');};
q.oninput=update;update();
}
function renderTopic(p,d){
e(p,'a','← チートシート',{href:'#cheatsheets'}); e(p,'h2',t(d.title)+(d.status==='sample'?'（試作）':''));
const bar=setup(p), live=e(bar,'span','',{'aria-live':'polite'}), pairs=[], blocks=[];
const notice=e(p,'p','苦手に登録した項目はありません。',{role:'status',hidden:''});
const context=e(p,'p','同じ行・項目の穴は前提を保つため一緒に表示します。',{hidden:''});
const sync=()=>{let total=0;for(const x of pairs)x.update();
for(const x of blocks){const hit=x.dataset.holes.split(' ').some(h=>state[d.id+'/'+h]);if(hit)total++;x.hidden=weak.checked&&!hit;}
notice.hidden=!weak.checked||total>0;context.hidden=!weak.checked||total===0;};
btn(bar,'全解答を表示',()=>{pairs.forEach(x=>revealed.add(x.id));sync();live.textContent='全解答を表示しました'});
btn(bar,'全解答を隠す',()=>{pairs.forEach(x=>revealed.delete(x.id));sync();live.textContent='全解答を隠しました'});
const lbl=e(bar,'label','苦手のみ '),weak=e(lbl,'input',undefined,{type:'checkbox'});weak.onchange=sync;
for(const [mode,label] of [['answers','解答付きで印刷'],['blank','穴埋めで印刷']])btn(bar,label,()=>{document.body.dataset.cheatPrint=mode;window.addEventListener('afterprint',()=>delete document.body.dataset.cheatPrint,{once:true});window.print()});
const toc=e(p,'nav',undefined,{'aria-label':'チートシート目次'}), article=e(p,'article');
const holes=Object.fromEntries(d.holes.map(h=>[h.id,h]));
function parts(p,texts,ids){
for(const token of texts){if(typeof token==='string'){p.append(document.createTextNode(token));continue;}
const h=holes[token.hole], id=d.id+'/'+h.id;ids.add(h.id);
const wrap=e(p,'span',undefined,{class:'cheat-hole'}), answer=t(h.answer);
const reveal=btn(wrap,'',()=>{if(revealed.has(id))revealed.delete(id);else revealed.add(id);sync()});
reveal.className='cheat-toggle';const ghost=e(reveal,'span',answer,{class:'cheat-ghost','aria-hidden':'true'});const visible=e(reveal,'span','',{class:'cheat-answer','aria-hidden':'true'});e(wrap,'span',answer,{class:'cheat-print-answer','aria-hidden':'true'});e(wrap,'span','＿＿＿',{class:'cheat-print-blank','aria-hidden':'true'});
const mark=btn(wrap,'☆',()=>{if(state[id])delete state[id];else state[id]=true;save();sync();if(weak.checked&&!state[id])weak.focus()});mark.className='cheat-mark';mark.setAttribute('aria-label','苦手 '+h.id);
pairs.push({id,update(){const on=revealed.has(id);visible.textContent=on?answer:'•••';reveal.setAttribute('aria-expanded',String(on));reveal.setAttribute('aria-label',on?answer+'：解答を隠す':'解答を表示 '+h.id);mark.textContent=state[id]?'★':'☆';mark.setAttribute('aria-pressed',String(!!state[id]));}});
}}
function register(n,ids){if(ids.size){n.dataset.holes=[...ids].join(' ');blocks.push(n)}}
for(const s of d.sections){
const suffix='#cheatsheet-'+d.id+'/'+s.id;
e(toc,'a',t(s.title),{href:suffix});
const sec=e(article,'section');e(sec,'h3',t(s.title),{id:'cheat-'+s.id,tabindex:'-1'});
for(const b of s.blocks){const n=e(sec,'div',undefined,{class:'cheat-block','data-block-id':b.id}),ids=new Set(); if(b.title)e(n,'h4',t(b.title));
if(b.type==='table'){const scroll=e(n,'div',undefined,{class:'cheat-table',tabindex:'0',role:'region','aria-label':b.title?t(b.title):'比較表'}), table=e(scroll,'table'), head=e(e(table,'thead'),'tr');for(const x of t(b.headers))e(head,'th',x,{scope:'col'});const body=e(table,'tbody');for(const r of t(b.rows)){const tr=e(body,'tr'),ri=new Set();for(const cell of r)parts(e(tr,'td'),cell,ri);register(tr,ri);}}
else if(b.type==='list'){const list=e(n,'ul');for(const a of t(b.items)){const point=e(list,'li'),ri=new Set();parts(point,a,ri);register(point,ri);}}
else if(b.type==='figure'){const f=e(n,'figure');e(f,'img',undefined,{src:b.src,alt:t(b.alt)});e(f,'figcaption',t(b.caption));}
else parts(e(n,'p'),t(b.text),ids);
register(n,ids);}}
const links=e(article,'p');const daily=d.days.map(id=>[id,e(links,'a','Day '+id,{href:'#day-'+id})]);const services=d.services.map(id=>[id,e(links,'a',id,{href:'#service-'+id})]);
(labels??=Promise.all([get('manifest.json'),get('services.json')])).then(([dl,sl])=>{for(const [id,a] of daily){const name=dl.find(x=>x.id===id)?.title;if(name)a.textContent='Day '+id+' '+name}for(const [id,a] of services){const name=sl.find(x=>x.id===id)?.name;if(name)a.textContent=name}}).catch(()=>{});
const sources=e(article,'details');e(sources,'summary','出典');for(const s of d.sources)e(e(sources,'p'),'a',t(s.title)+' ('+s.checked+')',{href:s.url});
sync();
}
async function display(hash,jump=true,focus){
const p=getRoot(), n=++generation, m=/^#cheatsheet-(T\d\d)(?:\/([a-z0-9-]+))?$/.exec(hash);
try {const registry=await load();const candidate=m&&registry.find(x=>x.id===m[1]&&x.status!=='planned');const d=candidate?await topic(candidate.id).catch(()=>null):null;const entry=d&&candidate;const items=registry;if(n!==generation)return;if(candidate&&!d)throw Error('topic unavailable');
if(p.dataset.view!==String(entry?.id)+'/'+lang){p.replaceChildren();if(d)renderTopic(p,d);else renderIndex(p,items);p.dataset.view=String(entry?.id)+'/'+lang;}
if(m?.[2]&&jump){const h=document.getElementById('cheat-'+m[2]);if(h){h.focus({preventScroll:true});h.scrollIntoView()}}else if(jump)window.scrollTo(0,0);if(focus)document.getElementById(focus)?.focus();
}catch{if(n===generation){p.replaceChildren();e(p,'p','チートシートを読み込めませんでした。',{role:'alert'})}}}
function route(h){const active=h==='#cheatsheets'||/^#cheatsheet-T\d\d(?:\/[a-z0-9-]+)?$/.test(h);getRoot().hidden=!active;document.body.classList.toggle('cheat-page',active);if(active)display(h);else generation++;return active}
window.sapCheat={route,related};
})();
