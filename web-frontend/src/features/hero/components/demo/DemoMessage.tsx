import {
  CheckCheck,
  CircleCheck,
  CircleX,
  List,
  ShieldCheck,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import { isTapOn, type DemoChatMessage } from '../../timeline'
import type { DemoBotMessage, DemoKitLevel, DemoTapTarget } from '../../types'
import { TapPulse } from './TapPulse'

const levelStyle: Record<DemoKitLevel, { icon: LucideIcon; className: string }> = {
  ok: { icon: CircleCheck, className: 'bg-success/12 text-brand-800' },
  low: { icon: TriangleAlert, className: 'bg-warning/25 text-warning-foreground' },
  out: { icon: CircleX, className: 'bg-alert/12 text-rose-800' },
}

const bubble =
  'relative rounded-xl px-2.5 pt-1.5 pb-1 text-[0.8125rem] leading-snug text-foreground shadow-[0_1px_0.5px_oklch(0_0_0/0.13)]'

function Time({ time, read = false }: { time: string; read?: boolean }) {
  return (
    <span className="float-right mt-1.5 ml-2 inline-flex translate-y-0.5 items-center gap-0.5 text-[0.625rem] text-muted-foreground">
      {time}
      {read ? <CheckCheck className="size-3.5 text-chat-link" /> : null}
    </span>
  )
}

function Buttons({ labels, tap }: { labels: readonly string[]; tap: DemoTapTarget | null }) {
  return (
    <div className="mt-0.5 grid gap-0.5">
      {labels.map((label) => {
        const tapped = isTapOn(tap, { on: 'button', label })
        return (
          <span
            key={label}
            className={cn(
              'relative flex h-8 items-center justify-center rounded-lg bg-white text-[0.8125rem] font-medium text-chat-link shadow-[0_1px_0.5px_oklch(0_0_0/0.13)] transition-colors duration-150',
              tapped && 'bg-muted',
            )}
          >
            {label}
            {tapped ? <TapPulse /> : null}
          </span>
        )
      })}
    </div>
  )
}

/** The single button of a WhatsApp list message, inside the bubble under a hairline. */
function ListButton({ label, tap }: { label: string; tap: DemoTapTarget | null }) {
  const tapped = isTapOn(tap, { on: 'button', label })
  return (
    <span
      className={cn(
        'relative -mx-2.5 mt-1 -mb-1 flex h-8 items-center justify-center gap-1.5 rounded-b-xl border-t border-black/8 font-medium text-chat-link transition-colors duration-150',
        tapped && 'bg-muted',
      )}
    >
      <List className="size-4" />
      {label}
      {tapped ? <TapPulse /> : null}
    </span>
  )
}

function BotBody({ message }: { message: DemoBotMessage }) {
  switch (message.kind) {
    case 'text':
      return <span className="whitespace-pre-line">{message.text}</span>
    case 'kit':
      return (
        <>
          <span className="block font-semibold">{message.title}</span>
          <span className="block text-[0.6875rem] text-muted-foreground">{message.subtitle}</span>
          <span className="mt-1 flex items-center gap-1 text-[0.6875rem] font-medium text-brand-700">
            <ShieldCheck className="size-3.5 shrink-0" />
            {message.access}
          </span>
          <span className="mt-1 block divide-y divide-black/6">
            {message.rows.map((row) => {
              const { icon: Icon, className } = levelStyle[row.level]
              return (
                <span key={row.name} className="flex items-center justify-between gap-2 py-1">
                  <span className="min-w-0">{row.name}</span>
                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-px text-[0.6875rem] font-semibold',
                      className,
                    )}
                  >
                    <Icon className="size-3" />
                    {row.label}
                  </span>
                </span>
              )
            })}
          </span>
        </>
      )
    case 'summary':
      return (
        <>
          <span className="block font-semibold">{message.title}</span>
          <span className="mt-1 block space-y-0.5">
            {message.lines.map((line) => (
              <span key={line.name} className="flex items-baseline justify-between gap-3">
                <span className="min-w-0">
                  {line.name} <span className="text-muted-foreground">{line.quantity}</span>
                </span>
                <span className="tabular-nums">{line.price}</span>
              </span>
            ))}
          </span>
          {message.details?.map((detail) => (
            <span key={detail} className="block text-[0.6875rem] text-muted-foreground">
              {detail}
            </span>
          ))}
          <span className="mt-1 flex items-baseline justify-between gap-3 border-t border-black/8 pt-1 font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{message.total}</span>
          </span>
          <span className="block text-[0.6875rem] text-muted-foreground">{message.note}</span>
        </>
      )
    case 'done':
      return (
        <>
          <span className="flex items-center gap-1.5 font-semibold">
            <CircleCheck className="size-4 text-success" />
            {message.title}
          </span>
          <span className="mt-0.5 block">
            Reference{' '}
            <span className="font-mono font-semibold tracking-tight">{message.reference}</span>
          </span>
          <span className="mt-0.5 block text-muted-foreground">{message.text}</span>
        </>
      )
  }
}

function buttonsOf(message: DemoBotMessage): readonly string[] {
  if (message.kind === 'text') return message.buttons ?? []
  if (message.kind === 'done') return []
  return message.buttons
}

interface DemoMessageProps {
  message: DemoChatMessage
  time: string
  /** The current tap, passed only to the latest message so older buttons never light up. */
  tap: DemoTapTarget | null
}

/** One message in the demo chat. Purely visual: the phone around it is hidden from assistive tech. */
export function DemoMessage({ message, time, tap }: DemoMessageProps) {
  if (message.from === 'user') {
    return (
      <div className="flex justify-end pl-10 motion-safe:animate-chat-pop">
        <div className={cn(bubble, 'rounded-tr-sm bg-chat-outgoing')}>
          <span className="break-words">{message.text}</span>
          <Time time={time} read />
        </div>
      </div>
    )
  }

  const buttons = buttonsOf(message.message)
  const listButton = message.message.kind === 'text' ? message.message.listButton : undefined
  return (
    <div className="w-[86%] motion-safe:animate-chat-pop">
      <div className={cn(bubble, 'rounded-tl-sm bg-white')}>
        <BotBody message={message.message} />
        <Time time={time} />
        <span className="clear-both block" />
        {listButton ? <ListButton label={listButton} tap={tap} /> : null}
      </div>
      {buttons.length > 0 ? <Buttons labels={buttons} tap={tap} /> : null}
    </div>
  )
}

/** Three bouncing dots while the bot "types". */
export function DemoTypingBubble() {
  return (
    <div className="w-fit motion-safe:animate-chat-pop">
      <div className={cn(bubble, 'flex gap-1 rounded-tl-sm bg-white px-3 py-2.5')}>
        {[0, 160, 320].map((delay) => (
          <span
            key={delay}
            className="size-1.5 rounded-full bg-muted-foreground motion-safe:animate-typing-dot"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
