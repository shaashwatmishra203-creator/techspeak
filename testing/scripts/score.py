import json,sys,re
key=lambda t:' '.join(w[:-1] if len(w)>3 and re.search('[^s]s$',w) else w for w in re.sub(r'[^\w+#]+',' ',t.lower()).split())
def load(tag,res):
    out=[]
    for l,r in zip(open(tag+'.tsv'),open(res)):
        v,dom,term,p=l.rstrip('\n').split('\t'); r=json.loads(r); assert r['draft'].strip()==p.strip(),(r['draft'],p)
        P=[key(x) for x in r.get('picked',[])]; k=key(term)
        out.append(dict(v=v,dom=dom,term=term,p=p,pick=k in P,top3=k in P[:3],sent=k in [key(x) for x in r.get('sent',[])],P=r.get('picked'),C=r.get('concepts'),ms=r['ms'],err=r.get('error') or r.get('ok') is False))
    return out
if __name__=='__main__':
    tag,res=sys.argv[1:3]; R=load(tag,res)
    for v in ('A','B','AB'):
        x=[r for r in R if r['v'] in v]; n=len(x); ms=sorted(r['ms'] for r in x)
        print(v,n,'top3',sum(r['top3'] for r in x),'picked',sum(r['pick'] for r in x),'sent',sum(r['sent'] for r in x),'median ms',ms[n//2],'p90',ms[int(n*.9)],'errors',sum(bool(r['err']) for r in x),'avg picks',round(sum(len(r['P'] or []) for r in x)/n,1))
    if '-m' in sys.argv:
        for r in R:
            if not r['pick']: print('MISS',r['v'],r['term'],'| sent' if r['sent'] else '|','|',r['p'][:230],'\n      ->',(r['P'] or [])[:7],r['C'])
