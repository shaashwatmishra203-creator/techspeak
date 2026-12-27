import json,re,glob
rows=json.load(open('t_rows.json')); T=[]; leak=0
for f in sorted(glob.glob('gen/t*.out')):
    for l in open(f):
        p=l.rstrip('\n').split('\t')
        if len(p)>=2 and p[0].strip(' .').isdigit():
            i=int(p[0].strip(' .')); d,t,de,s=rows[i]; q=' '.join(p[1:]).strip()
            w=[x for x in re.findall(r'[a-z0-9]+',t.lower()) if len(x)>3]; lk=any(re.search(r'\b'+x+r'\b',q.lower()) for x in w); leak+=lk
            T.append(dict(id=i,d=d,t=t,s=s,q=q,leak=lk))
print('T',len(T),'leaks',leak); json.dump(T,open('T.json','w'))
goals=json.load(open('v_rows.json')); V=[]
for l in open('gen/v0.out'):
    p=l.rstrip('\n').split('\t')
    if len(p)==3: V.append(dict(d=goals[int(p[0].strip(' .'))][0],t=goals[int(p[0].strip(' .'))][1],s=p[1],q=p[2].strip()))
print('V',len(V)); json.dump(V,open('V.json','w'))
C=[dict(area=k,q=l.strip()) for k in range(3) for l in open(f'gen/c{k}.out') if l.strip()]; print('C',len(C)); json.dump(C,open('C.json','w'))
R0=json.load(open('r_rows.json')); R=[]; cur=None
for f in sorted(glob.glob('gen/r*.out')):
    for l in open(f):
        m=re.match(r'(\d+)\.?\t(.*)',l)
        if m: cur=dict(terms=[[x[0],x[1]] for x in R0[int(m[1])]],q=m[2].strip()); R.append(cur)
        elif cur and l.strip(): cur['q']+=' '+l.strip()
print('R',len(R)); json.dump(R,open('R.json','w'))
