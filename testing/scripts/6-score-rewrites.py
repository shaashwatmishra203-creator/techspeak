import json,sys,collections
sys.path.insert(0,'../v11'); from score import key; from fair import named
allp=json.load(open('full.json')); n=6; res=[None]*len(allp)
tag=sys.argv[1] if len(sys.argv)>1 else 'full'
for k in range(n):
    for i,l in enumerate(open(f'{tag}{k}.jsonl')): res[k+i*n]=json.loads(l)
C=collections.Counter(); 
F=json.load(open('F.json')); R=json.load(open('R.json')); V=json.load(open('V.json'))
fi=[i for i,(k,_) in enumerate(allp) if k=='F']; out=[]
for i,((k,q),r) in enumerate(zip(allp,res)):
    o=r.get('outcome') or {}; c=o.get('card') or {}; C[k,o.get('kind') or ('ERR '+str(r.get('error'))[:60]),'asks' if c.get('asks') else '-']+=1
    out.append(dict(i=i,k=k,q=q,kind=o.get('kind'),reason=o.get('reason'),rw=c.get('rewrite'),asks=c.get('asks'),questions=c.get('questions'),changes=c.get('changes'),matches=r.get('matches'),ms=r['ms']))
for a,b in sorted(C.items()): print(a,b)
for g in 'FVCRE':
    m=sorted(x['ms'] for x in out if x['k']==g); print(g,'median ms',m[len(m)//2],'p90',m[len(m)*9//10])
fo=[x for x in out if x['k']=='F']; u=collections.defaultdict(lambda:[0,0])
for x,f in zip(fo,F):
    t=(x['rw'] or '')+' '+' '.join(o['terms'] for a in x['asks'] or [] for o in a['options']); d=named(f['t'],t); x['term']=f['t']; x['named']=d
    for g in ('all','robotics' if f['d']=='robotics' else 'other fields'): u[g][0]+=1; u[g][1]+=d
ro=[x for x in out if x['k']=='R']; 
for x,f in zip(ro,R):
    x['terms']=[t for _,t in f['terms']]; x['lost']=[t for t in x['terms'] if not named(t,x['rw'] or '')]
    g='rambles robotics' if f['terms'][0][0]=='robotics' or any(d=='robotics' for d,_ in f['terms']) else 'rambles other'; u[g][0]+=5; u[g][1]+=5-len(x['lost'])
print({k:tuple(v) for k,v in u.items()}); json.dump(out,open(tag+'.out.json','w'),ensure_ascii=False)
