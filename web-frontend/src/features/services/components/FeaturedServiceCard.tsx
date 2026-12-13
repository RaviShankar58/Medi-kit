import { Check } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'

import type { ComplianceReportSample, ServiceItem } from '../types'

import { ComplianceReportPreview } from './ComplianceReportPreview'

interface FeaturedServiceCardProps {
  service: ServiceItem
  report: ComplianceReportSample
}

/** The large bento tile: the service story beside an illustrative report preview. */
export function FeaturedServiceCard({ service, report }: FeaturedServiceCardProps) {
  return (
    <GlassCard variant="tint" className="@container h-full lg:p-8">
      <div className="grid h-full gap-7 @xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @xl:items-center">
        <div>
          <IconTile icon={service.icon} size="lg" />
          <h3 className="mt-5 text-xl font-semibold tracking-tight md:text-2xl">{service.title}</h3>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {service.summary}
          </p>
          <ul className="mt-5 space-y-2.5">
            {service.points.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 text-[0.9375rem] leading-snug text-foreground/85"
              >
                <Check
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                {point}
              </li>
            ))}
          </ul>
          {service.quote ? (
            <p className="mt-6 border-l-2 border-brand-400 pl-4 text-[0.9375rem] font-medium text-brand-800">
              {service.quote}
            </p>
          ) : null}
        </div>
        <ComplianceReportPreview report={report} />
      </div>
    </GlassCard>
  )
}
