export type TechspeakMode = 'live' | 'enter' | 'manual' | 'off'

export type TechspeakChange = { from: string; to: string; isInGlossary: boolean }

/** One thing a broad wish could mean, for the person to pick. */
export type TechspeakOption = { label: string; terms: string; plain: string; isPicked: boolean }

/** A wish too broad to act on ("make it realistic"), and what it could mean. */
export type TechspeakAsk = { phrase: string; why: string; options: TechspeakOption[]; isOpen: boolean }

export type TechspeakCard = {
  phase: 'review' | 'accepted'
  source: 'live' | 'enter' | 'command'
  original: string
  rewrite: string
  domains: string[]
  changes: TechspeakChange[]
  questions: string[]
  asks: TechspeakAsk[]
}

declare module 'claude-code' {
  interface PluginState {
    techspeak: { card: Shaped<TechspeakCard | null> }
  }
}
