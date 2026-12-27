import re,glob,os,random,json
random.seed(2026)
G='TECHSPEAK_FOLDER/glossary/'
E=[]
for f in sorted(glob.glob(G+'*.md')):
    d=os.path.basename(f)[:-3]
    for m in re.findall(r'^## (.+)\n((?:(?!## ).*\n?)*)',open(f).read(),re.M):
        de=re.search(r'^- Definition: (.*)$',m[1],re.M); E.append((d,m[0].strip(),de[1] if de else '', 'Could mean:' in m[1]))
terms=[e for e in E if not e[3]]; goals=[e for e in E if e[3]]
print(len(terms),'terms',len(goals),'goals')
styles={'1':'casual paraphrase, 8 to 20 words, spelled correctly',
'2':'badly typed on a phone, 8 to 25 words: a typo, swapped letter, missing letter or missing space in at least every third word, no punctuation',
'3':'dictated by someone who stutters and hesitates, 15 to 40 words: repeated words and half words ("the the", "I I want", "ro- robot"), um, uh, like, you know, restarts, one word the speech recogniser misheard',
'4':'extremely haphazard ramble, 30 to 60 words: run-on, an unrelated aside, a false start, the point buried in the middle, typos, no punctuation',
'5':'terse and careless, 3 to 7 words, lower case, maybe one typo'}
rows=[]
for i,(d,t,de,_) in enumerate(terms): rows.append((d,t,de,str(i%5+1)))
rob=[e for e in terms if e[0]=='robotics']
for i,(d,t,de,_) in enumerate(rob): rows.append((d,t,de,str([r for r in rows if r[0]==d and r[1]==t][0][3] and (int([r for r in rows if r[0]==d and r[1]==t][0][3])+2)%5+1)))
random.shuffle(rows)
head='''You write test data for a tool that must recognise which technical concept a non-expert means. For each numbered concept below write ONE rough prompt, as a hobbyist would type or dictate it to a coding assistant while working on a project. The person does not know the technical term. Each line names the style to use:
'''+'\n'.join(f'style {k}: {v}' for k,v in styles.items())+'''
Never use the term, any word of the term longer than 3 letters, or its abbreviation. Do not copy wording from the definition; think how a real person would complain or ask. It must still be possible for an expert in that field to tell which concept is meant, so describe what is special about it, not just the topic.
Output only lines of the form: number<TAB>prompt. No other text.

'''
N=24
for k in range(N):
    open(f'gen/t{k:02}.txt','w').write(head+'\n'.join(f'{i}. [style {s}] {t} ({d}): {de}' for i,(d,t,de,s) in enumerate(rows) if i%N==k))
json.dump(rows,open('t_rows.json','w'))
# vague
open('gen/v0.txt','w').write('''You write test data for a tool that catches prompts too vague to act on. For each numbered goal below write THREE prompts a hobbyist might type or dictate to a coding assistant, each asking for that quality without saying what it means in practice, so an expert would have to ask. Real wording: do not copy the words of the goal's name or definition; use the many different words people really use. First: 2 to 6 words. Second: 5 to 14 words, with typos. Third: 8 to 25 words, dictated, with stutters, repeated words and filler. Name the thing being worked on in the second and third.
Output only lines of the form: number<TAB>1, 2 or 3<TAB>prompt. No other text.

'''+'\n'.join(f'{i}. {t} ({d}): {de}' for i,(d,t,de,_) in enumerate(goals)))
json.dump(goals,open('v_rows.json','w'))
for k,(areas) in enumerate(['robots and drones, electronics, mechanical parts and 3D printing','animation and 3D, websites, games, audio and video','code, AI models, data and charts, and general conversation with an assistant']):
    open(f'gen/c{k}.txt','w').write(f'''You write test data for a tool that improves rough prompts typed to a coding assistant and must LEAVE ALONE prompts that are already clear. Write 60 prompts of 1 to 30 words about: {areas}. Each must be fine as it is: an expert could act on it or answer it at once without asking what is meant, and its wording is already exact.
Mix: small specific instructions with everything needed; questions; bug reports that already use the right technical terms; short replies, approvals, thanks and comments on a result; commands to run or check something; a few longer precise requests. In about fifteen of them put words such as better, nice, clean, smooth, realistic, faster, improve, professional while they are still fine (for example a comment that something looks better now). In about ten, add a typo or two while the request stays fully clear.
Output only the prompts, one a line, no numbers, no other text.''')
# rambles with five ideas each
near={}
def pick(ds,n=5):
    out=[]
    while len(out)<n:
        e=random.choice([x for x in terms if x[0] in ds])
        if e not in out: out.append(e)
    return out
fields=[('robotics',),('robotics','electronics'),('robotics','engineering'),('robotics','ai-ml')]*3+[('animation',),('animation','game-dev'),('web-design',),('web-design','software'),('software',),('software','ai-ml'),('ai-ml',),('data-analytics','ai-ml'),('electronics','engineering'),('engineering',),('audio-video','animation'),('game-dev','software')]
R=[pick(f) for f in fields]; json.dump(R,open('r_rows.json','w'))
h=open('../v11/genr0.txt').read().split('\n0. ')[0].rstrip()
for k in range(4): open(f'gen/r{k}.txt','w').write(h+'\n\n'+'\n'.join(f'{i}. '+' ; '.join(f'{t} ({d}): {de}' for d,t,de,_ in r) for i,r in enumerate(R) if i%4==k))
print(len(rows),'term prompts',len(R),'rambles')
