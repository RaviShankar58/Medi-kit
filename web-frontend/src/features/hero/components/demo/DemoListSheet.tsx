import { SendHorizontal, X } from 'lucide-react'

import { cn } from '@/lib/utils'

import { isTapOn } from '../../timeline'
import type { DemoListSheet as DemoListSheetContent, DemoTapTarget } from '../../types'
import { TapPulse } from './TapPulse'

interface DemoListSheetProps {
  sheet: DemoListSheetContent
  selected: string | null
  tap: DemoTapTarget | null
}

/** The bottom sheet a WhatsApp list message opens: one radio row per option and a send button. */
export function DemoListSheet({ sheet, selected, tap }: DemoListSheetProps) {
  const actionTapped = isTapOn(tap, { on: 'sheet-action' })

  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-end bg-black/30 motion-safe:animate-fade-in motion-safe:[animation-duration:250ms]">
      <div className="rounded-t-2xl bg-white pb-3 shadow-2xl motion-safe:animate-sheet-up">
        <span className="mx-auto mt-2 block h-1 w-9 rounded-full bg-black/15" />
        <div className="relative flex items-center justify-center px-4 pt-2 pb-2.5">
          <X className="absolute left-4 size-4 text-muted-foreground" />
          <span className="text-sm font-semibold text-foreground">{sheet.title}</span>
        </div>
        <ul className="border-t border-black/6">
          {sheet.options.map((option) => {
            const isSelected = selected === option.id
            const tapped = isTapOn(tap, { on: 'option', id: option.id })
            return (
              <li
                key={option.id}
                className={cn(
                  'relative flex items-center gap-3 border-b border-black/6 px-4 py-2.5 transition-colors duration-150',
                  tapped && 'bg-muted',
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.8125rem] font-medium text-foreground">
                    {option.title}
                  </span>
                  <span className="block text-[0.6875rem] text-muted-foreground">
                    {option.detail}
                  </span>
                </span>
                <span
                  className={cn(
                    'flex size-[1.125rem] shrink-0 items-center justify-center rounded-full ring-2 transition-colors duration-150',
                    isSelected ? 'ring-brand-600' : 'ring-black/20',
                  )}
                >
                  {isSelected ? <span className="size-2.5 rounded-full bg-brand-600" /> : null}
                </span>
                {tapped ? <TapPulse /> : null}
              </li>
            )
          })}
        </ul>
        <div className="flex justify-end px-4 pt-3">
          <span
            className={cn(
              'relative flex size-10 items-center justify-center rounded-full text-white shadow-md transition-[background-color,transform] duration-150',
              selected ? 'bg-brand-600' : 'bg-brand-600/40',
              actionTapped && 'scale-90 bg-brand-700',
            )}
          >
            <SendHorizontal className="size-4" />
            {actionTapped ? <TapPulse /> : null}
          </span>
        </div>
      </div>
    </div>
  )
}
