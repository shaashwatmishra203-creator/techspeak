# Makes a test copy of a TechSpeak folder whose /tseval command runs its real matching (and rewriting) over a file of prompts.
import sys,shutil,re,os
src,dst=sys.argv[1:3]
shutil.rmtree(dst,ignore_errors=True)
shutil.copytree(src,dst,ignore=shutil.ignore_patterns('.git','types.tmp','.ruv-swarm','docs','tests','node_modules'))
shutil.rmtree(dst+'/.claude-plugin/types',ignore_errors=True)
p=dst+'/hooks/register.tsx'; s=open(p).read()
s,n=re.subn(r"const glossaryDir = async \(\$: EngineInterface\): Promise<string> => .*", "const glossaryDir = async ($: EngineInterface): Promise<string> => `${$.plugin.root}/glossary`", s); assert n==1
isNew='isRead: found !== undefined' in s
if isNew:
    b='''  return {
    glossaries: select(all, draft, picked, strings(found?.concepts), limit),'''
    assert s.count(b)==1
    s=s.replace(b,'''  const evalOut = select(all, draft, picked, strings(found?.concepts), limit)
  evalSeen.set(draft, { picked, matches, subject: found?.subject, concepts: strings(found?.concepts), sent: evalOut.flatMap(g => g.entries.map(e => e.term)), usage: (reply as any).usage, ok: reply.isAnswered })
  return {
    glossaries: evalOut,''')
    b='  const recent = await talk($)\n'; assert s.count(b)==1
    s=s.replace(b,"  const recent = evalTalk.get(draft) ?? ''\n")
    s=s.replace("export const register: Register = on => {","const evalTalk = new Map<string, string>()\nexport const register: Register = on => {",1)
else:
    a="  return select(all, draft, strings(found?.terms), strings(found?.concepts), SHORTLIST)"
    assert s.count(a)==1
    s=s.replace(a,"  const evalOut = select(all, draft, strings(found?.terms), strings(found?.concepts), SHORTLIST)\n  evalSeen.set(draft, { picked: strings(found?.terms), concepts: strings(found?.concepts), sent: evalOut.flatMap(g => g.entries.map(e => e.term)), usage: (reply as any).usage, ok: reply.isAnswered })\n  return evalOut")
s=s.replace("export const register: Register = on => {","""const evalSeen = new Map<string, any>()
const evalPick = async ($: EngineInterface, draft: string): Promise<any> => {
  const t = Date.now()
  await narrow($, draft, NEWARG await loadGlossaries($), new AbortController().signal)
  return { draft, ms: Date.now() - t, ...evalSeen.get(draft) }
}
const evalFull = async ($: EngineInterface, draft: string): Promise<any> => {
  const t = Date.now()
  const outcome = await rewrite($, draft, 'command', new AbortController().signal)
  return { draft, ms: Date.now() - t, outcome, ...evalSeen.get(draft) }
}
const evalRun = async ($: EngineInterface, args: string): Promise<string> => {
  const [how, from, to] = args.trim().split(' ')
  const rows = (await $.fs.read(from!)).split('\\n').filter(Boolean)
  const out: any[] = []
  const one = (row: string) => { const [talked, only] = row.split(' ||| '); if (only) TALKSET; return onePlain(only ?? row) }
  const onePlain = (draft: string) => (how === 'full' ? evalFull($, draft) : evalPick($, draft)).catch((x: any) => ({ draft, error: String(x) }))
  out[0] = await one(rows[0]!)
  let i = 1
  await Promise.all(Array.from({ length: 10 }, async () => { while (i < rows.length) { const k = i++; out[k] = await one(rows[k]!) } }))
  await $.fs.write(to!, out.map(o => JSON.stringify(o)).join('\\n') + '\\n')
  return `done ${rows.length}`
}

export const register: Register = on => {
  on('command.run', { command: 'tseval' }, async ($, e) => ({ text: await evalRun($, e.args), isTextDisplayOnly: true as const }))
""",1)
a="    const held = await $.store.get('mode')"; assert s.count(a)==1
s=s.replace(a,"    await $.command.register({ name: 'tseval', description: 'test', argumentHint: '' })\n"+a)
s=s.replace('NEWARG',"''," if isNew else '').replace('TALKSET','evalTalk.set(only, talked!)' if isNew else '0')
open(p,'w').write(s)
import json
q=dst+'/.claude-plugin/plugin.json'; d=json.load(open(q)); d['name']='techspeak'; json.dump(d,open(q,'w'))
