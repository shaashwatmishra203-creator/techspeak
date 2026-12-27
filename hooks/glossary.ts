// Glossary files: one Markdown file per domain, an entry per `## term`.
// Parsing, importing and merging are pure functions; register.tsx does the I/O.

export type Entry = {
  term: string
  plain: string[]
  definition: string
  example: string
  related: string[]
  /** Only on a broad goal ("make it realistic"): the separate things it could mean. */
  choices: string[]
}

export type Glossary = { domain: string; entries: Entry[] }

export type MergeReport = {
  added: string[]
  merged: string[]
  unchanged: number
  conflicts: string[]
}

const FIELDS: Record<string, keyof Entry> = {
  term: 'term', name: 'term', word: 'term', phrase: 'term',
  plain: 'plain', 'plain language': 'plain', 'plain meaning': 'plain', 'plain meanings': 'plain',
  'plain-language meanings': 'plain', meaning: 'plain', meanings: 'plain', synonyms: 'plain',
  'also called': 'plain', aliases: 'plain',
  definition: 'definition', def: 'definition', description: 'definition',
  example: 'example', usage: 'example', 'usage example': 'example',
  related: 'related', 'related terms': 'related', 'see also': 'related',
  'could mean': 'choices', choices: 'choices',
}

const fieldOf = (label: string): keyof Entry | undefined =>
  FIELDS[label.trim().toLowerCase().replace(/[_\s]+/g, ' ')]

const blank = (term: string): Entry => ({
  term: term.trim(), plain: [], definition: '', example: '', related: [], choices: [],
})

/** Splits on semicolons; a list without any is split on commas instead. */
const splitList = (value: string): string[] =>
  value.split(/[;|]/.test(value) ? /[;|]/ : /,(?![^(]*\))/).map(one => one.trim()).filter(Boolean)

const setField = (entry: Entry, field: keyof Entry, value: string): void => {
  const text = value.trim()
  if (text === '') return
  if (field === 'plain' || field === 'related') entry[field] = union(entry[field], splitList(text))
  else if (field === 'choices') entry.choices = union(entry.choices, text.split(';'))
  else entry[field] = text
}

/** What makes two spellings the same term: case, hyphens, punctuation and a plural s. */
export const termKey = (term: string): string =>
  term.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ').replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim()
    .split(' ').map(w => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w)).join(' ')

const union = (a: readonly string[], b: readonly string[]): string[] => {
  const seen = new Map<string, string>()
  for (const one of [...a, ...b]) {
    const key = one.toLowerCase().trim()
    if (key !== '' && !seen.has(key)) seen.set(key, one.trim())
  }
  return [...seen.values()]
}

export const domainName = (raw: string): string =>
  raw.toLowerCase().replace(/\.[a-z]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

// ---- the glossary's own format ----

const HEADING = /^##\s+(.+?)\s*$/
const FIELD_LINE = /^\s*[-*]\s*\*{0,2}([A-Za-z][A-Za-z -]*?)\*{0,2}\s*:\*{0,2}\s*(.*)$/

export const parseGlossary = (text: string): Entry[] => {
  const entries: Entry[] = []
  let entry: Entry | undefined
  for (const line of text.split(/\r?\n/)) {
    const heading = HEADING.exec(line)
    if (heading?.[1]) {
      entry = blank(heading[1])
      entries.push(entry)
      continue
    }
    const field = FIELD_LINE.exec(line)
    const name = field?.[1] ? fieldOf(field[1]) : undefined
    if (entry && name && name !== 'term') setField(entry, name, field?.[2] ?? '')
  }
  return entries
}

export const renderEntry = (entry: Entry): string =>
  [
    `## ${entry.term}`,
    `- Plain: ${entry.plain.join('; ')}`,
    `- Definition: ${entry.definition}`,
    // Empty lines invite the person to fill them in; a broad goal needs only its choices.
    ...(entry.choices.length > 0
      ? [entry.example && `- Example: ${entry.example}`, entry.related.length > 0 && `- Related: ${entry.related.join('; ')}`,
        `- Could mean: ${entry.choices.join('; ')}`].filter(line => typeof line === 'string' && line !== '')
      : [`- Example: ${entry.example}`, `- Related: ${entry.related.join('; ')}`]),
  ].map(line => String(line).trimEnd()).join('\n')

// ---- importing other people's lists ----

export const parseCsv = (text: string): string[][] => {
  const first = text.split(/\r?\n/, 1)[0] ?? ''
  const separator = first.includes('\t') ? '\t' : !first.includes(',') && first.includes(';') ? ';' : ','
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let isQuoted = false
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i]
    if (isQuoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i += 1 }
      else if (c === '"') isQuoted = false
      else cell += c
    } else if (c === '"' && cell.trim() === '') { isQuoted = true; cell = '' }
    else if (c === separator) { row.push(cell); cell = '' }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = '' }
    else if (c !== '\r') cell += c
  }
  row.push(cell)
  rows.push(row)
  return rows.map(r => r.map(x => x.trim())).filter(r => r.some(x => x !== ''))
}

const fromTable = (rows: string[][]): Entry[] => {
  const header = rows[0]?.map(fieldOf) ?? []
  const hasHeader = header.includes('term')
  const columns: (keyof Entry | undefined)[] = hasHeader ? header : ['term', 'definition']
  return rows.slice(hasHeader ? 1 : 0).flatMap(row => {
    const term = row[columns.indexOf('term')]?.trim()
    if (!term) return []
    const entry = blank(term)
    row.forEach((value, i) => {
      const field = columns[i]
      if (field && field !== 'term') setField(entry, field, value)
    })
    return [entry]
  })
}

/** `term`, `term: meaning`, `term - meaning`, `term<tab>meaning`; bullets and bold allowed. */
const fromLine = (line: string): Entry | undefined => {
  const clean = line.replace(/^\s*(?:[-*+•]|\d+[.)])\s+/, '').replace(/\*\*|__|`/g, '').trim()
  if (clean === '' || /^(#|\/\/|---+$)/.test(clean)) return undefined
  const split = /^(.{1,80}?)(?:\t+|\s*:\s+|\s+[-–—=]\s+)(.+)$/.exec(clean)
  const entry = blank(split?.[1] ?? clean)
  if (split?.[2]) entry.definition = split[2].trim()
  return entry.term.length <= 80 && entry.term.split(/\s+/).length <= 8 ? entry : undefined
}

export const parseImport = (text: string, extension: string): Entry[] => {
  const body = text.replace(/^\uFEFF/, '')
  if (extension === 'csv') return fromTable(parseCsv(body))
  const lines = body.split(/\r?\n/)
  if (extension === 'md') {
    const own = parseGlossary(body)
    if (own.some(e => e.definition !== '' || e.plain.length > 0)) return own
    const table = lines.filter(line => /^\s*\|.*\|\s*$/.test(line))
      .map(line => line.trim().slice(1, -1).split('|').map(cell => cell.replace(/\*\*|`/g, '').trim()))
      .filter(row => !row.every(cell => /^:?-+:?$/.test(cell)))
    if (table.length > 1) return fromTable(table)
    return lines.filter(line => /^\s*(?:[-*+]|\d+[.)])\s+/.test(line)).flatMap(line => fromLine(line) ?? [])
  }
  return lines.flatMap(line => fromLine(line) ?? [])
}

// ---- merging ----

/** What the person already wrote wins; the incoming entry only fills gaps and adds meanings. */
export const mergeEntry = (mine: Entry, theirs: Entry): Entry => ({
  term: mine.term,
  plain: union(mine.plain, theirs.plain),
  definition: mine.definition || theirs.definition,
  example: mine.example || theirs.example,
  related: union(mine.related, theirs.related),
  choices: mine.choices.length > 0 ? mine.choices : theirs.choices,
})

/** Merges into a glossary file's text. Entries that do not change keep their exact text. */
export const mergeInto = (
  text: string, domain: string, incoming: readonly Entry[],
): { text: string; report: MergeReport } => {
  const start = text.trim() === '' ? `# ${domain}\n` : text
  const pieces = start.split(/^(?=##\s)/m)
  const intro = pieces[0]?.startsWith('## ') ? '' : (pieces.shift() ?? '')
  const order: string[] = []
  const blocks = new Map<string, { entry: Entry; raw: string | undefined }>()
  const report: MergeReport = { added: [], merged: [], unchanged: 0, conflicts: [] }

  const take = (entry: Entry, raw: string | undefined): void => {
    const key = termKey(entry.term)
    const held = blocks.get(key)
    if (key === '') return
    if (!held) {
      order.push(key)
      blocks.set(key, { entry, raw })
      if (raw === undefined) report.added.push(entry.term)
      return
    }
    const entryNow = mergeEntry(held.entry, entry)
    if (held.entry.definition && entry.definition && held.entry.definition !== entry.definition) {
      report.conflicts.push(held.entry.term)
    }
    if (JSON.stringify(entryNow) === JSON.stringify(held.entry) && raw === undefined) {
      report.unchanged += 1
      return
    }
    const wasNew = held.raw === undefined && report.added.includes(held.entry.term)
    if (!wasNew && !report.merged.includes(held.entry.term)) report.merged.push(held.entry.term)
    // Lines that are not fields (the person's own notes) stay with the entry.
    const notes = [held.raw, raw].flatMap(block => (block ?? '').split(/\r?\n/).slice(1)
      .filter(line => line.trim() !== '' && !fieldOf(FIELD_LINE.exec(line)?.[1] ?? '')))
    blocks.set(key, { entry: entryNow, raw: [renderEntry(entryNow), ...notes].join('\n') })
  }

  for (const raw of pieces) {
    const [entry] = parseGlossary(raw)
    if (entry) take(entry, raw)
  }
  for (const entry of incoming) take(entry, undefined)

  const body = order.map(key => {
    const { entry, raw } = blocks.get(key) as { entry: Entry; raw: string | undefined }
    return (raw ?? renderEntry(entry)).trimEnd()
  })
  return { text: [intro.trimEnd(), ...body].filter(Boolean).join('\n\n') + '\n', report }
}

// ---- what the model reads ----

/** One compact line per entry. The model chooses among these by meaning. */
export const indexLine = (entry: Entry): string => {
  const plain = entry.plain.length > 0 ? ` | means: ${entry.plain.join('; ')}` : ''
  const definition = entry.definition ? ` | ${entry.definition}` : ''
  const choices = entry.choices.length > 0 ? ` | could mean: ${entry.choices.join('; ')}` : ''
  return `- ${entry.term}${plain}${definition}${choices}`
}

export const isBroad = (entry: Entry): boolean => entry.choices.length > 0

/** The entries that pass `keep`, one line each, under their domain. */
export const renderBy = (
  glossaries: readonly Glossary[], line: (entry: Entry) => string, keep: (entry: Entry) => boolean = () => true,
): string =>
  glossaries.map(g => ({ domain: g.domain, entries: g.entries.filter(keep) })).filter(g => g.entries.length > 0)
    .map(g => `[${g.domain}]\n${g.entries.map(line).join('\n')}`).join('\n\n')

export const renderIndex = (glossaries: readonly Glossary[]): string => renderBy(glossaries, indexLine, e => !isBroad(e))
export const renderBroad = (glossaries: readonly Glossary[]): string => renderBy(glossaries, indexLine, isBroad)
