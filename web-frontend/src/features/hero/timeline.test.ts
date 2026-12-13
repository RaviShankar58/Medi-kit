import { describe, expect, it } from 'vitest'

import { whatsappDemo } from '@/data/hero'
import { kitTiers } from '@/data/kits'

import { beatDuration, demoStateAt, flattenFlow, isTapOn } from './timeline'
import type { DemoBeat, DemoFlow } from './types'

const sheet = {
  title: 'Our kits',
  options: [{ id: 'a', title: 'Kit A', detail: 'from ₹1' }],
}

const beats: DemoBeat[] = [
  { kind: 'type', text: 'Hi' },
  { kind: 'tap', target: { on: 'send' } },
  { kind: 'send' },
  { kind: 'bot-typing' },
  { kind: 'bot', message: { kind: 'text', text: 'Pick one', listButton: 'View kits' } },
  { kind: 'sheet', sheet },
  { kind: 'select', optionId: 'a' },
  { kind: 'reply', text: 'Kit A' },
]

describe('demoStateAt', () => {
  it('types into the message box, then sends it as the person’s message', () => {
    expect(demoStateAt(beats, 0)).toMatchObject({ composer: 'Hi', composerTyping: true })
    expect(demoStateAt(beats, 1)).toMatchObject({
      composer: 'Hi',
      composerTyping: false,
      tap: { on: 'send' },
    })
    const sent = demoStateAt(beats, 2)
    expect(sent.composer).toBe('')
    expect(sent.tap).toBeNull()
    expect(sent.messages).toEqual([{ id: 'm2', from: 'user', text: 'Hi' }])
  })

  it('shows the typing dots until the bot’s message arrives', () => {
    expect(demoStateAt(beats, 3).botTyping).toBe(true)
    const replied = demoStateAt(beats, 4)
    expect(replied.botTyping).toBe(false)
    expect(replied.messages.at(-1)).toMatchObject({ from: 'bot' })
  })

  it('opens the list sheet, selects a row and closes the sheet on reply', () => {
    expect(demoStateAt(beats, 5)).toMatchObject({ sheet, selectedOption: null })
    expect(demoStateAt(beats, 6).selectedOption).toBe('a')
    const replied = demoStateAt(beats, 7)
    expect(replied.sheet).toBeNull()
    expect(replied.messages.at(-1)).toEqual({ id: 'm7', from: 'user', text: 'Kit A' })
  })

  it('starts on the camera for a QR flow and opens the chat with the kit code', () => {
    const qr: DemoBeat[] = [
      { kind: 'scan' },
      { kind: 'scan-found' },
      { kind: 'open-chat', prefill: 'KIT-X' },
    ]
    expect(demoStateAt(qr, 0)).toMatchObject({ screen: 'scan', codeFound: false })
    expect(demoStateAt(qr, 1).codeFound).toBe(true)
    expect(demoStateAt(qr, 2)).toMatchObject({ screen: 'chat', composer: 'KIT-X' })
  })

  it('clamps an index past the end to the last beat', () => {
    expect(demoStateAt(beats, 99)).toEqual(demoStateAt(beats, beats.length - 1))
  })
})

describe('flattenFlow', () => {
  it('records each beat’s step and the last beat of every step', () => {
    const flow: DemoFlow = {
      id: 'f',
      label: 'F',
      stages: [
        { id: 'a', label: 'A', description: '', beats: beats.slice(0, 3) },
        { id: 'b', label: 'B', description: '', beats: beats.slice(3, 5) },
      ],
    }
    const flat = flattenFlow(flow)
    expect(flat.beats).toHaveLength(5)
    expect(flat.stageOfBeat).toEqual([0, 0, 0, 1, 1])
    expect(flat.stageEnds).toEqual([2, 4])
  })
})

describe('isTapOn', () => {
  it('matches buttons and rows by label or id', () => {
    expect(isTapOn({ on: 'button', label: 'OK' }, { on: 'button', label: 'OK' })).toBe(true)
    expect(isTapOn({ on: 'button', label: 'OK' }, { on: 'button', label: 'No' })).toBe(false)
    expect(isTapOn({ on: 'option', id: 'a' }, { on: 'option', id: 'b' })).toBe(false)
    expect(isTapOn(null, { on: 'send' })).toBe(false)
  })
})

describe('hero demo content', () => {
  const allBeats = whatsappDemo.flows.flatMap((flow) => flattenFlow(flow).beats)

  it('gives every beat a positive duration', () => {
    for (const beat of allBeats) expect(beatDuration(beat)).toBeGreaterThan(0)
  })

  it('only taps buttons the latest bot message actually shows', () => {
    for (const flow of whatsappDemo.flows) {
      const { beats: flowBeats } = flattenFlow(flow)
      flowBeats.forEach((beat, index) => {
        if (beat.kind !== 'tap' || beat.target.on !== 'button') return
        const latest = demoStateAt(flowBeats, index).messages.findLast((m) => m.from === 'bot')
        const message = latest?.from === 'bot' ? latest.message : undefined
        const labels =
          message?.kind === 'text'
            ? [...(message.buttons ?? []), message.listButton]
            : message && message.kind !== 'done'
              ? message.buttons
              : []
        expect(labels).toContain(beat.target.label)
      })
    }
  })

  it('only lists kits that the Kits section offers', () => {
    const sheetBeat = allBeats.find((beat) => beat.kind === 'sheet')
    const titles = sheetBeat?.kind === 'sheet' ? sheetBeat.sheet.options.map((o) => o.title) : []
    expect(titles.length).toBeGreaterThan(0)
    const kitNames = kitTiers.map((tier) => tier.name)
    for (const title of titles) expect(kitNames).toContain(title)
  })
})
