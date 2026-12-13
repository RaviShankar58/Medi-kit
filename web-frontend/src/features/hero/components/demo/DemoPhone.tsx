import { BatteryFull, ChevronLeft, Phone, Signal, Video, Wifi } from 'lucide-react'

import { cn } from '@/lib/utils'

import { isTapOn, type DemoScreenState } from '../../timeline'
import { DemoComposer } from './DemoComposer'
import { DemoListSheet } from './DemoListSheet'
import { DemoMessage, DemoTypingBubble } from './DemoMessage'
import { DemoScanScreen } from './DemoScanScreen'

/** Static clock times so the markup is the same on the server and the client. */
function messageTime(index: number): string {
  return `10:${String(2 + Math.floor(index / 3)).padStart(2, '0')}`
}

function StatusBar({ dark }: { dark: boolean }) {
  return (
    <div
      className={cn(
        'relative z-10 flex h-9 shrink-0 items-center justify-between px-6 pt-1 text-[0.6875rem] font-semibold',
        dark ? 'bg-transparent text-white' : 'bg-white text-foreground',
      )}
    >
      <span>9:41</span>
      <span className="absolute top-2 left-1/2 h-5 w-[4.25rem] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1">
        <Signal className="size-3" />
        <Wifi className="size-3" />
        <BatteryFull className="size-3.5" />
      </span>
    </div>
  )
}

function ChatHeader({ name, status }: { name: string; status: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-black/6 bg-white px-2 pb-2">
      <ChevronLeft className="size-5 text-chat-link" />
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary">
        <svg viewBox="0 0 24 24" className="size-4 fill-white">
          <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.8125rem] leading-tight font-semibold text-foreground">
          {name}
        </span>
        <span className="block text-[0.625rem] text-muted-foreground">{status}</span>
      </span>
      <Video className="size-[1.125rem] text-chat-link" />
      <Phone className="mr-1 ml-2 size-4 text-chat-link" />
    </div>
  )
}

interface DemoPhoneProps {
  screen: DemoScreenState
  contactName: string
  contactStatus: string
  /** Animate typing in the message box (off for reduced motion). */
  animate: boolean
}

/**
 * A phone drawn in HTML/CSS playing one moment of the demo. Entirely decorative
 * (`aria-hidden`): the step list beside it carries the same story for assistive tech.
 */
export function DemoPhone({ screen, contactName, contactStatus, animate }: DemoPhoneProps) {
  const lastIndex = screen.messages.length - 1
  const onScan = screen.screen === 'scan'

  return (
    <div
      aria-hidden="true"
      className="mx-auto w-[17.5rem] rounded-[2.75rem] bg-brand-950 p-2 shadow-[0_40px_80px_-32px_var(--color-brand-900)] ring-1 ring-brand-900/40 select-none"
    >
      <div
        className={cn(
          'relative flex h-[33rem] flex-col overflow-hidden rounded-[2.25rem]',
          onScan ? 'bg-[oklch(0.2_0.02_80)]' : 'bg-chat-wallpaper',
        )}
      >
        <StatusBar dark={onScan} />

        {onScan ? (
          <div className="absolute inset-0">
            <DemoScanScreen
              codeFound={screen.codeFound}
              bannerTapped={isTapOn(screen.tap, { on: 'scan-banner' })}
              contactName={contactName}
            />
          </div>
        ) : (
          <div className="relative flex min-h-0 flex-1 flex-col">
            <ChatHeader name={contactName} status={contactStatus} />

            <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_1.5rem)] px-2.5 pt-2 pb-1">
              {screen.messages.map((message, index) => (
                <DemoMessage
                  key={message.id}
                  message={message}
                  time={messageTime(index)}
                  tap={index === lastIndex ? screen.tap : null}
                />
              ))}
              {screen.botTyping ? <DemoTypingBubble /> : null}
            </div>

            <DemoComposer
              text={screen.composer}
              typing={screen.composerTyping && animate}
              sendTapped={isTapOn(screen.tap, { on: 'send' })}
            />
            <span className="mx-auto mb-1.5 block h-1 w-24 shrink-0 rounded-full bg-foreground/70" />

            {screen.sheet ? (
              <DemoListSheet
                sheet={screen.sheet}
                selected={screen.selectedOption}
                tap={screen.tap}
              />
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
