import type { DemoBeat, DemoBotMessage, DemoFlow, DemoListSheet, DemoTapTarget } from './types'

/**
 * Pure timeline for the hero's WhatsApp demo. A flow is a list of beats; the screen at any
 * beat is a fold of every beat up to it, so any moment can be shown directly (for the step
 * buttons and for reduced motion) and the player only has to move an index.
 */

export type DemoChatMessage =
  { id: string; from: 'user'; text: string } | { id: string; from: 'bot'; message: DemoBotMessage }

export interface DemoScreenState {
  screen: 'scan' | 'chat'
  /** The camera has found the kit's code. */
  codeFound: boolean
  messages: readonly DemoChatMessage[]
  botTyping: boolean
  /** Text in the message box. */
  composer: string
  /** True only while the current beat is typing into the message box. */
  composerTyping: boolean
  sheet: DemoListSheet | null
  selectedOption: string | null
  /** Set only while the current beat is a tap. */
  tap: DemoTapTarget | null
}

export interface FlatFlow {
  beats: readonly DemoBeat[]
  /** Stage index of each beat. */
  stageOfBeat: readonly number[]
  /** Index of the last beat of each stage. */
  stageEnds: readonly number[]
}

export function flattenFlow(flow: DemoFlow): FlatFlow {
  const beats: DemoBeat[] = []
  const stageOfBeat: number[] = []
  const stageEnds: number[] = []
  flow.stages.forEach((stage, stageIndex) => {
    for (const beat of stage.beats) {
      beats.push(beat)
      stageOfBeat.push(stageIndex)
    }
    stageEnds.push(beats.length - 1)
  })
  return { beats, stageOfBeat, stageEnds }
}

const initialState: DemoScreenState = {
  screen: 'chat',
  codeFound: false,
  messages: [],
  botTyping: false,
  composer: '',
  composerTyping: false,
  sheet: null,
  selectedOption: null,
  tap: null,
}

function applyBeat(state: DemoScreenState, beat: DemoBeat, index: number): DemoScreenState {
  const next: DemoScreenState = { ...state, tap: null, composerTyping: false }
  switch (beat.kind) {
    case 'scan':
      return { ...next, screen: 'scan', codeFound: false }
    case 'scan-found':
      return { ...next, codeFound: true }
    case 'open-chat':
      return { ...next, screen: 'chat', composer: beat.prefill ?? '' }
    case 'type':
      return { ...next, composer: beat.text, composerTyping: true }
    case 'tap':
      return { ...next, tap: beat.target }
    case 'send':
      if (next.composer === '') return next
      return {
        ...next,
        composer: '',
        messages: [...next.messages, { id: `m${index}`, from: 'user', text: next.composer }],
      }
    case 'reply':
      return {
        ...next,
        sheet: null,
        selectedOption: null,
        messages: [...next.messages, { id: `m${index}`, from: 'user', text: beat.text }],
      }
    case 'bot-typing':
      return { ...next, botTyping: true }
    case 'bot':
      return {
        ...next,
        botTyping: false,
        messages: [...next.messages, { id: `m${index}`, from: 'bot', message: beat.message }],
      }
    case 'sheet':
      return { ...next, sheet: beat.sheet, selectedOption: null }
    case 'select':
      return { ...next, selectedOption: beat.optionId }
  }
}

/** The screen after `index` beats have played (clamped to the flow). */
export function demoStateAt(beats: readonly DemoBeat[], index: number): DemoScreenState {
  const last = Math.min(index, beats.length - 1)
  let state = initialState
  for (let i = 0; i <= last; i += 1) {
    const beat = beats[i]
    if (beat) state = applyBeat(state, beat, i)
  }
  return state
}

/** Milliseconds per character when the demo types into the message box. */
export const TYPE_MS_PER_CHAR = 55

const botReadMs: Record<DemoBotMessage['kind'], number> = {
  text: 1700,
  kit: 3000,
  summary: 2800,
  done: 4200,
}

/** How long a beat stays on screen before the next one. The last beat of a flow doubles as its hold. */
export function beatDuration(beat: DemoBeat): number {
  switch (beat.kind) {
    case 'scan':
      return 2200
    case 'scan-found':
      return 1100
    case 'open-chat':
      return 800
    case 'type':
      return beat.text.length * TYPE_MS_PER_CHAR + 450
    case 'tap':
      return 550
    case 'send':
    case 'reply':
      return 500
    case 'bot-typing':
      return 900
    case 'bot':
      return botReadMs[beat.message.kind]
    case 'sheet':
      return 1100
    case 'select':
      return 700
  }
}

/** True when `tap` points at `target`. */
export function isTapOn(tap: DemoTapTarget | null, target: DemoTapTarget): boolean {
  if (!tap || tap.on !== target.on) return false
  if (tap.on === 'button' && target.on === 'button') return tap.label === target.label
  if (tap.on === 'option' && target.on === 'option') return tap.id === target.id
  return true
}
