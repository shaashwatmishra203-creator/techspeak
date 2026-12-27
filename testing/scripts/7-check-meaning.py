import json,sys,subprocess,os
from concurrent.futures import ThreadPoolExecutor
S='WORK_FOLDER'; tag=sys.argv[1]
out=[x for x in json.load(open(tag+'.out.json')) if x['kind']=='rewrite']
head='''You check a tool that rewrites a person's rough prompt (typed or dictated to a coding assistant) into a clear, technical one. For each item you get the DRAFT and the REWRITE, and sometimes ASKS: broad wishes the tool will ask the person about, with options to tick. Text in ASKS is a question, not part of the rewrite.
Be strict about meaning and ignore style. Report only real faults, of these kinds:
ADDED: the rewrite states a requirement, fact, number or decision that the draft does not hold or clearly imply. Naming a described thing by its technical term is not adding. A hedged possible cause ("possibly a brownout") is not adding.
LOST: something the person wanted or a fact that matters is missing (fillers, asides, retracted things and emphasis don't matter; a wish that appears in ASKS is not lost).
CHANGED: the rewrite means something else than the draft, or keeps a version the person took back.
WRONG TERM: a technical term that does not fit what is described.
BAD ASK: an ASK about something the draft already explains, or whose options do not fit the subject.
Output one line per item that has a fault: number<TAB>KIND<TAB>a short reason quoting the words. If an item has no fault, output number<TAB>OK. Every item needs at least one line. No other text.

'''
def text(x):
    a=''.join(f"\nASKS about \"{k['phrase']}\": "+'; '.join(f"{o['label']} = {o['terms']}" for o in k['options']) for k in x['asks'] or [])
    q=('\nOpen questions: '+' | '.join(x['questions'])) if x['questions'] else ''
    return f"=== {x['i']}\nDRAFT: {x['q']}\nREWRITE: {x['rw']}{q}{a}\n"
n=max(1,round(len(out)/20)); B=[out[k::n] for k in range(n)]
def run(b):
    r=subprocess.run([S+'/cc','-p','--model','opus','--setting-sources','project','--strict-mcp-config','--mcp-config','{"mcpServers":{}}','--tools',''],input=head+'\n'.join(map(text,b)),capture_output=True,text=True,cwd=S+'/w'); return r.stdout
with ThreadPoolExecutor(6) as p: raw=list(p.map(run,B))
by={x['i']:x for x in out}; seen=set(); faults=[]
for l in '\n'.join(raw).split('\n'):
    p=l.split('\t')
    if len(p)>=2 and p[0].strip().isdigit():
        i=int(p[0]); seen.add(i)
        if p[1].strip()!='OK': faults.append((i,p[1].strip(),' '.join(p[2:])))
print('judged',len(seen),'of',len(out),'with a fault',len({f[0] for f in faults}))
import collections; print(collections.Counter(f[1] for f in faults)); print(collections.Counter(by[f[0]]['k'] for f in faults if f[0] in by),collections.Counter(x['k'] for x in out))
json.dump(faults,open(tag+'.faults.json','w'),ensure_ascii=False)
