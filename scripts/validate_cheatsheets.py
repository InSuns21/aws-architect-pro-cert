import json, re
from datetime import date
from urllib.parse import urlparse

def validate(root, tasks, day_ids, service_ids, skill_ids):
    folder=root/'docs/cheatsheets'
    read=lambda p: json.loads(p.read_text())
    index=read(folder/'index.json')
    assert [i['id'] for i in index]==[f'T{n:02}' for n in range(1,19)]
    expected={f"CHEAT-{i['id'][1:]}":f"docs/cheatsheets/{i['id']}.json" for i in index}
    assert {t['id']:t['asset'] for t in tasks if t['kind']=='cheat' and t['day'] is None}==expected
    def text(s): assert isinstance(s,str) and s.strip()
    def bi(d, fn):
        assert set(d)=={'ja','en'}
        for v in d.values(): fn(v)
    def ident(s): assert re.fullmatch('[a-z0-9]+(?:-[a-z0-9]+)*',s)
    def linked(d):
        assert d['days'] and set(d['days'])<=day_ids
        assert set(d['services'])<=service_ids
    assert {p.stem for p in folder.glob('T*.json')}<= {i['id'] for i in index}
    for i in index:
        assert i['status'] in ('planned','sample','complete')
        linked(i); bi(i['title'],text)
        p=folder/(i['id']+'.json')
        if not p.exists():
            assert i['status']=='planned'
            assert not (root/'plan_done'/('CHEAT-'+i['id'][1:]+'.md')).is_file()
            continue
        d=read(p); assert i['id']==d['id'] and i['status']==d['status'] and d['status'] in ('sample','complete')
        done=root/'plan_done'/('CHEAT-'+i['id'][1:]+'.md')
        assert (d['status']=='complete')==done.is_file()
        assert d['days']==i['days'] and d['services']==i['services'] and d['title']==i['title']
        linked(d); bi(d['title'],text); assert d['skills'] and set(d['skills'])<=skill_ids
        hs={h['id']:h for h in d['holes']}; ss={s['id']:s for s in d['sources']}
        assert hs and len(hs)==len(d['holes']) and ss and len(ss)==len(d['sources'])
        for k,h in hs.items(): ident(k); bi(h['answer'],text); assert h['source'] in ss
        for k,s in ss.items():
            ident(k); bi(s['title'],text); text(s['locator']); date.fromisoformat(s['checked'])
            url=urlparse(s['url']);assert url.scheme=='https' and url.hostname and (url.hostname=='aws.amazon.com' or url.hostname.endswith('.aws.amazon.com'))
        assert d['sections'] and len({s['id'] for s in d['sections']})==len(d['sections'])
        refs=[[],[]]
        def parts(ts,j):
            assert type(ts) is list and ts
            for token in ts:
                if isinstance(token,str): text(token)
                else:
                    assert set(token)=={'hole'} and token['hole'] in hs
                    refs[j].append(token['hole'])
        for sec in d['sections']:
            ident(sec['id']); bi(sec['title'],text); assert sec['blocks']
            assert len({b['id'] for b in sec['blocks']})==len(sec['blocks'])
            for b in sec['blocks']:
                ident(b['id'])
                if b.get('title'):bi(b['title'],text)
                kind=b['type']
                if kind=='figure':
                    path=b['src'];assert re.fullmatch(r'diagrams/cheatsheets/'+i['id']+r'/[a-z0-9-]+\.svg',path) and (root/'docs'/path).is_file()
                    bi(b['alt'],text);bi(b['caption'],text);continue
                if kind=='table':
                    bi(b['headers'],lambda xs:[text(v) for v in xs])
                    assert len(b['headers']['ja'])==len(b['headers']['en'])>=2
                    assert len(b['rows']['ja'])==len(b['rows']['en'])>0
                    for j,k in enumerate(('ja','en')):
                        for r in b['rows'][k]:
                            assert len(r)==len(b['headers'][k])
                            for cell in r:parts(cell,j)
                elif kind=='list':
                    bi(b['items'],lambda a:None)
                    assert len(b['items']['ja'])==len(b['items']['en'])>0
                    for j,k in enumerate(('ja','en')):
                        for item in b['items'][k]:parts(item,j)
                else:
                    assert kind in ('note','paragraph')
                    bi(b['text'],lambda a:None)
                    for j,k in enumerate(('ja','en')):parts(b['text'][k],j)
        assert refs[0]==refs[1] and len(refs[0])==len(hs) and set(refs[0])==set(hs)
