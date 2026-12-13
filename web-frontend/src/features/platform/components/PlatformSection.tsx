import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import {
  platformAccessModel,
  platformBatchTrace,
  platformChat,
  platformComingNext,
  platformIntro,
  platformLiveGroups,
} from '@/data/platform'

import { BatchTraceTable } from './BatchTraceTable'
import { ChatMockup } from './ChatMockup'
import { FeatureGroupCard } from './FeatureGroupCard'
import { StatusBadge } from './StatusBadge'

const LIVE_LABEL_ID = 'platform-live-label'
const NEXT_LABEL_ID = 'platform-next-label'

/**
 * What the platform does today (live in pilot) and what is coming next, with an illustrative
 * chat on a CSS phone. Pilot items reflect DOCs/Backend-PRD.md §2 (phases 0 to 3).
 */
export function PlatformSection() {
  return (
    <Section id={sectionIds.platform} className="overflow-x-clip">
      <Aurora tone="green" className="top-56 -left-40 size-[36rem]" />
      <Aurora tone="teal" className="top-[38%] -right-48 size-[42rem]" />
      <Aurora tone="green" className="bottom-0 left-1/3 size-[30rem]" />

      <SectionHeader
        sectionId={sectionIds.platform}
        eyebrow={platformIntro.eyebrow}
        title={platformIntro.title}
        description={platformIntro.description}
      />

      <div role="group" aria-labelledby={LIVE_LABEL_ID} className="mt-12 md:mt-16">
        <Reveal className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <StatusBadge status="live" id={LIVE_LABEL_ID} />
          <p className="text-sm text-muted-foreground">{platformIntro.liveNote}</p>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <ChatMockup content={platformChat} />
            <Reveal>
              <FeatureGroupCard
                variant="tint"
                title={platformAccessModel.title}
                features={platformAccessModel.features}
              />
            </Reveal>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            {platformLiveGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 90}>
                <FeatureGroupCard
                  title={group.title}
                  description={group.description}
                  features={group.features}
                  twoColumn
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-12">
        <Reveal role="group" aria-labelledby={NEXT_LABEL_ID} className="lg:col-span-5">
          <FeatureGroupCard
            variant="subtle"
            iconTone="neutral"
            className="border-dashed border-brand-300"
            badge={<StatusBadge status="next" id={NEXT_LABEL_ID} />}
            title={platformComingNext.title}
            features={platformComingNext.features}
            twoColumn
            listClassName="lg:grid-cols-1"
          />
        </Reveal>
        <Reveal delay={90} className="lg:col-span-7">
          <BatchTraceTable content={platformBatchTrace} className="h-full" />
        </Reveal>
      </div>
    </Section>
  )
}
