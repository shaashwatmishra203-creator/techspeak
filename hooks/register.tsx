import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { TechspeakCard, TechspeakMode } from '../types'
import { domainName, mergeInto, parseGlossary, parseImport, renderIndex } from './glossary'
import type { Glossary } from './glossary'
import { PICK_RULES, PICK_SCHEMA, renderNames, select } from './match'
import {
  MAX_DRAFT, RULES, SCHEMA, assemble, honestChanges, isWorthALook, keepsMostOf, parseAnswer, parseJson,
  problemsOf, sameDraft, strings, withQuestions,
} from './rewrite'

const cardAtom = atom({ plugin: 'techspeak', key: 'card' } as const, null, { shape: 'card-1' })

const PAUSE_MS = 1500
const LIVE_MIN_WORDS = 6
const TIMEOUT_MS = 30_000
// How often the box is read for text no edit event announced.
const WATCH_MS = 1000
// About 10k tokens. Past this the relevant entries are picked before the rewrite call.
const INDEX_LIMIT = 40_000
const SHORTLIST = 100
const DEFAULT_MODEL = 'sonnet'
const PICK_MODEL = 'haiku'
const MODES: readonly TechspeakMode[] = ['live', 'enter', 'manual', 'off']

const HELP = `/techspeak <rough prompt>     rewrite this text now
/techspeak off                turn it off; "on" turns it back on
/techspeak live               suggest while you type (default)
/techspeak enter              suggest when you press Enter
/techspeak manual             only when you run /techspeak
/techspeak import <file> [as <domain>]   add a .txt, .csv or .md word list
/techspeak model <name>       model that does the rewriting (sonnet by default)
/techspeak status             settings and glossary files`

type Outcome =
  | { kind: 'rewrite'; card: TechspeakCard }
  | { kind: 'clear' }
  | { kind: 'failed'; reason: string }
  | { kind: 'aborted' }

let mode: TechspeakMode = 'live'
let model = DEFAULT_MODEL
let generation = 0
let pending: { cancel: () => void } | undefined
let call: AbortController | undefined
let hasCard = false
// Drafts already judged: not offered again until they change.
let settled: string | undefined
// The accepted rewrite while it is in the box, where the person may be editing it.
let accepted: string | undefined
// Text taken out of the box by Enter or by the command is being rewritten or
// reviewed, so the box going empty is not the person dropping their draft.
let isBoxTaken = false
// The box as last seen, and how: dictation may only show up when the box is read.
let lastSeen = ''
let lastSeenBy: 'edit' | 'change' | 'watch' | undefined
let sightings = 0
let watching: { cancel: () => void } | undefined
let isReading = false
let canRead = false
let blanks = 0

// ---- files ----

const configDir = async ($: EngineInterface): Promise<string> =>
  (await $.env.get('CLAUDE_CONFIG_DIR')) ?? `${await $.env.get('HOME')}/.claude`

const glossaryDir = async ($: EngineInterface): Promise<string> => `${await configDir($)}/techspeak/glossary`

/** Copies the sample glossaries on first use, and never again. */
const seed = async ($: EngineInterface): Promise<void> => {
  const dir = await glossaryDir($)
  if (await $.fs.exists(dir)) return
  for (const file of await $.fs.list(`${$.plugin.root}/glossary`)) {
    if (file.name.endsWith('.md')) {
      await $.fs.write(`${dir}/${file.name}`, await $.fs.read(`${$.plugin.root}/glossary/${file.name}`))
    }
  }
}

const loadGlossaries = async ($: EngineInterface): Promise<Glossary[]> => {
  const dir = await glossaryDir($)
  if (!(await $.fs.exists(dir))) return []
  const files = (await $.fs.list(dir)).filter(f => f.name.endsWith('.md')).sort((a, b) => (a.name < b.name ? -1 : 1))
  return Promise.all(files.map(async f => ({
    domain: f.name.replace(/\.md$/, ''),
    entries: parseGlossary(await $.fs.read(`${dir}/${f.name}`)),
  })))
}

// ---- the rewrite ----

/** Big glossaries only: a small model picks the entries the draft is about. */
const narrow = async (
  $: EngineInterface, draft: string, all: Glossary[], signal: AbortSignal,
): Promise<Glossary[]> => {
  const reply = await $.model.complete({
    model: PICK_MODEL,
    maxTokens: 1000,
    timeoutMs: TIMEOUT_MS,
    schema: PICK_SCHEMA,
    system: [{ text: `${PICK_RULES}\n\nGLOSSARY\n${renderNames(all)}`, cache: true }],
    prompt: `<draft>\n${draft}\n</draft>\n\nList the terms this draft describes. Reply with JSON only.`,
  }, { signal })
  // Without an answer, the entries closest in wording still go through.
  const found = reply.isAnswered ? parseJson(reply.text) : undefined
  return select(all, draft, strings(found?.terms), strings(found?.concepts), SHORTLIST)
}

const rewrite = async (
  $: EngineInterface, draft: string, source: TechspeakCard['source'], signal: AbortSignal,
): Promise<Outcome> => {
  const all = await loadGlossaries($)
  const isBig = renderIndex(all).length > INDEX_LIMIT
  const glossaries = isBig ? await narrow($, draft, all, signal) : all
  const terms = all.flatMap(g => g.entries.map(e => e.term))
  const index = `GLOSSARY (term | what people say when they mean it | definition)\n${renderIndex(glossaries) || '(empty)'}`
  const ask = `<draft>\n${draft}\n</draft>\n\nEdit the draft above by your rules. Reply with JSON only.`
  let complaint = ''

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const reply = await $.model.complete({
      model,
      maxTokens: 3000,
      timeoutMs: TIMEOUT_MS,
      schema: SCHEMA,
      system: [
        // A picked list differs with every draft, so only a whole one is worth caching.
        ...(isBig ? [{ text: RULES, cache: true as const }, { text: index }] : [{ text: RULES }, { text: index, cache: true as const }]),
      ],
      prompt: ask + complaint,
    }, { signal })
    if (signal.aborted) return { kind: 'aborted' }
    if (!reply.isAnswered) {
      const detail = reply.reason === 'api-error' ? `${reply.error}, status ${reply.status ?? 'none'}` : reply.reason
      return { kind: 'failed', reason: reply.reason === 'aborted' ? 'the model took too long' : `no answer from ${model} (${detail})` }
    }
    const answer = parseAnswer(reply.text)
    if (!answer) {
      complaint = '\n\nYour last reply was not valid JSON of the right shape.'
      continue
    }
    if (answer.verdict === 'clear') return { kind: 'clear' }
    const text = assemble(answer)
    if (text === '' || sameDraft(text, draft)) return { kind: 'clear' }
    const problems = problemsOf(draft, text, answer.questions, terms)
    if (problems.length > 0) {
      complaint = `\n\nYour last rewrite was rejected. Fix these:\n${problems.map(p => `- ${p}`).join('\n')}`
      continue
    }
    return {
      kind: 'rewrite',
      card: {
        phase: 'review',
        source,
        original: draft,
        rewrite: text,
        domains: answer.domains,
        changes: honestChanges(draft, text, answer, all),
        questions: answer.questions,
      },
    }
  }
  return { kind: 'failed', reason: 'could not rewrite this without altering your numbers, code or quotes' }
}

// ---- the card ----

const show = async ($: EngineInterface, card: TechspeakCard | null): Promise<void> => {
  hasCard = card !== null
  if (card === null) isBoxTaken = false
  await update($, cardAtom, () => card)
}

const stop = ($: EngineInterface): void => {
  generation += 1
  pending?.cancel()
  pending = undefined
  if (call) {
    call.abort()
    call = undefined
    $.ui.status(undefined)
  }
}

/** Writes to the box, and remembers what it wrote so the watch does not take it for the person's. */
const fill = async ($: EngineInterface, text: string): Promise<boolean> => {
  lastSeen = text
  sightings += 1
  return (await $.prompt.fill({ text })).isFilled
}

/** Runs one rewrite; a newer one cancels it. */
const run = async (
  $: EngineInterface, draft: string, source: TechspeakCard['source'],
): Promise<Outcome> => {
  stop($)
  isBoxTaken = source !== 'live'
  const mine = generation
  const controller = new AbortController()
  call = controller
  $.ui.status('rewriting your prompt…')
  const outcome = await rewrite($, draft, source, controller.signal)
    .catch((error): Outcome => ({ kind: 'failed', reason: String(error?.message ?? error) }))
  if (mine !== generation) return { kind: 'aborted' }
  call = undefined
  $.ui.status(undefined)
  if (outcome.kind !== 'rewrite') isBoxTaken = false
  return outcome
}

const accept = async ($: EngineInterface): Promise<void> => {
  const card = await read($, cardAtom)
  if (card?.phase !== 'review') return
  const box = await $.prompt.read()
  if (box.text.trim() !== '' && !sameDraft(box.text, card.original)) {
    $.ui.toast('TechSpeak: your draft changed since this rewrite, so it was left alone.')
    await show($, null)
    return
  }
  stop($)
  accepted = withQuestions(card.rewrite, card.questions)
  if (!(await fill($, accepted))) {
    accepted = undefined
    $.ui.toast('TechSpeak could not write to the prompt box. The rewrite is still above it.')
    return
  }
  isBoxTaken = false
  await show($, { ...card, phase: 'accepted' })
}

const reject = async ($: EngineInterface): Promise<void> => {
  const card = await read($, cardAtom)
  if (!card) return
  settled = card.original
  await show($, null)
  // The command and Enter routes emptied the box, so the original goes back.
  const box = await $.prompt.read()
  if (card.source !== 'live' && box.text.trim() === '') await fill($, card.original)
}

const restore = async ($: EngineInterface): Promise<void> => {
  const card = await read($, cardAtom)
  if (!card) return
  settled = card.original
  accepted = undefined
  await fill($, card.original)
  await show($, null)
}

const setMode = async ($: EngineInterface, next: TechspeakMode): Promise<void> => {
  if (next === 'off' && mode !== 'off') await $.store.set('lastMode', mode)
  mode = next
  await $.store.set('mode', next)
  if (next === 'off') {
    stop($)
    await show($, null)
  }
}

// ---- while typing ----

const suggest = async ($: EngineInterface, draft: string): Promise<void> => {
  const outcome = await run($, draft, 'live')
  if (outcome.kind === 'aborted') return
  settled = draft
  if (outcome.kind === 'rewrite') await show($, outcome.card)
}

const onDraft = ($: EngineInterface, text: string, by: typeof lastSeenBy): void => {
  lastSeen = text
  sightings += 1
  if (text.trim() !== '') lastSeenBy = by
  if (text.trim() === '' && isBoxTaken) return
  stop($)
  if (text.trim() === '') {
    accepted = undefined
    settled = undefined
    if (hasCard) void show($, null)
    return
  }
  if (accepted !== undefined && keepsMostOf(accepted, text)) return
  accepted = undefined
  if (hasCard && !(settled !== undefined && sameDraft(settled, text))) void show($, null)
  if (mode !== 'live' || !isWorthALook(text, LIVE_MIN_WORDS)) return
  if (settled !== undefined && sameDraft(settled, text)) return
  pending = $.clock.after(PAUSE_MS, () => {
    pending = undefined
    return suggest($, text.trim())
  })
}

/**
 * Dictation apps, and an app's own dictation, can put text in the box without
 * raising an edit. So the box is also read on a timer, and text that no event
 * announced is treated like typed text.
 */
const watch = async ($: EngineInterface): Promise<void> => {
  if (mode !== 'live' || isReading) return
  isReading = true
  const before = sightings
  try {
    const { text } = await $.prompt.read()
    if (text.trim() !== '') canRead = true
    // An event that arrived during the read knows better than the read does.
    if (before !== sightings || sameDraft(text, lastSeen)) {
      blanks = 0
      return
    }
    // A box that cannot be read comes back empty too, so one blank proves nothing.
    if (text.trim() === '') {
      blanks += 1
      if (!canRead || blanks < 2) return
    }
    blanks = 0
    onDraft($, text, 'watch')
  } finally {
    isReading = false
  }
}

const importList = async ($: EngineInterface, rest: string): Promise<string> => {
  const parts = /^(["']?)(.+?\.(txt|csv|md))\1(?:\s+(?:as|into)\s+(.+))?$/i.exec(rest.trim())
  if (!parts?.[2] || !parts[3]) return 'Use: /techspeak import <file.txt|.csv|.md> [as <domain>]'
  const path = parts[2].replace(/\\ /g, ' ').replace(/^~(?=\/)/, (await $.env.get('HOME')) ?? '~')
  const domain = domainName(parts[4] ?? path.split('/').pop() ?? '')
  if (domain === '') return 'Name the domain: /techspeak import <file> as <domain>'
  if (!(await $.fs.exists(path))) return `No file at ${path}`

  const entries = parseImport(await $.fs.read(path), parts[3].toLowerCase())
  if (entries.length === 0) return `Found no terms in ${path}.`
  const target = `${await glossaryDir($)}/${domain}.md`
  const before = (await $.fs.exists(target)) ? await $.fs.read(target) : ''
  const { text, report } = mergeInto(before, domain, entries)
  if (text !== before) {
    if (before !== '') await $.fs.write(`${target}.bak`, before)
    await $.fs.write(target, text)
  }
  const bare = parseGlossary(text).filter(e => e.plain.length === 0 && e.definition === '').length
  return [
    `${domain}: ${report.added.length} added, ${report.merged.length} merged, ${report.unchanged} already there.`,
    report.conflicts.length > 0 && `Kept your definition where the new list differed: ${[...new Set(report.conflicts)].join(', ')}.`,
    bare > 0 && `${bare} entries have no meaning or definition yet. Adding plain meanings makes them easier to match.`,
    `File: ${target}`,
  ].filter(Boolean).join('\n')
}

const statusText = async ($: EngineInterface): Promise<string> => {
  const all = await loadGlossaries($)
  return [
    `TechSpeak is ${mode === 'off' ? 'off' : `on (${mode})`}, rewriting with ${model}.`,
    `Glossaries in ${await glossaryDir($)}:`,
    ...all.map(g => `  ${g.domain}.md: ${g.entries.length} terms`),
    `  ${all.reduce((sum, g) => sum + g.entries.length, 0)} terms in all`,
    lastSeenBy && `Last draft noticed by: ${{ edit: 'your typing', change: 'a change to the box', watch: 'reading the box (dictated or pasted text)' }[lastSeenBy]}.`,
    '', HELP,
  ].filter(line => line !== undefined).join('\n')
}

const asText = (card: TechspeakCard): string => [
  `Domains: ${card.domains.join(', ')}`,
  `\nORIGINAL\n${card.original}`,
  `\nREWRITE\n${withQuestions(card.rewrite, card.questions)}`,
  card.changes.length > 0 && `\nCHANGED\n${card.changes.map(c => `- "${c.from}" -> ${c.to}${c.isInGlossary ? '' : ' (not in your glossary)'}`).join('\n')}`,
].filter(Boolean).join('\n')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'techspeak',
      description: 'Rewrite a rough prompt in precise terms; on, off, import, status',
      argumentHint: '<rough prompt> | on | off | live | enter | manual | import <file> | status',
    })
    const held = await $.store.get('mode')
    mode = MODES.find(m => m === held) ?? 'live'
    const chosen = await $.store.get('model')
    model = typeof chosen === 'string' ? chosen : DEFAULT_MODEL
    await show($, null)
    await seed($).catch(error => $.ui.log(`could not create the glossary folder: ${error}`))
    watching?.cancel()
    watching = $.clock.every(WATCH_MS, () => watch($))
    return next(e)
  })

  on('prompt.edit', async ($, e, next) => {
    const box = await next(e)
    if (box.text !== e.text) onDraft($, box.text, 'edit')
    return box
  })

  // Boxes changed by something else: history, undo, a clear on send.
  on('prompt.change', async ($, e, next) => {
    const isOwnFill = e.origin.kind === 'plugin' && e.origin.name === $.plugin.name
    if (!isOwnFill && (e.text.trim() === '' || e.origin.kind !== 'clear')) onDraft($, e.text, 'change')
    return next(e)
  })

  // ---- on Enter ----

  on('prompt.submit', async ($, e, next) => {
    const isTyped = ['composer', 'sdk', 'bridge', 'unclassified'].includes(e.origin.kind)
    if (!isTyped || e.isMeta || e.command) return next(e)

    const wasAccepted = accepted !== undefined
    const isSettled = settled !== undefined && sameDraft(settled, e.text)
    stop($)
    accepted = undefined
    settled = undefined
    if (hasCard) await show($, null)

    // Pictures cannot be put back in the box, so those prompts are never held.
    const isHeld = mode === 'enter' && !wasAccepted && !isSettled && !e.attachments?.length
      && isWorthALook(e.text, LIVE_MIN_WORDS) && (await $.session.surfaces()).length > 0
    if (!isHeld) return next(e)

    const outcome = await run($, e.text.trim(), 'enter')
    if (outcome.kind !== 'rewrite') {
      if (outcome.kind === 'failed') $.ui.toast(`TechSpeak sent your original: ${outcome.reason}.`)
      return next(e)
    }
    settled = e.text
    await show($, outcome.card)
    $.clock.after(50, async () => { await fill($, e.text) })
    return { drop: 'TechSpeak held this prompt. Accept or reject the rewrite above the box, or press Enter again to send your original.' }
  })

  // ---- the command ----

  on('command.run', { command: 'techspeak' }, async ($, e) => {
    const args = e.args.trim()
    const say = (text: string) => ({ text, isTextDisplayOnly: true as const })
    const word = args.toLowerCase()

    if (word === '' || word === 'status' || word === 'help') return say(await statusText($))
    if (word === 'on') {
      const last = await $.store.get('lastMode')
      await setMode($, MODES.find(m => m === last && m !== 'off') ?? 'live')
      return say(`TechSpeak is on (${mode}).`)
    }
    const picked = MODES.find(m => m === word)
    if (picked) {
      await setMode($, picked)
      return say(picked === 'off' ? 'TechSpeak is off. /techspeak on brings it back.' : `TechSpeak is on (${picked}).`)
    }
    const named = /^model\s+([\w.:[\]-]+)$/i.exec(args)
    if (named?.[1]) {
      model = named[1]
      await $.store.set('model', model)
      return say(`TechSpeak now rewrites with ${model}.`)
    }
    if (/^import\s+\S+/i.test(args) && /\.(txt|csv|md)\b/i.test(args)) return say(await importList($, args.slice(6)))

    if (args.length > MAX_DRAFT) return say(`That is over ${MAX_DRAFT} characters. TechSpeak leaves long prompts alone.`)
    const outcome = await run($, args, 'command')
    if (outcome.kind === 'clear') {
      if ((await $.session.surfaces()).length > 0) await fill($, args)
      return say('This prompt is already clear. TechSpeak left it alone.')
    }
    if (outcome.kind === 'failed') return say(`No rewrite: ${outcome.reason}.`)
    if (outcome.kind === 'aborted') return say('Cancelled.')
    if ((await $.session.surfaces()).length === 0) return say(asText(outcome.card))
    await show($, outcome.card)
    return say('The rewrite is above the prompt box.')
  })

  // ---- the drawing ----

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const card = await read($, cardAtom)
    if (!card || e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)

    if (card.phase === 'accepted') {
      return (
        <Box gap="sm" justifyContent="space-between">
          <Text dimColor>TechSpeak: the rewrite is in your prompt box. Edit it if you like, then press Enter to send.</Text>
          <Button key="restore" label="Restore original" hotkey="o" onPress={() => restore($)} />
        </Box>
      )
    }

    // A terminal cuts a tall card off at the bottom, so its buttons go on top.
    const isTerminal = e.surface === 'terminal'
    const buttons = (
      <Box gap="sm" justifyContent="flex-end">
        <Button key="off" label="Turn off" hotkey="t" dimColor onPress={() => setMode($, 'off')} />
        <Button key="reject" label="Reject" hotkey="r" onPress={() => reject($)} />
        <Button key="accept" label="Accept and edit" hotkey="a" variant="primary" onPress={() => accept($)} />
      </Box>
    )

    return (
      <Box flexDirection="column" gap="sm">
        <Box gap="sm" justifyContent="space-between">
          <Text bold>TechSpeak suggestion{card.domains.length > 0 ? ` (${card.domains.join(', ')})` : ''}</Text>
          {isTerminal && buttons}
        </Box>
        <Box flexDirection="column">
          <Text dimColor>Original</Text>
          <Text dimColor wrap="wrap">{card.original}</Text>
        </Box>
        <Box flexDirection="column">
          <Text dimColor>Rewrite</Text>
          <Text wrap="wrap">{withQuestions(card.rewrite, card.questions)}</Text>
        </Box>
        {card.changes.length > 0 && (
          <Box flexDirection="column">
            <Text dimColor>Changed</Text>
            {card.changes.map(c => (
              <Text dimColor wrap="wrap">
                “{c.from}” → {c.to}{c.isInGlossary ? '' : ' (not in your glossary)'}
              </Text>
            ))}
          </Box>
        )}
        {!isTerminal && buttons}
      </Box>
    )
  })
}
