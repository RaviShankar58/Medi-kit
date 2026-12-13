import {
  CircleCheck,
  Clock,
  FileText,
  RefreshCw,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import type { ComplianceReportSample, ReportLineStatus } from '../types'

/** Status styling: always an icon and a text label as well as colour. */
const statusStyle: Record<ReportLineStatus, { icon: LucideIcon; className: string }> = {
  'in-date': { icon: CircleCheck, className: 'bg-success/12 text-brand-800' },
  replaced: { icon: RefreshCw, className: 'bg-secondary text-secondary-foreground' },
  expiring: { icon: Clock, className: 'bg-warning/20 text-warning-foreground' },
  'low-stock': { icon: TriangleAlert, className: 'bg-warning/20 text-warning-foreground' },
}

interface ComplianceReportPreviewProps {
  report: ComplianceReportSample
}

/** Illustrative mock of a quarterly compliance report. Sample data only, captioned as such. */
export function ComplianceReportPreview({ report }: ComplianceReportPreviewProps) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div className="rounded-2xl glass-strong p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3 border-b border-foreground/10 pb-3.5">
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-tight text-foreground">{report.title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {report.site} · {report.period}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"
          >
            <FileText className="size-4" />
          </span>
        </div>

        <dl className="grid grid-cols-3 gap-2 py-3.5">
          {report.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white/70 px-2.5 py-2 ring-1 ring-foreground/5"
            >
              <dt className="text-[0.6875rem] leading-tight text-muted-foreground">{stat.label}</dt>
              <dd className="mt-0.5 text-base font-semibold text-foreground tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
          {report.registerTitle}
        </p>
        <ul className="mt-2 divide-y divide-foreground/8">
          {report.lines.map((line) => {
            const { icon: StatusIcon, className } = statusStyle[line.status]
            return (
              <li
                key={line.batch}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{line.item}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    Batch {line.batch} · Expiry {line.expiry}
                  </p>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap',
                    className,
                  )}
                >
                  <StatusIcon aria-hidden="true" className="size-3.5" />
                  {line.statusLabel}
                </span>
              </li>
            )
          })}
        </ul>

        <p className="mt-2 border-t border-foreground/10 pt-3 text-xs text-muted-foreground">
          {report.footer}
        </p>
      </div>
      <figcaption className="text-xs text-muted-foreground italic">{report.caption}</figcaption>
    </figure>
  )
}
