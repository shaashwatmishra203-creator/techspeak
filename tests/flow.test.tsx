import type { On, PromptChangeInput, PromptEditInput } from 'claude-code'
import { describe, expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

const DRAFT = 'make the ball squish when it lands'
const REWRITE = 'Apply squash and stretch to the ball on impact while preserving its volume.'
const GLOSSARY = '## squash and stretch\n- Plain: squish when it lands\n'
const BAND = {
  plugin: 'techspeak', component: 'AbovePrompt', requestId: 'band', surface: 'terminal',
  props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 40, bodyColumns: 80, scroll: { offset: 0, bodyRows: 40 }, view: {} },
} as const

const answer = (over: object = {}) => JSON.stringify({
  verdict: 'rewrite', domains: ['animation'], intent: 'animate', goal: REWRITE, context: [], requirements: [],
  constraints: [], expected_output: [], changes: [{ from: 'squish when it lands', to: 'squash and stretch' }], questions: [], ...over,
})

// The kit raises these two, though its types do not list them.
type Box = {
  edit: (e: PromptEditInput) => Promise<unknown>
  change: (e: PromptChangeInput) => Promise<unknown>
}
const boxOf = ($: Engine): Box => $.prompt as unknown as Box

/** Stands for the engine: a prompt box, a model and a glossary folder. */
const world = async ($: Engine, on: On, replies: string[], store: Record<string, unknown> = {},
  { canRead = true, glossary = GLOSSARY, talk = [] as { role: 'user' | 'assistant'; text: string }[], files = {} as Record<string, string> } = {}) => {
  const clock = mock.clock(on)
  mock.store(on, store)
  mock.env(on, { HOME: '/home/me' })
  const seen = { box: '', asked: [] as string[], models: [] as string[], systems: [] as string[], sent: [] as string[] }
  on('command.register', () => ({ value: { command: 'techspeak' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.surfaces', () => ({ value: ['terminal'] }))
  on('fs.exists', () => ({ value: true }))
  on('fs.write', (_, e) => { files[e.path] = e.text; return { value: undefined } })
  on('session.messages', () => ({ value: talk.map((row, i) => ({ ...row, toolUses: [], uuid: String(i) })) }))
  on('fs.list', () => ({ value: [{ name: 'animation.md', kind: 'file', size: 1, mtimeMs: 0, isLink: false }] }))
  on('fs.read', (_, e) => ({ value: files[e.path] ?? glossary }))
  on('ui.status', () => ({ value: undefined }))
  on('ui.toast', () => ({ value: undefined }))
  on('prompt.read', () => ({ value: canRead ? { text: seen.box, cursor: seen.box.length } : { text: '', cursor: 0 } }))
  on('prompt.fill', (_, e) => { seen.box = e.text; return { isFilled: true } })
  on('prompt.edit', (_, e) => {
    seen.box = e.text.slice(0, e.start) + e.inputText + e.text.slice(e.end)
    return { text: seen.box, cursor: seen.box.length }
  })
  on('prompt.change', (_, e) => ({ text: e.text }))
  on('command.run', () => ({}))
  on('prompt.submit', (_, e) => { seen.sent.push(e.text); return { text: e.text } })
  on('model.complete', (_, e) => {
    seen.asked.push(String(e.prompt))
    seen.models.push(String(e.model))
    seen.systems.push(JSON.stringify(e.system))
    const text = replies[Math.min(seen.asked.length, replies.length) - 1] ?? ''
    return { value: { isAnswered: true, text, usage: { input_tokens: 1, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 } } }
  })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const type = async (text: string) => {
    await boxOf($).edit({ origin: { kind: 'composer' }, text: seen.box, cursor: 0, start: 0, end: seen.box.length, inputText: text })
  }
  const enter = () => $.prompt.submit({ text: seen.box, wait: false, origin: { kind: 'composer' } })
  return { clock, seen, type, enter }
}

describe('live', () => {
  test('suggests after a pause, accepts into the box and sends nothing', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer()])
    await type(DRAFT)
    expect(seen.asked).toHaveLength(0)
    await clock.advance(1600)
    expect(seen.asked).toHaveLength(1)

    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ type: 'Text', text: DRAFT })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: REWRITE })).toBeDefined()
    expect(seen.box).toBe(DRAFT)
    await ui.press({ key: 'accept' })
    expect(seen.box).toBe(REWRITE)
    expect(seen.sent).toEqual([])

    await type(`${REWRITE} Then tell me what changed in the scene.`)
    await clock.advance(5000)
    expect(seen.asked).toHaveLength(1)
    await ui.press({ key: 'restore' })
    expect(seen.box).toBe(DRAFT)
    await ui.unmount()
  })

  test('reject keeps the draft and does not ask again', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer()])
    await type(DRAFT)
    await clock.advance(1600)
    const ui = await $.ui.mount(BAND)
    await ui.press({ key: 'reject' })
    expect(seen.box).toBe(DRAFT)
    expect(await ui.find({ key: 'accept' })).toBeUndefined()
    await type(`${DRAFT} `)
    await clock.advance(5000)
    expect(seen.asked).toHaveLength(1)
    await ui.unmount()
  })

  test('typing on restarts the wait and hides a stale card', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer()])
    await type(DRAFT)
    await clock.advance(1000)
    await type(`${DRAFT} on`)
    await clock.advance(1000)
    expect(seen.asked).toHaveLength(0)
    await clock.advance(600)
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ key: 'accept' })).toBeDefined()
    await type(`${DRAFT} on the floor`)
    expect(await ui.find({ key: 'accept' })).toBeUndefined()
    await ui.unmount()
  })

  test('leaves a clear prompt alone', async ($, on) => {
    const { clock, type } = await world($, on, [answer({ verdict: 'clear' })])
    await type('Rename getUser to fetchUser across the src folder')
    await clock.advance(1600)
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ key: 'accept' })).toBeUndefined()
    await ui.unmount()
  })

  test('asks again, then shows nothing, when a number is invented', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer({ goal: 'Squash the ball by 30%.' })])
    await type(DRAFT)
    await clock.advance(1600)
    expect(seen.asked).toHaveLength(2)
    expect(seen.asked[1]).toContain('30')
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ key: 'accept' })).toBeUndefined()
    await ui.unmount()
  })

  test('notices dictated text that no edit event announced', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer()])
    seen.box = DRAFT
    await clock.advance(1100)
    expect(seen.asked).toHaveLength(0)
    await clock.advance(1600)
    expect(seen.asked).toHaveLength(1)
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ key: 'accept' })).toBeDefined()
    await clock.advance(10_000)
    expect(seen.asked).toHaveLength(1)
    expect(await ui.find({ key: 'accept' })).toBeDefined()

    // Sent by the app, which empties the box without a word; then dictated again.
    await ui.press({ key: 'accept' })
    seen.box = ''
    await clock.advance(3000)
    expect(await ui.find({ key: 'restore' })).toBeUndefined()
    seen.box = `${DRAFT} on the table`
    await clock.advance(3000)
    expect(seen.asked).toHaveLength(2)

    // Typing after dictation carries on from the same text.
    await type(`${seen.box} please`)
    await clock.advance(3000)
    expect(seen.asked).toHaveLength(3)
    await ui.unmount()
  })

  test('new text in place of an accepted rewrite is a new draft', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer()])
    await type(DRAFT)
    await clock.advance(1600)
    const ui = await $.ui.mount(BAND)
    await ui.press({ key: 'accept' })
    seen.box = 'now the camera wobbles when he walks around the kitchen'
    await clock.advance(3000)
    expect(seen.asked).toHaveLength(2)
    await ui.unmount()
  })

  test('a box that cannot be read does not hide the card', async ($, on) => {
    const { clock, type } = await world($, on, [answer()], {}, { canRead: false })
    await type(DRAFT)
    await clock.advance(1600)
    const ui = await $.ui.mount(BAND)
    await clock.advance(10_000)
    expect(await ui.find({ key: 'accept' })).toBeDefined()
    await ui.unmount()
  })

  test('a big glossary is matched by a small model first', async ($, on) => {
    const filler = Array.from({ length: 900 }, (_, i) => `## filler ${i}\n- Plain: nothing to see\n- Definition: Nothing.`).join('\n')
    const { clock, seen, type } = await world($, on, ['{"terms":["squash and stretch"],"concepts":[]}', answer()], {}, { glossary: `${filler}\n${GLOSSARY}` })
    await type('make the ball go all flat for a second then normal')
    await clock.advance(1600)
    expect(seen.models).toEqual(['haiku', 'sonnet'])
    expect(seen.systems[1]).toContain('squash and stretch')
    expect(seen.systems[1]).not.toContain('filler 7')
  })

  test('off means no calls', async ($, on) => {
    const { clock, seen, type } = await world($, on, [answer()], { mode: 'off' })
    await type(DRAFT)
    await clock.advance(5000)
    expect(seen.asked).toHaveLength(0)
  })
})

describe('a broad wish', () => {
  const GOALS = '## realistic 3D render\n- Plain: make it realistic\n- Definition: Broad goal.\n- Could mean: surfaces = normal map; lighting = soft shadows\n'
  const unclear = [{
    phrase: 'more realistic', why: 'Realism comes from surfaces and light.',
    options: [
      { label: 'Surfaces', terms: 'normal map, roughness map', plain: 'stone looks rough' },
      { label: 'Lighting', terms: 'soft shadows', plain: 'lit like a real day' },
    ],
  }]
  const vague = answer({ verdict: 'vague', goal: 'Make the castle more realistic.', changes: [], unclear })

  test('says why it is too broad, offers what it could mean and adds what is picked', async ($, on) => {
    const { clock, seen, type } = await world($, on, [vague], {}, { glossary: GOALS, talk: [{ role: 'user', text: 'render the castle in Blender' }] })
    await type('make it more realistic')
    await clock.advance(1600)
    expect(seen.asked[0]).toContain('render the castle in Blender')
    expect(seen.systems[0]).toContain('BROAD GOALS')
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ type: 'Text', text: 'Realism comes from surfaces and light.' })).toBeDefined()
    await ui.press({ key: 'pick-0-0' })
    await ui.press({ key: 'pick-0-1' })
    await ui.press({ key: 'pick-0-1' })
    expect(seen.box).toBe('make it more realistic')
    await ui.press({ key: 'accept' })
    expect(seen.box).toBe('Make the castle more realistic.\n\nBy “more realistic” I mean:\n- Surfaces: normal map, roughness map')
    expect(seen.sent).toEqual([])
    await ui.unmount()
  })

  test('can be left to Claude, or stays an open question', async ($, on) => {
    const { clock, seen, type } = await world($, on, [vague], {}, { glossary: GOALS })
    await type('make it more realistic')
    await clock.advance(1600)
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ type: 'Text', text: 'Ask me what I mean by “more realistic”' })).toBeDefined()
    await ui.press({ key: 'pick-0-0' })
    await ui.press({ key: 'any-0' })
    await ui.press({ key: 'accept' })
    expect(seen.box).toContain('choose what suits it best')
    expect(seen.box).not.toContain('I mean')
    await ui.unmount()
  })

  test('short replies cost nothing', async ($, on) => {
    const { clock, seen, type } = await world($, on, [vague], {}, { glossary: GOALS })
    for (const text of ['yes go ahead', 'thanks', 'option 2 please', 'looks good to me']) {
      await type(text)
      await clock.advance(2000)
    }
    expect(seen.asked).toHaveLength(0)
  })
})

describe('the command', () => {
  test('update adds new terms and keeps the person\'s words', async ($, on) => {
    const mine = '/home/me/.claude/techspeak/glossary/animation.md'
    const files: Record<string, string> = { [mine]: '## squash and stretch\n- Plain: my words\n- Definition: Mine.\n' }
    await world($, on, [answer()], {}, { files, glossary: `${GLOSSARY}- Definition: Theirs.\n\n## arc\n- Plain: moves in a curve\n` })
    const run = () => $.command.run({ command: 'techspeak', args: 'update', origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 80 } })
    const { text } = await run() as { text: string }
    expect(text).toContain('animation.md: 1 added, 1 with new meanings')
    expect(files[mine]).toContain('- Plain: my words; squish when it lands\n- Definition: Mine.')
    expect(files[mine]).toContain('## arc')
    expect(files[`${mine}.bak`]).toContain('- Plain: my words\n')
    expect((await run() as { text: string }).text).toContain('already has everything')
  })

  test('survives the box being emptied, and reject gives the text back', async ($, on) => {
    const { seen } = await world($, on, [answer()])
    const clear = () => boxOf($).change({ text: '', cursor: 0, origin: { kind: 'clear' } })
    const ran = $.command.run({ command: 'techspeak', args: DRAFT, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 80 } })
    await clear()
    await ran
    await clear()
    const ui = await $.ui.mount(BAND)
    expect(await ui.find({ key: 'accept' })).toBeDefined()
    await ui.press({ key: 'reject' })
    expect(seen.box).toBe(DRAFT)
    expect(seen.sent).toEqual([])
    await ui.unmount()
  })
})

describe('on Enter', () => {
  test('holds the prompt; a second Enter sends the original', async ($, on) => {
    const { clock, seen, type, enter } = await world($, on, [answer()], { mode: 'enter' })
    await type(DRAFT)
    const held = await enter()
    expect(held.drop).toBeDefined()
    expect(seen.sent).toEqual([])
    await clock.advance(100)
    await enter()
    expect(seen.sent).toEqual([DRAFT])
    expect(seen.asked).toHaveLength(1)
  })

  test('an accepted rewrite is sent as the person left it', async ($, on) => {
    const { clock, seen, type, enter } = await world($, on, [answer()], { mode: 'enter' })
    await type(DRAFT)
    await enter()
    await clock.advance(100)
    const ui = await $.ui.mount(BAND)
    await ui.press({ key: 'accept' })
    await type(`${REWRITE} Keep the shadow.`)
    await enter()
    expect(seen.sent).toEqual([`${REWRITE} Keep the shadow.`])
    await ui.unmount()
  })
})
