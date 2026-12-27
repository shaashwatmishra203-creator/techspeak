import { describe, expect, test } from 'claude-code/testing'

import { mergeInto, parseGlossary, parseImport, termKey } from '../hooks/glossary'
import type { Entry } from '../hooks/glossary'
import { byWords, editsBetween, inTurn, nameTerms, parseMatches, renderNames, select, soundsRough } from '../hooks/match'
import {
  assemble, honestAsks, honestChanges, isWorthALook, keepsMostOf, parseAnswer, problemsOf, promptOf, protectedSpans, recentTalk,
} from '../hooks/rewrite'

const FILE = `# Animation

My notes at the top.

## Squash and stretch
- Plain: goes rubbery
- Definition: Mine.
- Example:
- Related: exaggeration

A note I wrote by hand.

## arc
- Plain: moves in a curve
`

describe('import', () => {
  test('reads txt, csv and md lists', () => {
    expect(parseImport('# list\nboss\nrib: a thin wall\n- **draft angle** - taper for moulding\n', 'txt').map(e => [e.term, e.definition]))
      .toEqual([['boss', ''], ['rib', 'a thin wall'], ['draft angle', 'taper for moulding']])

    const [csv] = parseImport('Term,Meanings,Definition,See also\r\n"kerf","width of the cut; gap the saw leaves","Material removed, by a cut","tolerance"\r\n', 'csv')
    expect(csv).toEqual({
      term: 'kerf', plain: ['width of the cut', 'gap the saw leaves'],
      definition: 'Material removed, by a cut', example: '', related: ['tolerance'], choices: [] })
    expect(parseImport('kerf,width of a cut\nburr,rough edge', 'csv').map(e => e.term)).toEqual(['kerf', 'burr'])

    expect(parseImport('| Term | Definition |\n|---|---|\n| **lerp** | blend |', 'md')).toMatchObject([{ term: 'lerp', definition: 'blend' }])
    expect(parseImport('Intro text\n\n- **lerp**: blend\n- slerp', 'md').map(e => e.term)).toEqual(['lerp', 'slerp'])
    expect(parseImport(FILE, 'md')).toHaveLength(2)
  })

  test('merges duplicates, keeps the person\'s words and leaves other text alone', () => {
    const { text, report } = mergeInto(FILE, 'animation', parseImport(
      'term,plain,definition\nSquash-and-Stretch,squish when it lands,Theirs.\narcs,moves in a curve,\nsettle,,Coming to rest.\nSettle,comes to rest,', 'csv'))
    expect(report.added).toEqual(['settle'])
    expect(report.merged).toEqual(['Squash and stretch'])
    expect(report.unchanged).toBe(1)
    expect(report.conflicts).toEqual(['Squash and stretch'])
    const entries = parseGlossary(text)
    expect(entries.map(e => e.term)).toEqual(['Squash and stretch', 'arc', 'settle'])
    expect(entries[0]).toMatchObject({ plain: ['goes rubbery', 'squish when it lands'], definition: 'Mine.' })
    expect(entries[2]).toMatchObject({ plain: ['comes to rest'], definition: 'Coming to rest.' })
    expect(text).toContain('My notes at the top.')
    expect(text).toContain('A note I wrote by hand.')
    expect(mergeInto(text, 'animation', []).text).toBe(text)
  })

  test('treats spellings of one term alike', () => {
    expect(termKey('Ease-In')).toBe(termKey('ease in'))
    expect(termKey('Keyframes')).toBe(termKey('keyframe'))
    expect(termKey('stress')).not.toBe(termKey('stres'))
  })

  test('a list with semicolons keeps its commas', () => {
    const [one, two] = parseGlossary('## a\n- Plain: sparks, smoke, snow; tiny bits\n## b\n- Plain: x, y\n')
    expect(one?.plain).toEqual(['sparks, smoke, snow', 'tiny bits'])
    expect(two?.plain).toEqual(['x', 'y'])
  })
})

describe('matching in a big glossary', () => {
  const entry = (term: string, plain: string[] = [], related: string[] = []): Entry => ({ term, plain, definition: '', example: '', related, choices: [] })
  const filler = Array.from({ length: 500 }, (_, i) => entry(`filler ${i}`, ['nothing here']))
  const all = [
    { domain: 'web-design', entries: [...filler, entry('glassmorphism', ['frosted panels'], ['backdrop blur']), entry('backdrop blur')] },
    { domain: 'engineering', entries: [entry('inverse kinematics', ['reach a point']), entry('backlash', ['gears have slop'])] },
    { domain: 'animation', entries: [entry('inverse kinematics', ['keep the foot planted'])] },
  ]
  const termsOf = (kept: ReturnType<typeof select>) => kept.flatMap(g => g.entries.map(e => `${g.domain}/${e.term}`))

  test('sends the picks from every domain, their related terms and close wording, within the limit', () => {
    const kept = termsOf(select(all, 'the slop in it is awful', ['Glassmorphism', 'inverse kinematics', 'not a term'], [], 8))
    expect(kept.sort()).toEqual([
      'animation/inverse kinematics', 'engineering/backlash', 'engineering/inverse kinematics',
      'web-design/backdrop blur', 'web-design/glassmorphism',
    ])
    expect(termsOf(select(all, 'nothing here', ['backlash'], [], 4))).toHaveLength(3)
  })

  test('without picks, falls back on wording and ignores everyday words', () => {
    expect(byWords(all, 'the gears have some slop', 5).map(i => i.entry.term)).toEqual(['backlash'])
    expect(byWords(all, 'make this thing look good please', 5)).toEqual([])
  })

  test('the brief index has each name and its first plain meaning', () => {
    expect(renderNames(all.slice(1))).toBe('[engineering]\ninverse kinematics: reach a point\nbacklash: gears have slop\n\n[animation]\ninverse kinematics: keep the foot planted')
  })
})

describe('checks', () => {
  test('finds what must stay exact', () => {
    const spans = protectedSpans('open src/api/products.ts and arm_ctrl.py, call getProductList(). say "hi there", it\'s `x = 1` at ./run.sh and don\'t stop.then go')
    for (const span of ['src/api/products.ts', 'arm_ctrl.py', 'getProductList()', '"hi there"', '`x = 1`', './run.sh']) {
      expect(spans).toContain(span)
    }
    expect(spans).toHaveLength(6)
  })

  test('rejects lost or invented figures and altered names', () => {
    const draft = 'keep a.py at 24 fps'
    expect(problemsOf(draft, 'Hold a.py at 24 fps.', [])).toEqual([])
    expect(problemsOf(draft, 'Hold a.py at 30 fps.', [])).toHaveLength(2)
    expect(problemsOf(draft, 'Hold A.py at 24 fps.', [])).toHaveLength(1)
    expect(problemsOf(draft, 'Hold a.py at 24 fps.', ['Is 0.2 mm fine?'])).toHaveLength(1)
    expect(problemsOf(draft, 'Hold a.py at 24 fps on a 6-DOF arm.', [], ['6-DOF arm'])).toEqual([])
  })

  test('a figure the person took back may go; others may not', () => {
    expect(problemsOf('logo 40 no wait make that 48 pixels', 'Make the logo 48 pixels.', [])).toEqual([])
    for (const said of ['20% no 30%', '20% actually forget it 30%', '20 nah 30', '20 oops i meant 30', '20, wait 30', '20 actually 30', '20 no the 30', '20 no more like 30', '20 er 30']) {
      expect([said, problemsOf(`make it ${said} faster`, 'Make it 30 faster.', [])]).toEqual([said, []])
    }
    expect(problemsOf('5 motors, no sensors and 3 wheels', 'Use 3 wheels.', [])).toEqual(['lost the number 5'])
    expect(problemsOf('logo 40 wide and 48 tall', 'Make the logo 48 tall.', [])).toEqual(['lost the number 40'])
  })

  test('knows an accepted rewrite from new text, and a word form from a new term', () => {
    expect(keepsMostOf('Add squash and stretch to the ball.', 'Add squash and stretch to the red ball, please.')).toBe(true)
    expect(keepsMostOf('Add squash and stretch to the ball.', 'now fix the camera because it wobbles')).toBe(false)

    const answer = { verdict: 'rewrite', domains: [], goal: '', context: [], requirements: [], constraints: [], expected_output: [], questions: [], unclear: [],
      changes: [{ from: 'not charge twice', to: 'idempotent' }, { from: 'restarts', to: 'resets' }] }
    const glossary = [{ domain: 'software', entries: [{ term: 'idempotency', plain: [], definition: '', example: '', related: [], choices: [] }] }]
    expect(honestChanges('not charge twice if it restarts', 'Make it idempotent when it resets.', answer, glossary).map(c => c.isInGlossary)).toEqual([true, false])
  })

  test('skips commands, short replies, code and structured prompts', () => {
    expect(isWorthALook('/clear the whole thing now please ok', 6)).toBe(false)
    expect(isWorthALook('yes do that', 6)).toBe(false)
    expect(isWorthALook('fix\n```\na b c d e f g h\n```', 6)).toBe(false)
    expect(isWorthALook('Goal: one two three four\nRequirements:\n- five six seven', 6)).toBe(false)
    expect(isWorthALook('make the ball squish when it lands', 6)).toBe(true)
  })

  test('leaves out empty sections', () => {
    const empty = { verdict: 'rewrite', domains: [], context: [], requirements: [], constraints: [], expected_output: [], changes: [], unclear: [], questions: [] }
    expect(assemble({ ...empty, goal: 'Do it.' })).toBe('Do it.')
    expect(assemble({ ...empty, goal: 'Do it.', constraints: ['a', 'b'] })).toBe('Goal:\nDo it.\n\nConstraints:\n- a\n- b')
  })
})

describe('broad goals', () => {
  const FILE = [
    '# Animation', '',
    '## realistic 3D render', '- Plain: make it realistic; looks fake', '- Definition: Broad goal.',
    '- Could mean: surfaces = normal map, roughness map (less like plastic); lighting = soft shadows (like outdoors)', '',
    '## smooth motion', '- Plain: make it move smoothly', '- Could mean: path = jerk; controller = overshoot', '',
    '## lip sync', '- Plain: voice not matching the lips; mouth matches the words', '',
  ].join('\n')
  const all = [{ domain: 'animation', entries: parseGlossary(FILE) }]

  test('keeps what a goal could mean when a list is merged in, and the person\'s own wins', () => {
    const { text } = mergeInto('## realistic 3D render\n- Plain: too clean\n- Could mean: dirt = noise\n', 'animation', parseGlossary(FILE))
    const [mine, other] = parseGlossary(text)
    expect(mine?.choices).toEqual(['dirt = noise'])
    expect(mine?.plain).toEqual(['too clean', 'make it realistic', 'looks fake'])
    expect(other?.choices).toEqual(['path = jerk', 'controller = overshoot'])
  })

  test('lists goals apart, with every wording', () => {
    expect(renderNames(all)).toBe('[animation]\nlip sync: voice not matching the lips\n\nBROAD GOALS\n[animation]\nrealistic 3D render: make it realistic; looks fake\nsmooth motion: make it move smoothly')
  })

  test('a few words are worth a look when they are a wish or name a problem, however spelt', () => {
    for (const draft of ['make it realistic', 'more realisitc', 'realstic please', 'looks fake', 'smoother pls', 'jazz it up', 'more punch', 'feels very dated', 'it keeps wandering off', 'people can\'t find it', 'voice not mathcing lips']) {
      expect([draft, soundsRough(all, draft)]).toEqual([draft, true])
    }
    for (const draft of ['yes go ahead', 'option 2 please', 'looks good to me', 'run the tests again', 'thanks', 'what happened?', 'keep going', 'keep the old one', 'looks right', 'commit this']) {
      expect([draft, soundsRough(all, draft)]).toEqual([draft, false])
    }
  })

  test('typos, swapped letters and split words still find the term', () => {
    expect([editsBetween('realstic', 'realistic', 2), editsBetween('mathcing', 'matching', 2), editsBetween('cat', 'dogma', 1)]).toEqual([1, 1, 2])
    const terms = [{ domain: 'web-design', entries: parseGlossary('## neumorphism\n- Plain: soft puffy buttons\n\n## kerning\n- Plain: gap between two letters') }]
    expect(byWords(terms, 'the pufy butons', 5).map(i => i.entry.term)).toEqual(['neumorphism'])
    expect(byWords(terms, 'use new morphism', 5).map(i => i.entry.term)).toEqual(['neumorphism'])
  })

  test('reads the matches phrase by phrase, closest first, by the glossary\'s own names', () => {
    const matches = nameTerms(parseMatches([
      { says: 'mouth is off', terms: ['lip sync: voice not matching the lips', 'smooth motion'] },
      { says: 'fake', terms: ['looks fake', 'Lip Sync'] }, { says: 'x', terms: [] }, 'junk',
    ]), all)
    expect(matches.map(m => m.terms)).toEqual([['lip sync', 'smooth motion'], ['realistic 3D render', 'lip sync']])
    expect(inTurn(matches)).toEqual(['lip sync', 'realistic 3D render', 'smooth motion'])
  })
})

describe('asking what a broad wish means', () => {
  const option = (label: string, terms: string, plain = '') => ({ label, terms, plain, isPicked: false })
  const ask = { phrase: 'more realistic', why: 'It depends.', options: [option('Surfaces', 'normal map'), option('Light', 'soft shadows')], isOpen: false }
  const raw = { ...ask, spelled: '' }

  test('drops wishes the draft does not hold, invented figures and false choices', () => {
    const draft = 'make it more realistic'
    expect(honestAsks(draft, [raw, { ...raw, phrase: 'more fun' }], [])).toEqual([ask])
    expect(honestAsks(draft, [{ ...raw, options: [...ask.options, option('Speed', 'frame rate', 'runs at 60 fps')] }], [])).toEqual([ask])
    expect(honestAsks(draft, [{ ...raw, options: [option('Surfaces', 'normal map'), option('Speed', '60 fps')] }], [])).toEqual([])
  })

  test('puts the spelling right, but takes no other words', () => {
    const typo = { ...raw, phrase: 'more realisitc' }
    expect(honestAsks('make it more realisitc', [{ ...typo, spelled: 'more realistic' }], [])[0]?.phrase).toBe('more realistic')
    expect(honestAsks('make it more realisitc', [{ ...typo, spelled: 'photorealistic lighting' }], [])[0]?.phrase).toBe('more realisitc')
  })

  test('puts what was picked, left open or left to Claude into the prompt', () => {
    const card = { rewrite: 'Make it more realistic.', questions: ['Which scene?'], asks: [ask] }
    expect(promptOf(card)).toBe('Make it more realistic.\n\nOpen questions:\n- Ask me what I mean by “more realistic” before you start: surfaces (normal map); light (soft shadows).\n- Which scene?')
    const picked = { ...ask, options: ask.options.map((o, i) => ({ ...o, isPicked: i === 0 })) }
    expect(promptOf({ ...card, questions: [], asks: [picked] })).toBe('Make it more realistic.\n\nBy “more realistic” I mean:\n- Surfaces: normal map')
    expect(promptOf({ ...card, questions: [], asks: [{ ...ask, isOpen: true }] })).toContain('choose what suits it best and tell me what you chose')
  })

  test('a malformed list of wishes is read as none', () => {
    expect(parseAnswer('{"verdict":"vague","unclear":[{"phrase":1},null,"x"]}')?.unclear).toEqual([])
  })

  test('the end of the conversation is cut short, without what the app added', () => {
    const talk = recentTalk([
      { role: 'user', text: 'the castle <system-reminder>secret</system-reminder> render' }, { role: 'assistant', text: '' },
      { role: 'assistant', text: `Done.\n\`\`\`js\nlong code\n\`\`\`\n${'x'.repeat(400)}` },
    ])
    expect(talk).toBe(`Person: the castle render\nAssistant: Done. ${'x'.repeat(294)}…`)
  })
})
