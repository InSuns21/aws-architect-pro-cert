import json, pathlib, re
root=pathlib.Path(__file__).resolve().parents[1]
docs=root/'docs'
days=json.loads((docs/'manifest.json').read_text())
assert [d['id'] for d in days]==[f'{i:02}' for i in range(1,31)]
services=json.loads((docs/'services.json').read_text())
assert len({s['id'] for s in services})==len(services)
assert all(s['day'] in {d['id'] for d in days} for s in services)
all_ids=set()
flash_ids=set()
for d in days:
    i=d['id']
    locations=[root/p/f'DAY-{i}.md' for p in ('plan','plan_progress','plan_done')]
    assert sum(p.exists() for p in locations)==1, i
    f=docs/'content'/f'{i}.json'
    if not f.exists():
        assert not locations[2].exists(), i
        continue
    x=json.loads(f.read_text())
    assert x['id']==i and x['status'] in ('sample','complete')
    assert (x['status']=='complete')==locations[2].exists(), i
    for k in ('summary','sections','diagrams','questions','sources'): assert k in x
    if x['status']=='complete':
        target=int(re.search(r'\d+',d['target']).group())
        assert len(x['questions'])>=target and x['sections'] and x['sources'], i
    if x['status']=='complete':
        required={s['id'] for s in services if s['day']==i}
        notes=x.get('services',[])
        assert required <= {s['id'] for s in notes}, i
        for s in notes: assert s['detail'] and s['sources']
    cards=x.get('flashcards',[])
    if x['status']=='complete' and (2<=int(i)<=14 or 16<=int(i)<=26): assert len(cards)>=20, i
    for c in cards:
        assert c['id'].startswith(i+'-F') and c['id'] not in flash_ids
        flash_ids.add(c['id'])
        assert all(c[k] for k in ('prompt','answer','distinction','task','sources'))
        for s in c['sources']: assert s['url'].startswith('https://') and re.fullmatch(r'\d{4}-\d{2}-\d{2}',s['checked'])
    for fig in x['diagrams']:
        assert fig['src'].startswith(f'diagrams/{i}/') and (docs/fig['src']).is_file()
        assert fig['alt'] and fig['caption']
    for q in x['questions']:
        assert q['id'].startswith(i+'-') and q['id'] not in all_ids
        all_ids.add(q['id'])
        n=len(q['options']); c=q['correct']
        assert c and len(set(c))==len(c) and all(type(j)==int and 0<=j<n for j in c)
        assert n>= (4 if len(c)==1 else 5) and len(q['rationales'])==n
        assert q['stem'] and q['task'] and q['sources'] and all(q['rationales'])
        for s in q['sources']: assert s['url'].startswith('https://') and re.fullmatch(r'\d{4}-\d{2}-\d{2}',s['checked'])
print(f'Validated {len(days)} day plans and {len(all_ids)} questions and {len(flash_ids)} flashcards')
