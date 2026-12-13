import { Clock } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: 'live' | 'next'
  /** Lets a group use the badge text as its accessible name (aria-labelledby). */
  id?: string
  className?: string
}

/** "Live in pilot" (built and running) or "Coming next" (not built yet). Text, never colour alone. */
export function StatusBadge({ status, id, className }: StatusBadgeProps) {
  if (status === 'live') {
    return (
      <Badge
        id={id}
        className={cn(
          'h-7 gap-2 bg-brand-100 px-3 text-[0.8125rem] font-semibold text-brand-800 ring-1 ring-brand-200',
          className,
        )}
      >
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success" />
          <span className="relative size-2 rounded-full bg-success" />
        </span>
        Live in pilot
      </Badge>
    )
  }

  return (
    <Badge
      id={id}
      variant="outline"
      className={cn(
        'h-7 gap-1.5 border-brand-300 bg-white/70 px-3 text-[0.8125rem] font-semibold text-foreground',
        className,
      )}
    >
      <Clock aria-hidden="true" />
      Coming next
    </Badge>
  )
}
