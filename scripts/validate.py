import json, pathlib, re, collections
root=pathlib.Path(__file__).resolve().parents[1]
docs=root/'docs'
load=lambda p: json.loads(p.read_text())
days=load(docs/'manifest.json')
services=load(docs/'services.json')
tasks=load(root/'plan/tasks.json')
categories=load(docs/'service-categories.json')
assert len({g['id'] for g in categories})==len(categories) and all(re.fullmatch(r'[a-z]+',g['id']) and g['label'] and g['serviceIds'] for g in categories), 'invalid service categories'
category_ids=[sid for g in categories for sid in g['serviceIds']]
assert len(category_ids)==len(set(category_ids)) and set(category_ids)=={s['id'] for s in services}, 'every service must have exactly one browsing category'
assert [d['id'] for d in days]==[f'{i:02}' for i in range(1,len(days)+1)]
assert len({s['id'] for s in services})==len(services)
assert len({t['id'] for t in tasks})==len(tasks)
coverage=load(root/'plan/coverage.json')
official=load(root/'plan/official-scope-snapshot.json')
task_ids=set(official['officialTaskIds'])
skill_ids=set(official['officialSkillIds'])
assert len(task_ids)==len(official['officialTaskIds']) and task_ids, 'duplicate/empty official tasks'
assert len(skill_ids)==len(official['officialSkillIds']) and skill_ids, 'duplicate/empty official skills'
assert {v.rsplit('.',1)[0] for v in skill_ids}==task_ids, 'official task grouping mismatch'
by_id={t['id']:t for t in tasks}
day_ids={d['id'] for d in days}
expected_services={(s['ledgerName'],s['serviceId']) for s in official['officialServices']}
assert len(expected_services)==len(official['officialServices']) and expected_services, 'duplicate/empty official services'
assert len({s['officialName'] for s in official['officialServices']})==len(expected_services), 'duplicate official names'
mapped_services={(s['name'],s['serviceId']) for s in coverage['officialServices']}
assert len({s['name'] for s in coverage['officialServices']})==len(coverage['officialServices']), 'duplicate service names'
assert mapped_services==expected_services, 'official service coverage differs from reviewed snapshot'
assert all(by_id.get('SERVICE-'+s['serviceId'],{}).get('kind')=='service' for s in coverage['officialServices']), 'official service target is not a service plan'
assert len({s['id'] for s in coverage['skills']})==len(coverage['skills']), 'duplicate skill ids'
assert {s['id'] for s in coverage['skills']}==skill_ids, 'official skill coverage differs from reviewed snapshot'
for s in coverage['skills']:
    assert s['day'] in day_ids, (s['id'],'invalid day')
    for k,typ,prefix in (('lesson','lesson','DAY'),('quiz','quiz','QUIZ'),('flash','flash','FLASH')):
        assert s[k]==prefix+'-'+s['day'], (s['id'],k,'invalid mapped plan id')
        mapped=by_id.get(s[k],{})
        assert mapped.get('kind')==typ and mapped.get('day')==s['day'], (s['id'],k,'invalid mapping')
for t in tasks:
    if t['kind']=='quiz':
        assert type(t.get('count')) is int and t['count']>=6, (t['id'],'quiz count must be at least six')
    if t['kind']=='revision':
        old=by_id.get(t['target'],{})
        # Only explicit, reviewed wording-only mock revisions are allowed as plans.
        # Registration does not authorize changes to keys, question count or order.
        mock_wording_only = (t['id'], old.get('id'), old.get('kind')) in {
            ('REV-MOCK-A3-LOGS-ESSENTIALS', 'MOCK-A3', 'mock'),
            ('REV-MOCK-PRECISE-PREMISES', 'MOCK-A3', 'mock'),
        }
        assert (old.get('kind') in {'lesson','quiz','flash','service','cheat'} or mock_wording_only) and t['day']==old['day'] and t['asset'] is None, (t['id'],'invalid revision target')
        assert (root/'plan_done'/f"{old['id']}.md").is_file(), (t['id'],'revision target not finished')
assert {t['id'] for t in tasks if t['kind']=='service'}=={'SERVICE-'+s['id'] for s in services}
for d in days:
    for prefix in ('DAY','QUIZ','FLASH'):
        assert f"{prefix}-{d['id']}" in by_id
    day = d['id']
    quiz_count = by_id[f'QUIZ-{day}']['count']
    flash_count = by_id[f'FLASH-{day}']['count']
    quiz_label = re.match(r'^本番形式([1-9][0-9]*)問(?:$|＋)', d['target'])
    assert quiz_label and int(quiz_label[1]) == quiz_count, (day, 'manifest daily quiz count differs from plan', quiz_count)
    assert type(d['flashcardTarget']) is int and d['flashcardTarget'] == flash_count, (day, 'manifest flashcard count differs from plan', flash_count)
def sources(items):
    assert items
    for s in items:
        assert s['title'] and s['url'].startswith('https://') and re.fullmatch(r'\d{4}-\d{2}-\d{2}',s['checked'])
def strings(items,minimum=1):
    assert len(items)>=minimum and all(isinstance(x,str) and x.strip() for x in items)
def diagrams(items,prefix):
    for fig in items:
        assert fig['src'].startswith(prefix) and (docs/fig['src']).is_file() and fig['alt'] and fig['caption']
qid=set(); fid=set(); counts=collections.Counter()
for t in tasks:
    id=t['id']; kind=t['kind']
    loc=[root/p/f'{id}.md' for p in ('plan','plan_progress','plan_done')]
    assert sum(p.exists() for p in loc)==1,id
    if not t['asset']: continue
    path=root/t['asset']
    if not path.exists():
        assert not loc[2].exists(),id
        continue
    x=load(path);complete=x['status']=='complete'
    assert x['status'] in ('sample','complete') and complete==loc[2].exists(),id
    public_review='publicReview' in x
    if public_review:
        assert id=='MOCK-A2' and kind=='mock' and x['publicReview'] is True and not complete and loc[1].is_file(),id
    if kind=='cheat': continue
    expected=id.removeprefix('SERVICE-') if kind=='service' else id.removeprefix('MOCK-') if kind=='mock' else t['day']
    assert x['id']==expected,id
    if kind=='lesson':
        assert x['summary']; sources(x['sources'])
        if 'caseStudy' in x:
            case = x['caseStudy']
            fields = ('title', 'owner', 'current', 'goal', 'decision')
            assert isinstance(case, dict) and set(case) == {*fields, 'constraints'}, (id, 'invalid lesson case fields')
            assert all(isinstance(case[f], str) and case[f].strip() for f in fields), (id, 'empty lesson case')
            assert isinstance(case['constraints'], list), (id, 'lesson constraints must be an array')
            strings(case['constraints'])
        diagrams(x['diagrams'],f"diagrams/{expected}/")
        if complete:
            assert len(x['sections'])>=6 and sum(bool(s.get('rows')) for s in x['sections'])>=2,id
        for s in x['sections']:
            assert s['title'] and s['body']
            if 'blocks' in s:
                assert isinstance(s['blocks'],list) and s['blocks'], (id,'empty blocks')
                for b in s['blocks']:
                    assert b['type'] in {'table','list','note','paragraph'} and isinstance(b.get('title',''),str), (id,'invalid block')
                    if b['type']=='table':
                        rows=b['rows']; assert isinstance(rows,list) and len(rows)>=2 and len(rows[0])>=2
                        for row in rows:
                            assert len(row)==len(rows[0]); strings(row,len(rows[0]))
                    elif b['type']=='list':
                        strings(b['items'],1); assert isinstance(b.get('ordered',False),bool)
                    else: assert isinstance(b['text'],str) and b['text'].strip()
        for fig in x['diagrams']:
            if 'section' in fig: assert type(fig['section']) is int and 1<=fig['section']<=len(x['sections']), (id,'invalid figure section')
    elif kind in ('quiz','mock'):
        qs=x['questions']
        if complete or public_review: assert len(qs)==t['count'],id
        multi=0; domain=collections.Counter()
        for q in qs:
            assert q['id'].startswith(expected+'-') and q['id'] not in qid
            qid.add(q['id']);counts[kind]+=1
            n=len(q['options']);c=q['correct']
            assert c and len(set(c))==len(c) and all(type(j)==int and 0<=j<n for j in c)
            assert (n==4 if len(c)==1 else n>=5) and len(c)<n
            multi+=len(c)>1
            strings(q['options'],n);strings(q['rationales'],n);assert len(q['rationales'])==n and q['stem']
            en=q['en'];assert en['stem'] and len(en['options'])==n and len(en['rationales'])==n
            strings(en['options'],n);strings(en['rationales'],n)
            assert q['task'] in task_ids, (q['id'],'invalid official task');domain[q['task'][0]]+=1;sources(q['sources'])
        if complete and kind=='quiz':
            assert multi>=2 and len(qs)-multi>=4, (id,'at least four single-answer and two multiple-response questions')
        if (complete or public_review) and kind=='mock': assert domain=={'1':19,'2':19,'3':11,'4':11,'5':15},id
        if public_review: assert multi==25 and all(len(q['correct'])<=2 for q in qs),id
    elif kind=='flash':
        if complete: assert len(x['flashcards'])>=t['count'],id
        for c in x['flashcards']:
            assert c['id'].startswith(expected+'-F') and c['id'] not in fid
            fid.add(c['id']);counts[kind]+=1
            assert all(c[k] for k in ('prompt','answer','distinction','task'))
            assert c['task'] in task_ids, (c['id'],'invalid official task')
            assert set(c.get('serviceIds',[]))<={s['id'] for s in services}
            sources(c['sources'])
    elif kind=='service':
        assert x['overview'];sources(x['sources'])
        # Every completed service uses the structured reading format.
        if complete:
            assert x.get('sections'), (id,'structured service sections required')
        if 'sections' in x:
            keys=[s['key'] for s in x['sections']]
            assert len(keys)==len(set(keys)) and {'understanding','memorization','comparisons','cases','pitfalls'}<=set(keys), (id,'service topic coverage')
            assert any(b['type']=='table' for s in x['sections'] for b in s['blocks']), (id,'service comparison/term table required')
            for s in x['sections']:
                assert s['title'] and s['body'] and isinstance(s['blocks'],list) and s['blocks'], (id,'empty service section')
                for b in s['blocks']:
                    assert b['type'] in {'table','list','note','paragraph'} and isinstance(b.get('title',''),str), (id,'invalid service block')
                    if b['type']=='table':
                        rows=b['rows']; assert len(rows)>=2 and len(rows[0])>=2
                        for row in rows:
                            assert len(row)==len(rows[0]); strings(row,len(rows[0]))
                    elif b['type']=='list':
                        strings(b['items'],1); assert isinstance(b.get('ordered',False),bool)
                    else: assert isinstance(b['text'],str) and b['text'].strip()
            for fig in x.get('diagrams',[]):
                assert type(fig.get('section')) is int and 1<=fig['section']<=len(x['sections']), (id,'service figure needs valid section')
        for k,n in [('understanding',2),('memorization',6),('comparisons',2),('cases',2),('pitfalls',3)]: strings(x[k],n if complete else 1)
        diagrams(x.get('diagrams',[]),f'diagrams/services/{expected}/')
        counts[kind]+=1
print(f'Validated {len(tasks)} task plans; {dict(counts)}')

from validate_cheatsheets import validate as validate_cheats
validate_cheats(root,tasks,day_ids,{s['id'] for s in services},skill_ids)
