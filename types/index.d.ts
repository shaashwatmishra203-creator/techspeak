export type TechspeakMode = 'live' | 'enter' | 'manual' | 'off'

export type TechspeakChange = { from: string; to: string; isInGlossary: boolean }

export type TechspeakCard = {
  phase: 'review' | 'accepted'
  source: 'live' | 'enter' | 'command'
  original: string
  rewrite: string
  domains: string[]
  changes: TechspeakChange[]
  questions: string[]
}

declare module 'claude-code' {
  interface PluginState {
    techspeak: { card: Shaped<TechspeakCard | null> }
  }
}
