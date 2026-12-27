import json,sys,re,collections
sys.path.insert(0,'../v11'); from score import key
T=json.load(open('T.json')); res=[]
for k in range(4): res+= [json.loads(l) for l in open(f't{k}.jsonl')]
assert len(res)==len(T)
by=collections.defaultdict(lambda:[0,0,0,0]); miss=[]; err=0
for x,r in zip(T,res):
    assert r['draft'].strip()==x['q'].strip()
    P=[key(p) for p in r.get('picked',[])]; k=key(x['t']); a=k in P; b=k in P[:3]; c=k in [key(s) for s in r.get('sent',[])]; err+=bool(r.get('error') or r.get('ok') is False)
    x.update(picked=a,top3=b,sent=c,P=r.get('picked'),C=r.get('concepts'))
    for g in ('all','style '+x['s'],'field '+x['d'],'no leak' if not x['leak'] else 'leak'):
        v=by[g]; v[0]+=1; v[1]+=b; v[2]+=a; v[3]+=c
    if not a: miss.append(x)
print('errors',err,'median ms',sorted(r['ms'] for r in res)[540])
for g,v in sorted(by.items()): print(f'{g:22} n {v[0]:4} top3 {v[1]:4} ({v[1]/v[0]:.1%}) picked {v[2]:4} ({v[2]/v[0]:.1%}) sent {v[3]:4} ({v[3]/v[0]:.1%})')
json.dump(miss,open('missT.json','w'))
if '-m' in sys.argv:
    for x in miss: print('MISS',x['s'],x['d'],'|',x['t'],'|','sent' if x['sent'] else 'NOT SENT','|',x['q'][:170],'->',x['P'][:5],x['C'][:3])
