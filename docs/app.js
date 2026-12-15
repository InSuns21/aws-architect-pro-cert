'use strict';
const $=s=>document.querySelector(s);
const el=(tag,txt,attrs={})=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
const add=(p,tag,txt,attrs)=>{const e=el(tag,txt,attrs);p.append(e);return e};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let questionLang=read('sap03-question-lang','ja'), quizzes={}, decks={}, serviceDetails={}, serviceIndex=[], serviceCategories=[];
let done=read('sap03-done',{}), mistakes=read('sap03-mistakes',{}), days=[], lessons={};
const domains=[['クラウドアーキテクチャ',25],['セキュリティ・ガバナンス',25],['コスト最適化',15],['回復力・移行・事業継続',15],['運用・自動化',20]];
function dayComplete(id){return lessons[id]?.status==='complete'&&quizzes[id]?.status==='complete'&&decks[id]?.status==='complete'}
function refresh(){const complete=days.filter(d=>dayComplete(d.id));$('#progress').textContent='学習完了 '+complete.filter(d=>done[d.id]).length+' / '+days.length+'日 · 教材完成 '+complete.length+'日';}
// Keep the curriculum order separate from stable lesson, quiz, and card IDs.
const recommendedStudyPath=[
 '01','31','32','33','34',
 '02','03','04','05','06','07','08','09','10','11','12','13','14',
 '15','16','17','18','19','20','21','22','23','24','25','26',
 '35','36','37','38','39','40','41',
 '27','28','29','30','42',
];
function orderStudyDays(records){
 const byId=new Map(records.map(d=>[d.id,d]));
 const placed=new Set(recommendedStudyPath);
 return [...recommendedStudyPath.filter(id=>byId.has(id)).map(id=>byId.get(id)),...records.filter(d=>!placed.has(d.id))];
}
function list(){const target=$('#days');target.replaceChildren();for(const d of orderStudyDays(days)){const row=add(target,'div',undefined,{class:'day'});add(row,'span','Day '+d.id);const body=add(row,'div');add(body,'a',d.title,{href:'#day-'+d.id});add(body,'small',d.topics);const status=dayComplete(d.id)?(done[d.id]?'学習済み':'教材完成'):(lessons[d.id]||quizzes[d.id]||decks[d.id])?'一部公開':'計画';add(row,'span',status,{class:'state'});}}
// Match service names in text only, with ASCII token boundaries and longest match first.
const extraAliases={S32:['Kinesis'],S42:['IAM','STS'],S48:['WAF','Shield'],S59:['CloudFormation','CDK'],S60:['CodePipeline','CodeBuild','CodeDeploy'],S62:['AWS Transform'],S66:['Resilience Hub','FIS'],S67:['Cost Explorer','Budgets','CUR','Cost and Usage Report'],S70:['OpenSearch'],S71:['QuickSight'],S93:['Network Firewall'],S95:['Verified Permissions'],S103:['IPAM'],S105:['ARC','Application Recovery Controller'],S107:['DAX'],S109:['Access Analyzer'],S110:['Roles Anywhere'],S115:['Bedrock Guardrails','Guardrails','Knowledge Bases','Evaluations'],S116:['CloudFront Functions','Lambda@Edge'],S118:['GWLB'],S11:['ALB','NLB','Elastic Load Balancing'],S101:['MGN'],S07:['VPN'],S113:['CloudWatch Synthetics','CloudWatch RUM','Application Signals'],S114:['Parameter Store'],S119:['EC2 Auto Scaling']};
let aliases=[];
function buildAliases(){const m=new Map();for(const s of serviceIndex){const names=[s.name,s.name.replace(/^(Amazon|AWS) /,''),...(extraAliases[s.id]||[])];for(const n of names){if(!n.includes(' / ')&&!m.has(n.toLowerCase()))m.set(n.toLowerCase(),{name:n,id:s.id})}}aliases=[...m.values()].sort((a,b)=>b.name.length-a.name.length)}
function serviceText(node,value){const text=String(value??'');const currentService=node.closest('[data-service-id]')?.dataset.serviceId;if(!aliases.length){node.textContent=text;return node}const lower=text.toLowerCase();let i=0,plain=0;const word=c=>!!c&&/[a-z0-9_]/i.test(c);while(i<text.length){const a=aliases.find(a=>lower.startsWith(a.name.toLowerCase(),i)&&!word(text[i-1])&&!word(text[i+a.name.length]));if(!a){i++;continue}if(a.id!==currentService){if(i>plain)node.append(document.createTextNode(text.slice(plain,i)));add(node,'a',text.slice(i,i+a.name.length),{href:'#service-'+a.id,class:'service-link'});plain=i+a.name.length}i+=a.name.length}if(plain<text.length)node.append(document.createTextNode(text.slice(plain)));return node}
function prose(p,tag,value,attrs){return serviceText(add(p,tag,undefined,attrs),value)}
function paragraphs(p,body){for(const line of String(body).split(/\n+/).filter(v=>v.trim())){const sentences=line.match(/[^。]+。?|。/g)||[line];let chunk='';for(const s of sentences){chunk+=s;if(chunk.length>=130){prose(p,'p',chunk);chunk=''}}if(chunk)prose(p,'p',chunk)}}
function table(p,rows){const t=add(add(p,'div',undefined,{class:'tablewrap'}),'table');const head=add(t,'thead'),body=add(t,'tbody');rows.forEach((r,i)=>{const tr=add(i?body:head,'tr');r.forEach(c=>prose(tr,i?'td':'th',c,i?{}:{scope:'col'}))})}
function lessonBlocks(parent,blocks=[]){for(const b of blocks){const section=add(parent,'div',undefined,{class:'lesson-block lesson-block-'+b.type});if(b.title)prose(section,'h4',b.title);if(b.type==='table'){table(section,b.rows)}else if(b.type==='list'){const list=add(section,b.ordered?'ol':'ul',undefined,{class:'lesson-points'});for(const item of b.items)prose(list,'li',item)}else if(b.type==='note'||b.type==='paragraph'){paragraphs(section,b.text)}}}
function figure(p,fig){const f=add(p,'figure');add(f,'img',undefined,{src:fig.src,alt:fig.alt,loading:'lazy'});prose(f,'figcaption',fig.caption)}
function sectionJump(id){const target=document.getElementById(id);if(target){target.scrollIntoView({block:'start'});target.focus({preventScroll:true})}}

function sources(p,items=[]){if(!items.length)return;const ul=add(p,'ul');for(const s of items){const li=add(ul,'li');add(li,'a',s.title,{href:s.url});add(li,'small',' — '+s.checked);}}
function question(parent,q,day,idx,review=false){
 const f=add(parent,'fieldset');const legend=add(f,'legend','');const optionLabels=[];const inputs=q.options.map((op,i)=>{const label=add(f,'label',undefined,{class:'choice'});const input=add(label,'input',undefined,{type:q.correct.length===1?'radio':'checkbox',name:day+'-'+q.id,value:i});optionLabels.push(add(label,'span',''));return input});
 const actions=add(f,'div',undefined,{class:'quiz-actions'});
 const btn=add(actions,'button','解答',{type:'button',class:'primary'});
 const id=(review?'review':'quiz')+'-solution-'+day+'-'+q.id;
 const reveal=add(actions,'button','解答・解説を見る',{type:'button','aria-controls':id,'aria-expanded':'false'});
 const status=add(f,'p','',{class:'quiz-feedback',role:'status'});
 const solution=add(f,'div',undefined,{class:'result quiz-solution',id});
 let judged=null,empty=false,saved=true,expanded=false;
 function renderText(){
  const en=questionLang==='en'&&q.en,t=en?q.en:q;
  legend.lang=en?'en':'ja';legend.textContent=(idx+1)+'. '+t.stem+'（'+(en?'Select '+q.correct.length:q.correct.length+'つ選択')+'）';
  optionLabels.forEach((e,i)=>{e.lang=en?'en':'ja';e.textContent=String.fromCharCode(65+i)+'. '+t.options[i]});
  btn.textContent=en?'Submit':'解答';
  reveal.textContent=expanded?(en?'Hide answer & explanation':'解答・解説を閉じる'):(en?'Show answer & explanation':'解答・解説を見る');
  reveal.setAttribute('aria-expanded',String(expanded));
  status.lang=en?'en':'ja';status.replaceChildren();
  if(empty)status.textContent=en?'Select an answer.':'選択してください。';
  if(judged!==null)add(status,'strong',judged?(en?'Correct':'正解'):(en?'Incorrect':'不正解'));
  if(!saved)add(status,'span',en?' Could not save on this device.':' 端末への保存に失敗しました。');
  solution.hidden=!expanded;solution.lang=en?'en':'ja';solution.replaceChildren();
  if(expanded){
   add(solution,'p',(en?'Correct answer: ':'正答：')+q.correct.map(i=>String.fromCharCode(65+i)).join(', '));
   t.rationales.forEach((r,i)=>add(solution,'p',String.fromCharCode(65+i)+'. '+r,{lang:en?'en':'ja'}));
   sources(solution,q.sources);
  }
 }
 f.updateQuestionLanguage=renderText;renderText();
 reveal.onclick=()=>{expanded=!expanded;renderText()};
 btn.onclick=()=>{
  const selected=inputs.flatMap((v,i)=>v.checked?[i]:[]);
  empty=!selected.length;
  if(empty){renderText();return}
  judged=selected.length===q.correct.length&&selected.every(i=>q.correct.includes(i));
  const key=day+':'+q.id;
  if(judged)delete mistakes[key];else mistakes[key]={day,id:q.id};
  saved=write('sap03-mistakes',mistakes);
  expanded=true;renderText();inputs.forEach(x=>x.disabled=true);btn.disabled=true;
 };
}
let lessonTocController;
function renderLessonCase(article, c){
 if(!c)return;
 const section=add(article,'section',undefined,{class:'lesson-case','aria-labelledby':'lesson-case-heading'});
 prose(section,'h3','案件：'+c.title,{id:'lesson-case-heading'});
 const list=add(section,'dl');
 for(const [label,text] of [['担当',c.owner],['現在の構成',c.current],['目的',c.goal],['制約',c.constraints],['この日の判断',c.decision]]){
  const row=add(list,'div',undefined,{class:'lesson-case-row'});
  add(row,'dt',label);
  if(Array.isArray(text)){
   const ul=add(add(row,'dd'),'ul');
   text.forEach(item=>prose(ul,'li',item));
  }else prose(row,'dd',text);
 }
}
function renderDay(d){
 const p=$('#lesson');p.replaceChildren();const layout=add(p,'div',undefined,{class:'lesson-layout'});const aside=add(layout,'aside',undefined,{class:'lesson-sidebar'});const nav=add(aside,'nav',undefined,{'aria-label':'講義目次',class:'lesson-toc'});add(nav,'a','← 学習計画',{href:'#'});
 const heading=add(nav,'strong','Day '+d.id+' 目次',{class:'lesson-toc-heading'});
 const toggle=add(nav,'button','目次',{type:'button',class:'lesson-toc-toggle','aria-controls':'lesson-toc-items'});
 const toc=add(nav,'ol',undefined,{id:'lesson-toc-items'});const article=add(layout,'article',undefined,{class:'lesson-article'});window.sapCheat.related(article,'days',d.id);
 const mobile=matchMedia('(max-width: 820px)');let expanded=false;
 const syncToc=()=>{heading.toggleAttribute('hidden',mobile.matches);toggle.toggleAttribute('hidden',!mobile.matches);toc.hidden=mobile.matches&&!expanded;toc.style.display=toc.hidden?'none':'';toggle.setAttribute('aria-expanded',String(!toc.hidden))};
 toggle.onclick=()=>{expanded=!expanded;syncToc()};
 lessonTocController=new AbortController();
 mobile.addEventListener('change',syncToc,{signal:lessonTocController.signal});syncToc();
 const anchor=(text,id)=>{const li=add(toc,'li');const a=add(li,'a',text,{href:'#day-'+d.id+'/'+id});a.onclick=e=>{e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));sectionJump('lesson-'+id)}};
 add(article,'h2','Day '+d.id+' — '+d.title);if(d.id==='27'||d.id==='29')add(article,'a','模試 '+(d.id==='27'?'A':'B'),{href:'#mock-'+(d.id==='27'?'A':'B')});
 add(article,'p','試験タスク：'+d.task+' / '+d.target,{class:'muted'});
 const data=lessons[d.id]||{status:'sample',summary:'講義未作成',sections:[],diagrams:[],sources:[]};if(data.status!=='complete')add(article,'p','講義準備中',{role:'status',class:'muted'});
 renderLessonCase(article,data.caseStudy);
 paragraphs(article,data.summary);
 const related=serviceIndex.filter(s=>s.day===d.id||[data.summary,...data.sections.flatMap(s=>[s.title,s.body,...(s.rows||[]).flat(),...(s.blocks||[]).flatMap(b=>[b.title,b.text,...(b.items||[]),...(b.rows||[]).flat()])])].some(v=>aliases.some(a=>a.id===s.id&&String(v).toLowerCase().includes(a.name.toLowerCase()))));
 if(related.length){const links=add(article,'div',undefined,{class:'related-services'});add(links,'strong','関連サービス');const list=add(links,'div');related.forEach(s=>add(list,'a',s.name,{href:'#service-'+s.id}))}
 const placed=new Set();
 const defaultOrder=data.sections.map((_,i)=>i+1),customOrder=data.sectionOrder;
 const reordered=Array.isArray(customOrder)&&customOrder.length===defaultOrder.length&&new Set(customOrder).size===defaultOrder.length&&customOrder.every(i=>defaultOrder.includes(i));
 const order=reordered?customOrder:defaultOrder;
 order.forEach((sourceIndex,displayIndex)=>{const i=sourceIndex-1,s=data.sections[i];const id='section-'+sourceIndex;const title=reordered?s.title.replace(/^\d+\. /,displayIndex+1+'. '):s.title;anchor(title,id);const sec=add(article,'section',undefined,{class:'lesson-section'});prose(sec,'h3',title,{id:'lesson-'+id,tabindex:'-1'});paragraphs(sec,s.body);lessonBlocks(sec,s.blocks);if(s.rows?.length){if(s.blocks?.length)add(sec,'h4','設計の比較');table(sec,s.rows)}for(const fig of data.diagrams){const slot=fig.section;if(slot===i+1){figure(sec,fig);placed.add(fig.src)}}});
 const remaining=data.diagrams.filter(f=>!placed.has(f.src));if(remaining.length){anchor('構成図','diagrams');add(article,'h3','構成図',{id:'lesson-diagrams',tabindex:'-1'});remaining.forEach(f=>figure(article,f))}
 anchor('想定問題','questions');add(article,'h3','想定問題（'+(quizzes[d.id]?.questions||[]).length+'問）',{id:'lesson-questions',tabindex:'-1'});(quizzes[d.id]?.questions||[]).forEach((q,i)=>question(article,q,d.id,i));
 if(decks[d.id]?.flashcards?.length){anchor('一問一答','flash');add(article,'h3','一問一答',{id:'lesson-flash',tabindex:'-1'});add(article,'a','Day '+d.id+' のカードを開く',{href:'#flashcards-'+d.id})}
 anchor('参考資料','sources');add(article,'h3','参考資料',{id:'lesson-sources',tabindex:'-1'});sources(article,data.sources);
 if(dayComplete(d.id)){const b=add(article,'button',done[d.id]?'学習済みを解除':'学習完了',{type:'button'});const status=add(article,'p','',{role:'status'});b.onclick=()=>{done[d.id]=!done[d.id];status.textContent=write('sap03-done',done)?'保存しました。':'保存に失敗しました。';b.textContent=done[d.id]?'学習済みを解除':'学習完了';refresh();list()}}
}
function route(){lessonTocController?.abort();const h=location.hash;const [base,sub]=h.split('/');const d=days.find(v=>base==='#day-'+v.id);const review=h==='#review';const serviceId=/^#service-(S\d+)$/.exec(h)?.[1];const categoryId=/^#services-category-([a-z]+)$/.exec(h)?.[1];const svc=h==='#services'||!!serviceId||!!categoryId;$('#services').hidden=!svc;if(svc)renderServices(serviceId,categoryId);const flashDay=/^#flashcards-(\d+)$/.exec(h)?.[1];const flash=h==='#flashcards'||!!flashDay;$('#flashcards').hidden=!flash;if(flash)renderFlash(flashDay);const cheat=window.sapCheat.route(h);const mock=window.sapMock?.route(h)??false;$('#home').hidden=!!d||review||flash||svc||mock||cheat;$('#lesson').hidden=!d;$('#review').hidden=!review;document.body.classList.toggle('lesson-page',!!d);if(d)renderDay(d);if(review){const p=$('#review');p.replaceChildren();add(p,'h2','誤答復習');const qs=Object.values(mistakes).flatMap(m=>{const q=quizzes[m.day]?.questions.find(x=>x.id===m.id);return q?[{q,day:m.day}]:[]});if(!qs.length)add(p,'p','誤答はありません。');qs.forEach((x,i)=>question(p,x.q,x.day,i,true));}if(d&&sub)requestAnimationFrame(()=>sectionJump('lesson-'+sub));else if(!cheat)window.scrollTo(0,0)}
async function init(){try{const res=await fetch('manifest.json');if(!res.ok)throw Error('manifest');days=await res.json();try{const s=await fetch('services.json');if(s.ok){serviceIndex=await s.json();buildAliases()}}catch{}try{const r=await fetch('service-categories.json');if(r.ok)serviceCategories=await r.json()}catch{}await Promise.all(days.flatMap(d=>[[lessons,'content'],[quizzes,'questions'],[decks,'flashcards']].map(async ([store,dir])=>{try{const r=await fetch(dir+'/'+d.id+'.json');if(r.ok)store[d.id]=await r.json()}catch{}})));const lang=$('#question-lang');lang.value=questionLang;lang.onchange=()=>{questionLang=lang.value;write('sap03-question-lang',questionLang);document.querySelectorAll('fieldset').forEach(f=>f.updateQuestionLanguage?.())};for(const [name,v] of domains){const row=add($('#domains'),'div',undefined,{class:'domain'});add(row,'span',name);const bar=add(row,'div',undefined,{class:'bar','aria-hidden':'true'});add(bar,'span',undefined,{style:'width:'+v/25*100+'%'});add(row,'span',v+'%')}refresh();list();route();addEventListener('hashchange',route)}catch{add($('#days'),'p','学習計画の読み込みに失敗しました。',{role:'alert'})}}init();
let flashProgress=read('sap03-flash-progress',{}),flashCursor=read('sap03-flash-cursor',{});
function localDay(offset=0){const d=new Date();d.setDate(d.getDate()+offset);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function renderFlash(initialDay){
 const p=$('#flashcards');p.replaceChildren();add(p,'h2','一問一答');
 const all=days.flatMap(d=>(decks[d.id]?.flashcards||[]).map(c=>({...c,day:d.id})));
 const due=c=>!flashProgress[c.id]||flashProgress[c.id].due<=localDay();
 const status=add(p,'p','',{class:'muted',role:'status'});
 const controls=add(p,'div',undefined,{class:'flash-controls'});add(controls,'label','学習日',{for:'flash-day'});const select=add(controls,'select',undefined,{id:'flash-day'});add(select,'option','全日',{value:''});for(const d of days.filter(d=>all.some(c=>c.day===d.id)))add(select,'option','Day '+d.id+' '+d.title,{value:d.id});
 add(controls,'label','出題範囲',{for:'flash-mode'});const mode=add(controls,'select',undefined,{id:'flash-mode'});add(mode,'option','全カード',{value:'all'});add(mode,'option','復習期限到来',{value:'due'});
 const requestedDay=initialDay??flashCursor.day??'';select.value=[...select.options].some(x=>x.value===requestedDay)?requestedDay:'';mode.value=flashCursor.mode==='due'?'due':'all';
 const cursorWarning=add(p,'p','カード位置を端末に保存できません。',{class:'flash-cursor-warning',role:'alert',hidden:''});
 const layout=add(p,'div',undefined,{class:'flash-layout'});const sidebar=add(layout,'aside',undefined,{class:'flash-list'});const panel=add(layout,'div',undefined,{class:'flash-panel'});let pool=[],index=0,revealed=false;
 const matches=c=>(!select.value||c.day===select.value)&&(mode.value==='all'||due(c));
 const saveCursor=()=>{flashCursor={day:select.value,mode:mode.value,id:pool[index]?.id};cursorWarning.hidden=write('sap03-flash-cursor',flashCursor)};
 const ratingName=c=>({again:'忘れた',hard:'曖昧',good:'覚えた'}[flashProgress[c.id]?.rating]||(flashProgress[c.id]?'復習済み':'未評価'));
 function draw(){status.textContent='復習対象 '+all.filter(due).length+' / '+all.length+'枚';const priorScroll=sidebar.scrollTop;sidebar.replaceChildren();panel.replaceChildren();if(!pool.length){add(panel,'p','対象カードなし');return}const c=pool[index];const top=add(panel,'div',undefined,{class:'flash-navigation'});const prev=add(top,'button','← 前',{type:'button'});prev.disabled=index===0;prev.onclick=()=>go(index-1);const position=add(top,'span',(index+1)+' / '+pool.length,{class:'flash-position','aria-live':'polite'});const next=add(top,'button','次 →',{type:'button'});next.disabled=index===pool.length-1;next.onclick=()=>go(index+1);
 add(panel,'p','Day '+c.day+' · '+c.id+' · '+ratingName(c),{class:'muted'});prose(panel,'h3',c.prompt,{class:'flash-prompt',tabindex:'-1'});const answer=add(panel,'div',undefined,{class:'flash-answer'});const toggle=add(answer,'button',revealed?'答えを隠す':'答えを見る',{type:'button',class:'primary','aria-expanded':String(revealed)});toggle.onclick=()=>{revealed=!revealed;draw();panel.querySelector('.flash-answer button').focus()};if(revealed){prose(answer,'p',c.answer,{class:'result'});prose(answer,'p',c.distinction);sources(answer,c.sources);const rate=add(answer,'div',undefined,{class:'flash-rating'});for(const [name,kind] of [['忘れた','again'],['曖昧','hard'],['覚えた','good']]){const b=add(rate,'button',name,{type:'button'});b.onclick=()=>{const old=flashProgress[c.id]?.level||0;const level=kind==='good'?Math.min(old+1,4):0;const offset=kind==='again'?0:kind==='hard'?1:[0,1,3,7,14][level];flashProgress[c.id]={level,due:localDay(offset),rating:kind};const saved=write('sap03-flash-progress',flashProgress);if(mode.value==='due'){const next=all.slice(all.indexOf(c)+1).find(matches);pool=all.filter(matches);go(next?pool.indexOf(next):0)}else if(index<pool.length-1)go(index+1);else draw();if(!saved)add(panel,'p','端末への保存に失敗しました。',{role:'alert'})}}}
 add(sidebar,'h3','カード一覧');const ol=add(sidebar,'ol');pool.forEach((item,i)=>{const li=add(ol,'li');const b=add(li,'button',(i+1)+'. '+item.prompt,{type:'button','aria-current':i===index?'true':'false',title:item.prompt});add(b,'small',ratingName(item));b.onclick=()=>go(i)});sidebar.scrollTop=priorScroll;const active=sidebar.querySelector('[aria-current=true]');if(active&&sidebar.scrollHeight>sidebar.clientHeight){const box=sidebar.getBoundingClientRect(),r=active.getBoundingClientRect();if(r.top<box.top||r.bottom>box.bottom)sidebar.scrollTop+=r.top-box.top-32}
 }
 function go(i){index=Math.max(0,Math.min(pool.length-1,i));revealed=false;saveCursor();draw();panel.querySelector('.flash-prompt')?.focus({preventScroll:true})}
 function reset(restore){pool=all.filter(matches);index=restore?Math.max(0,pool.findIndex(c=>c.id===flashCursor.id)):0;revealed=false;saveCursor();draw()}
 select.onchange=()=>reset(false);mode.onchange=()=>reset(false);reset(true);
}
function categoryGroups(){const known=new Set(serviceCategories.flatMap(g=>g.serviceIds));const remaining=serviceIndex.filter(s=>!known.has(s.id));return [...serviceCategories,...(remaining.length?[{id:'uncategorized',label:'未分類',description:'',serviceIds:remaining.map(s=>s.id)}]:[])]}
const serviceEntryCases=[
 ['別のVPCとつなぐ',[['S03','取引先にアプリだけ公開'],['S02','多数のVPCの経路を中継']]],
 ['注文を後から処理する',[['S20','作業を預け、担当が引き取る'],['S21','同じ通知を複数の担当に送る'],['S22','内容に応じて宛先を変える']]],
 ['データを保存する',[['S24','ファイルをオブジェクトとして保管'],['S25','EC2のディスクとして使う'],['S26','複数のサーバーでファイルを共有']]],
 ['複数アカウントを管理する',[['S52','共通の権限制限を設定'],['S55','誰が何をしたかを記録']]]
];
function renderServiceEntryCases(parent,data){
 const section=add(parent,'section',undefined,{class:'service-entry-cases','aria-labelledby':'service-entry-cases-title'});
 add(section,'h3','目的から選ぶ',{id:'service-entry-cases-title'});
 const cases=add(section,'dl');
 for(const [goal,options] of serviceEntryCases){
  const row=add(cases,'div');add(row,'dt',goal);
  const choices=add(row,'dd');const list=add(choices,'ul');
  for(const [id,reason] of options){
   const service=data.find(s=>s.id===id);if(!service)continue;
   const item=add(list,'li');add(item,'a',service.name,{href:'#service-'+id});add(item,'span','：'+reason);
  }
 }
 return section;
}
async function renderServices(serviceId,categoryId){
 const p=$('#services');p.replaceChildren();const data=serviceIndex;const groups=categoryGroups();const categoryFor=id=>groups.find(g=>g.serviceIds.includes(id));const group=groups.find(g=>g.id===categoryId);
 const breadcrumbs=add(p,'nav',undefined,{class:'service-breadcrumb','aria-label':'サービスの現在位置'});
 if(serviceId||categoryId)add(breadcrumbs,'a','サービス一覧',{href:'#services'});else breadcrumbs.hidden=true;
 const current=data.find(s=>s.id===serviceId);
 if(serviceId&&current){const g=categoryFor(serviceId);if(g){add(breadcrumbs,'span','/');add(breadcrumbs,'a',g.label,{href:'#services-category-'+g.id})}}
 add(p,'h2',serviceId?(current?.name||'サービス要点'):categoryId?(group?.label||'カテゴリ'):'サービス別 要点',current?{id:'service-title'}:undefined);
 if(serviceId){
  if(!current){add(p,'p','該当サービスなし');return}
  const s=current;const a=add(p,'section',undefined,{class:'service-entry service-detail','data-service-id':s.id,'aria-labelledby':'service-title'});
  const links=add(a,'div',undefined,{class:'service-detail-links'});add(links,'a','Day '+s.day,{href:'#day-'+s.day});add(links,'a','一問一答',{href:'#flashcards-'+s.day});
  window.sapCheat.related(links,'services',s.id);const details=add(a,'div');try{if(!serviceDetails[s.id]){const r=await fetch('service-details/'+s.id+'.json');if(r.ok)serviceDetails[s.id]=await r.json()}}catch{}
  const notes=serviceDetails[s.id];if(notes){paragraphs(details,notes.overview);if(notes.sections?.length){const toc=add(details,'nav',undefined,{class:'service-detail-toc','aria-label':'サービス解説目次'});const layout=add(details,'div',undefined,{class:'service-detail-content'});const placed=new Set();notes.sections.forEach((sec,i)=>{const id='service-'+s.id+'-section-'+(i+1);const link=add(toc,'button',sec.title,{type:'button'});link.onclick=()=>sectionJump(id);const section=add(layout,'section',undefined,{class:'service-topic'});prose(section,'h3',sec.title,{id,tabindex:'-1'});paragraphs(section,sec.body);lessonBlocks(section,sec.blocks);for(const fig of notes.diagrams||[]){if(fig.section===i+1){figure(section,fig);placed.add(fig.src)}}});for(const fig of notes.diagrams||[])if(!placed.has(fig.src))figure(layout,fig);add(layout,'h3','参考資料');sources(layout,notes.sources)}else{for(const [k,label] of [['understanding','理解'],['memorization','暗記'],['comparisons','比較'],['cases','設計例'],['pitfalls','落とし穴']]){add(details,'h4',label);const ul=add(details,'ul');(notes[k]||[]).forEach(v=>prose(ul,'li',v))}for(const fig of notes.diagrams||[])figure(details,fig);sources(details,notes.sources)}}else{prose(details,'p','理解：'+s.understand);prose(details,'p','暗記：'+s.memorize);add(details,'p','詳細執筆前',{class:'muted'})}return;
 }
 const search=add(p,'input',undefined,{type:'search',placeholder:'全サービスを検索','aria-label':'サービス検索',class:'service-search'});
 const cases=!categoryId?renderServiceEntryCases(p,data):null;
 const categoryTitle=!categoryId?add(p,'h3','カテゴリから探す'):null;
 const count=add(p,'p','',{role:'status',class:'muted'});const layout=add(p,'div',undefined,{class:'service-directory'});
 const nav=add(layout,'nav',undefined,{class:'service-category-nav','aria-label':'サービスカテゴリ'});const allLink=add(nav,'a','全カテゴリ',{href:'#services'});if(!categoryId)allLink.setAttribute('aria-current','page');
 for(const g of groups){const a=add(nav,'a',g.label,{href:'#services-category-'+g.id});if(categoryId===g.id)a.setAttribute('aria-current','page')}
 const list=add(layout,'div',undefined,{class:'service-category-content'});
 function names(items){const ul=add(list,'ul',undefined,{class:'service-name-list'});for(const s of items){const li=add(ul,'li');add(li,'a',s.name,{href:'#service-'+s.id});add(li,'small',s.understand)}}
 function draw(){list.replaceChildren();const q=search.value.normalize('NFKC').toLowerCase().trim();const matches=s=>[s.name,s.understand,s.memorize,...aliases.filter(a=>a.id===s.id).map(a=>a.name)].join(' ').normalize('NFKC').toLowerCase().includes(q);
  if(cases)cases.hidden=!!q;if(categoryTitle)categoryTitle.hidden=!!q;
  if(q){const hits=data.filter(matches);count.textContent=hits.length+'件';if(!hits.length){add(list,'p','該当サービスなし');return}for(const g of groups){const rows=hits.filter(s=>g.serviceIds.includes(s.id));if(!rows.length)continue;add(list,'h3',g.label);names(rows)}return}
  if(categoryId){const rows=group?data.filter(s=>group.serviceIds.includes(s.id)):[];count.textContent=rows.length+'項目';if(!rows.length){add(list,'p','該当サービスなし');return}names(rows);return}
  count.textContent=groups.length+'カテゴリ / '+data.length+'項目';const ul=add(list,'ul',undefined,{class:'service-category-grid'});for(const g of groups){const items=data.filter(s=>g.serviceIds.includes(s.id));const li=add(ul,'li');const a=add(li,'a',undefined,{href:'#services-category-'+g.id});const heading=add(a,'span',undefined,{class:'service-category-heading'});add(heading,'strong',g.label);add(heading,'span',items.length+'項目',{class:'muted service-category-count'});add(a,'span',g.description,{class:'service-category-description'});}
 }
 search.oninput=draw;draw();
}
