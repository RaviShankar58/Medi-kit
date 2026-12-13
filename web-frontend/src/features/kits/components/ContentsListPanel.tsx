import { Check, ChevronDown, Info, ListChecks } from 'lucide-react'
import { useId, useState } from 'react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { SourceNote } from '@/components/shared/SourceNote'
import { oshContentsList } from '@/data/kits'
import { cn } from '@/lib/utils'

/**
 * The OSH (Central) Rules 2026, Annexure I contents list as a glass checklist. On phones only the
 * first few items show until "Show all" is pressed; from md up the full list is always visible.
 */
export function ContentsListPanel() {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const { title, description, items, mobilePreviewCount, note, dutyNote, sources } = oshContentsList

  return (
    <GlassCard variant="strong" className="h-full">
      <div className="flex items-start gap-4">
        <IconTile icon={ListChecks} />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
            Annexure I · {items.length} items
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight md:text-xl">{title}</h3>
        </div>
      </div>

      <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>

      <ol id={listId} className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <li
            key={item}
            className={cn(
              'flex gap-3 text-sm leading-snug text-foreground/85',
              index >= mobilePreviewCount && !expanded && 'max-md:hidden',
            )}
          >
            <span
              aria-hidden="true"
              className="mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-[0_4px_10px_-4px_var(--color-brand-600)]"
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span className="min-w-0 break-words">{item}</span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((value) => !value)}
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-secondary px-4 text-sm font-medium text-secondary-foreground md:hidden"
      >
        {expanded ? 'Show fewer items' : `Show all ${items.length} items`}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 transition-transform duration-200 ease-[var(--ease-out-soft)]',
            expanded && 'rotate-180',
          )}
        />
      </button>

      <div className="mt-6 space-y-3 border-t border-foreground/10 pt-5">
        <p className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{note}</span>
        </p>
        <p className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{dutyNote}</span>
        </p>
        <SourceNote sources={sources} />
      </div>
    </GlassCard>
  )
}
