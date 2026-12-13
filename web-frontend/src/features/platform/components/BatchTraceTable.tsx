import { Barcode } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { cn } from '@/lib/utils'

import type { BatchTraceContent } from '../types'

interface BatchTraceTableProps {
  content: BatchTraceContent
  className?: string
}

const headerCell = 'px-2 py-2.5 sm:px-3 text-[0.6875rem] font-semibold tracking-wide uppercase'
const bodyCell = 'px-2 py-2.5 align-top sm:px-3'

/** Small glass table showing what the stock ledger records. Sample data, captioned as such. */
export function BatchTraceTable({ content, className }: BatchTraceTableProps) {
  const headingId = 'platform-batch-title'

  return (
    <GlassCard variant="strong" className={cn('flex flex-col gap-5', className)}>
      <div className="flex items-start gap-4">
        <IconTile icon={Barcode} size="md" />
        <div className="min-w-0">
          <h3 id={headingId} className="text-lg font-semibold tracking-tight md:text-xl">
            {content.title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {content.description}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white/70 ring-1 ring-border/70">
        <table aria-labelledby={headingId} className="w-full text-left text-xs sm:text-sm">
          <caption className="caption-bottom border-t border-border/70 px-3 py-2.5 text-left text-xs text-muted-foreground">
            {content.caption}
          </caption>
          <thead className="text-muted-foreground">
            <tr className="border-b border-border/70">
              <th scope="col" className={headerCell}>
                Item
              </th>
              <th scope="col" className={headerCell}>
                Batch
              </th>
              <th scope="col" className={headerCell}>
                Expiry
              </th>
              <th scope="col" className={headerCell}>
                Location
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {content.rows.map((row) => (
              <tr key={row.id}>
                <th scope="row" className={cn(bodyCell, 'font-medium text-foreground')}>
                  {row.item}
                </th>
                <td className={cn(bodyCell, 'font-mono whitespace-nowrap text-foreground')}>
                  {row.batch}
                </td>
                <td className={cn(bodyCell, 'whitespace-nowrap text-foreground')}>{row.expiry}</td>
                <td className={cn(bodyCell, '[overflow-wrap:anywhere] text-muted-foreground')}>
                  {row.location}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  )
}
