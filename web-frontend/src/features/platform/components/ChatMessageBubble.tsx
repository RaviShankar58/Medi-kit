import { CircleCheck, CircleX, TriangleAlert, type LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

import type { ChatMessage, KitItemStatus } from '../types'

const statusStyle: Record<KitItemStatus, { className: string; icon: LucideIcon }> = {
  ok: { className: 'bg-success/12 text-brand-800', icon: CircleCheck },
  low: { className: 'bg-warning/25 text-warning-foreground', icon: TriangleAlert },
  out: { className: 'bg-alert/12 text-rose-800', icon: CircleX },
}

function StatusChip({ status, label }: { status: KitItemStatus; label: string }) {
  const { className, icon: Icon } = statusStyle[status]
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3" />
      {label}
    </span>
  )
}

function MessageTime({ time }: { time: string }) {
  return (
    <span
      aria-hidden="true"
      className="mt-1 block text-right text-[0.625rem] text-muted-foreground"
    >
      {time}
    </span>
  )
}

function ReplyButtons({ actions }: { actions: readonly string[] }) {
  return (
    <ul
      aria-label="Reply buttons"
      className={cn('mt-1.5 grid gap-1.5', actions.length > 1 && 'grid-cols-2')}
    >
      {actions.map((action) => (
        <li
          key={action}
          className="flex h-9 items-center justify-center rounded-xl bg-white px-2 text-center text-[0.8125rem] leading-tight font-medium text-primary shadow-sm ring-1 ring-black/5"
        >
          {action}
        </li>
      ))}
    </ul>
  )
}

const botBubble =
  'rounded-2xl rounded-bl-md bg-white px-3 py-2.5 text-[0.8125rem] leading-snug text-foreground shadow-sm ring-1 ring-black/5'

/** One message in the illustrative chat. Reply buttons are pictures of buttons, not controls. */
export function ChatMessageBubble({ message }: { message: ChatMessage }) {
  if (message.from === 'user') {
    return (
      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-brand-200 px-3 py-2 text-[0.8125rem] text-brand-950 shadow-sm">
        <span className="sr-only">You: </span>
        <span className="font-medium break-words">{message.text}</span>
        <MessageTime time={message.time} />
      </div>
    )
  }

  if (message.kind === 'dashboard') {
    return (
      <div className="w-[88%]">
        <div className={botBubble}>
          <span className="sr-only">BasicKit: </span>
          <p className="font-semibold">{message.title}</p>
          <p className="text-[0.6875rem] text-muted-foreground">{message.subtitle}</p>
          <ul className="mt-2 divide-y divide-border/70">
            {message.rows.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-2 py-1.5">
                <span className="min-w-0">{row.name}</span>
                <StatusChip status={row.status} label={row.statusLabel} />
              </li>
            ))}
          </ul>
          <MessageTime time={message.time} />
        </div>
        <ReplyButtons actions={message.actions} />
      </div>
    )
  }

  if (message.kind === 'summary') {
    return (
      <div className="w-[88%]">
        <div className={botBubble}>
          <span className="sr-only">BasicKit: </span>
          <p className="font-semibold">{message.title}</p>
          <dl className="mt-2 space-y-1">
            {message.lines.map((line) => (
              <div key={line.name} className="flex items-baseline justify-between gap-3">
                <dt className="min-w-0">
                  {line.name} <span className="text-muted-foreground">{line.quantity}</span>
                </dt>
                <dd className="tabular-nums">{line.price}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-3 border-t border-border/70 pt-1.5 font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{message.total}</dd>
            </div>
          </dl>
          <p className="mt-1.5 text-[0.6875rem] text-muted-foreground">{message.note}</p>
          <MessageTime time={message.time} />
        </div>
        <ReplyButtons actions={message.actions} />
      </div>
    )
  }

  return (
    <div className={cn('w-[88%]', botBubble)}>
      <span className="sr-only">BasicKit: </span>
      <p className="flex items-center gap-1.5 font-semibold">
        <CircleCheck aria-hidden="true" className="size-4 text-success" />
        {message.title}
      </p>
      <p className="mt-1">
        Reference{' '}
        <span className="font-mono font-semibold tracking-tight">{message.reference}</span>
      </p>
      <p className="mt-1 text-muted-foreground">{message.body}</p>
      <MessageTime time={message.time} />
    </div>
  )
}
