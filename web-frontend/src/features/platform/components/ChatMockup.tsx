import {
  BatteryFull,
  ChevronLeft,
  EllipsisVertical,
  SendHorizontal,
  Signal,
  Wifi,
} from 'lucide-react'

import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

import type { ChatMockupContent } from '../types'
import { ChatMessageBubble } from './ChatMessageBubble'

/** Delay between messages appearing; kept within the 60–90 ms stagger so content is not held back. */
const MESSAGE_STAGGER_MS = 90

interface ChatMockupProps {
  content: ChatMockupContent
  className?: string
}

/**
 * A phone drawn in CSS showing an illustrative kit conversation. Generic chat styling only:
 * no WhatsApp logo or trademark UI. The avatar is a plain white cross on green.
 */
export function ChatMockup({ content, className }: ChatMockupProps) {
  const captionId = 'platform-chat-caption'

  return (
    <figure aria-labelledby={captionId} className={cn('mx-auto w-full max-w-[20rem]', className)}>
      <div className="rounded-[2.75rem] bg-brand-950 p-2 shadow-[0_40px_80px_-32px_var(--color-brand-900)] ring-1 ring-brand-900/40">
        <div className="overflow-hidden rounded-[2.25rem] bg-white">
          {/* Status bar and camera cut-out */}
          <div
            aria-hidden="true"
            className="relative flex h-10 items-center justify-between px-7 pt-1 text-[0.6875rem] font-semibold text-foreground"
          >
            <span>9:41</span>
            <span className="absolute top-2.5 left-1/2 h-5 w-[4.5rem] -translate-x-1/2 rounded-full bg-brand-950" />
            <span className="flex items-center gap-1">
              <Signal className="size-3" />
              <Wifi className="size-3" />
              <BatteryFull className="size-3.5" />
            </span>
          </div>

          {/* Chat header */}
          <div className="flex items-center gap-2.5 border-b border-border/70 px-3 py-2.5">
            <ChevronLeft aria-hidden="true" className="size-5 text-primary" />
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary"
            >
              <svg viewBox="0 0 24 24" className="size-4 fill-white">
                <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-tight font-semibold text-foreground">
                {content.contactName}
              </p>
              <p className="text-[0.6875rem] text-muted-foreground">{content.contactStatus}</p>
            </div>
            <EllipsisVertical aria-hidden="true" className="size-4 text-muted-foreground" />
          </div>

          {/* Conversation */}
          <ol
            aria-label="Messages"
            className="flex flex-col gap-2.5 bg-brand-50 bg-[radial-gradient(var(--color-brand-100)_1px,transparent_1px)] bg-size-[14px_14px] px-3 py-4"
          >
            {content.messages.map((message, index) => (
              <Reveal
                as="li"
                key={message.id}
                delay={index * MESSAGE_STAGGER_MS}
                className={cn('flex', message.from === 'user' ? 'justify-end' : 'justify-start')}
              >
                <ChatMessageBubble message={message} />
              </Reveal>
            ))}
          </ol>

          {/* Composer and home indicator */}
          <div aria-hidden="true" className="border-t border-border/70 px-3 pt-2.5 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 flex-1 items-center rounded-full bg-muted px-4 text-xs text-muted-foreground">
                Message
              </span>
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <SendHorizontal className="size-4" />
              </span>
            </div>
            <span className="mx-auto mt-2.5 block h-1 w-24 rounded-full bg-foreground/70" />
          </div>
        </div>
      </div>

      <figcaption id={captionId} className="mt-4 text-center text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">{content.caption}</span>{' '}
        {content.captionDetail}
      </figcaption>
    </figure>
  )
}
