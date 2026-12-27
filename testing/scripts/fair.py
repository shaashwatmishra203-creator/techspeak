# Counts a concept as named when each word of its term appears in any form (lazy load / lazy loading), the same for every version.
import json,sys,re
def st(w): return w[:max(4,(len(w)+1)//2)]
words=lambda s:re.findall(r'[a-z0-9]+',s.lower())
def named(term,text):
    T=[w for w in words(text)]
    return all(any(w.startswith(st(t)) for w in T) for t in words(re.sub(r'\(.*?\)','',term)) if len(t)>2)
def rants(tag,res,show=False):
    n=u=e=0; out=[]
    for ks,l in zip(open(tag+'.key'),open(res)):
        r=json.loads(l); c=(r.get('outcome') or {}).get('card') or {}
        for dt in ks.rstrip('\n').split('\t'):
            t=dt.split('|')[1]; n+=1; d=named(t,c.get('rewrite','')); u+=d; out.append(d)
            if show and not d: print('   lost:',t,'|',r['draft'][:50])
    return n,u,out
def frags(tag,res,show=False):
    n=u=0; out=[]
    for l0,l in zip(open(tag+'.tsv'),open(res)):
        term,txt=l0.rstrip('\n').split('\t')[2:4]; r=json.loads(l); c=(r.get('outcome') or {}).get('card') or {}
        t=c.get('rewrite','')+' '+' '.join(o['terms'] for a in c.get('asks',[]) for o in a['options'])
        d=named(term,t); n+=1; u+=d; out.append(d)
        if show and not d: print('   lost:',term,'|',txt,'|',c.get('rewrite','(none)')[:110].replace('\n',' '))
    return n,u,out
if __name__=='__main__':
    for v in sys.argv[1].split(','):
        for t in sys.argv[2].split(','):
            n,u,_=(rants if t[0]=='r' else frags)(t,f'{v}_{t}.jsonl','-m' in sys.argv); print(v,t,f'named {u} of {n}')
