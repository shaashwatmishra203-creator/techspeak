import { describe, expect, test } from 'claude-code/testing'

import { mergeInto, parseGlossary, parseImport, termKey } from '../hooks/glossary'
import type { Entry } from '../hooks/glossary'
import { byWords, renderNames, select } from '../hooks/match'
import { assemble, honestChanges, isWorthALook, keepsMostOf, problemsOf, protectedSpans } from '../hooks/rewrite'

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
      definition: 'Material removed, by a cut', example: '', related: ['tolerance'],
    })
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
  const entry = (term: string, plain: string[] = [], related: string[] = []): Entry => ({ term, plain, definition: '', example: '', related })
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
    expect(problemsOf('logo 40 wide and 48 tall', 'Make the logo 48 tall.', [])).toEqual(['lost the number 40'])
  })

  test('knows an accepted rewrite from new text, and a word form from a new term', () => {
    expect(keepsMostOf('Add squash and stretch to the ball.', 'Add squash and stretch to the red ball, please.')).toBe(true)
    expect(keepsMostOf('Add squash and stretch to the ball.', 'now fix the camera because it wobbles')).toBe(false)

    const answer = { verdict: 'rewrite', domains: [], goal: '', context: [], requirements: [], constraints: [], expected_output: [], questions: [],
      changes: [{ from: 'not charge twice', to: 'idempotent' }, { from: 'restarts', to: 'resets' }] }
    const glossary = [{ domain: 'software', entries: [{ term: 'idempotency', plain: [], definition: '', example: '', related: [] }] }]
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
    const empty = { verdict: 'rewrite', domains: [], context: [], requirements: [], constraints: [], expected_output: [], changes: [], questions: [] }
    expect(assemble({ ...empty, goal: 'Do it.' })).toBe('Do it.')
    expect(assemble({ ...empty, goal: 'Do it.', constraints: ['a', 'b'] })).toBe('Goal:\nDo it.\n\nConstraints:\n- a\n- b')
  })
})
