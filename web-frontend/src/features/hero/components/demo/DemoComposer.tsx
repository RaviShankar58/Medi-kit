import { Camera, Mic, Plus, SendHorizontal } from 'lucide-react'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

import { TYPE_MS_PER_CHAR } from '../../timeline'
import { TapPulse } from './TapPulse'

interface DemoComposerProps {
  text: string
  /** Type `text` out one character at a time. */
  typing: boolean
  sendTapped: boolean
}

/** Types `text` out one character at a time, with a caret. Remount (key) to restart. */
function TypedText({ text }: { text: string }) {
  const [length, setLength] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLength((current) => (current < text.length ? current + 1 : current))
    }, TYPE_MS_PER_CHAR)
    return () => window.clearInterval(timer)
  }, [text])

  return (
    <>
      {text.slice(0, length)}
      <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-chat-link motion-safe:animate-caret" />
    </>
  )
}

/** The message box. Mic when empty, send arrow once there is text, as in WhatsApp. */
export function DemoComposer({ text, typing, sendTapped }: DemoComposerProps) {
  const hasText = text !== ''

  return (
    <div className="flex items-end gap-1.5 bg-chat-wallpaper px-2 pt-1.5 pb-2">
      <div className="flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-[1.125rem] bg-white px-3 py-1.5 shadow-sm ring-1 ring-black/5">
        <Plus className="size-4 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 text-[0.8125rem] leading-snug break-words">
          {hasText ? (
            <span className="text-foreground">
              {typing ? <TypedText key={text} text={text} /> : text}
            </span>
          ) : (
            <span className="text-muted-foreground">Message</span>
          )}
        </span>
        {hasText ? null : <Camera className="size-4 shrink-0 text-muted-foreground" />}
      </div>
      <span
        className={cn(
          'relative flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition-transform duration-150',
          sendTapped && 'scale-90 bg-brand-700',
        )}
      >
        {hasText ? <SendHorizontal className="size-4" /> : <Mic className="size-4" />}
        {sendTapped ? <TapPulse /> : null}
      </span>
    </div>
  )
}
