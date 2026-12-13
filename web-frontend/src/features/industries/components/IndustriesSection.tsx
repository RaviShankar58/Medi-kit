import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { sectionIds } from '@/config/site'
import { industriesDisclaimer, industriesIntro, industrySegments } from '@/data/industries'

import { IndustryPanel } from './IndustryPanel'

/**
 * iOS-style segmented control on top of the shadcn/Base UI tabs. The selected "thumb" is a
 * pseudo-element that fades and scales in (opacity/transform only). Base UI supplies roving
 * focus and arrow-key navigation; tabs activate on focus.
 */
const segmentTrackClass = 'glass mx-auto w-max rounded-full p-1'

/** The list itself stays transparent; the glass track around it is a plain wrapper. */
const segmentListClass =
  'flex h-auto gap-1 rounded-full bg-transparent p-0 group-data-horizontal/tabs:h-auto'

const segmentTriggerClass = [
  'relative isolate h-auto min-h-11 flex-none gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground transition-none',
  'hover:text-foreground data-active:bg-transparent data-active:text-foreground',
  'group-data-[variant=default]/tabs-list:data-active:shadow-none data-active:[&>svg]:text-primary',
  'before:absolute before:inset-0 before:-z-10 before:scale-95 before:rounded-full before:bg-white before:opacity-0 before:shadow-[0_1px_2px_0_oklch(0.25_0.03_256/0.08),0_6px_16px_-6px_oklch(0.25_0.03_256/0.25)] before:ring-1 before:ring-black/5',
  'before:transition-[opacity,scale] before:duration-300 before:ease-[var(--ease-out-soft)] data-active:before:scale-100 data-active:before:opacity-100',
].join(' ')

/** Panels share one grid cell so the outgoing and incoming panels cross-fade in place. */
const panelClass = [
  'col-start-1 row-start-1 min-w-0 transition-[opacity,translate] duration-300 ease-[var(--ease-out-soft)]',
  'data-starting-style:translate-y-2 data-starting-style:opacity-0',
  'data-[activation-direction=right]:data-starting-style:translate-x-3 data-[activation-direction=right]:data-starting-style:translate-y-0',
  'data-[activation-direction=left]:data-starting-style:-translate-x-3 data-[activation-direction=left]:data-starting-style:translate-y-0',
  'data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-150',
].join(' ')

/** Industries (PRD FR-I1–I5): one panel template, five segments. */
export function IndustriesSection() {
  const defaultSegment = industrySegments.find((segment) => segment.focus) ?? industrySegments[0]

  return (
    <Section id={sectionIds.industries}>
      <Aurora tone="green" className="top-40 -right-40 size-[40rem]" />
      <Aurora tone="teal" className="bottom-10 -left-48 size-[38rem]" />
      <Aurora tone="coral" className="top-1/2 left-1/3 size-[26rem]" />

      <SectionHeader
        sectionId={sectionIds.industries}
        eyebrow={industriesIntro.eyebrow}
        title={industriesIntro.title}
        description={industriesIntro.description}
      />

      <Reveal className="mt-10 md:mt-12">
        <Tabs defaultValue={defaultSegment?.id} className="gap-2">
          {/* Scrolls sideways, bleeding to the page edge, until xl: the five tabs are about
              1,000px wide, more than the container at 1024px. The bottom padding leaves room
              for the track's shadow inside the scroll box. */}
          <div className="-mx-4 no-scrollbar overflow-x-auto overscroll-x-contain px-4 pt-2 pb-5 [--scroll-fade-size:1rem] max-xl:scroll-fade-x sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 xl:mx-0 xl:px-0">
            <div className={segmentTrackClass}>
              <TabsList activateOnFocus aria-label="Industries" className={segmentListClass}>
                {industrySegments.map(({ id, label, icon: Icon }) => (
                  <TabsTrigger key={id} value={id} className={segmentTriggerClass}>
                    <Icon aria-hidden="true" />
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          <div className="grid">
            {industrySegments.map((segment) => (
              <TabsContent key={segment.id} value={segment.id} keepMounted className={panelClass}>
                <IndustryPanel segment={segment} />
              </TabsContent>
            ))}
          </div>
        </Tabs>

        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground italic">
          {industriesDisclaimer}
        </p>
      </Reveal>
    </Section>
  )
}
