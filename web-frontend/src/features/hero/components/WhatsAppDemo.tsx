import { Pause, Play } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { buttonVariants } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

import { useDemoPlayer } from '../hooks/useDemoPlayer'
import type { WhatsAppDemoContent } from '../types'
import { DemoPhone } from './demo/DemoPhone'
import { DemoSteps } from './demo/DemoSteps'

interface WhatsAppDemoProps {
  content: WhatsAppDemoContent
  className?: string
}

/**
 * Hero visual: a phone that plays how customers use BasicKit on WhatsApp, as two flows
 * (order a new kit; scan a kit's QR and order a refill). Captioned as illustrative.
 *
 * Accessibility: the phone is decorative; the tabs, the step buttons and the current step's
 * text carry the same story. Autoplay waits for hydration, pauses off screen and in hidden
 * tabs, never starts for reduced motion, and has a pause button (WCAG 2.2.2).
 */
export function WhatsAppDemo({ content, className }: WhatsAppDemoProps) {
  const {
    rootRef,
    flowIndex,
    stageIndex,
    screen,
    playing,
    animate,
    selectFlow,
    goToStage,
    togglePlaying,
  } = useDemoPlayer(content.flows)
  const activeFlow = content.flows[flowIndex]
  const captionId = 'hero-demo-caption'

  return (
    <div ref={rootRef} className={cn('relative mx-auto w-full max-w-[28rem]', className)}>
      <Aurora tone="green" className="-top-16 -right-24 size-[28rem]" />
      <Aurora tone="teal" className="-bottom-20 -left-24 size-[26rem]" />
      <Aurora tone="amber" className="top-1/3 -right-8 size-[14rem]" />

      <figure aria-labelledby={captionId} className="relative">
        <Tabs
          value={activeFlow?.id}
          onValueChange={(value) => {
            const index = content.flows.findIndex((flow) => flow.id === value)
            if (index >= 0) selectFlow(index)
          }}
          className="items-center gap-4"
        >
          <div className="flex items-center gap-2">
            <TabsList
              aria-label={content.flowsLabel}
              className="h-10 gap-0.5 rounded-full glass-subtle p-1 group-data-horizontal/tabs:h-10"
            >
              {content.flows.map((flow) => (
                <TabsTrigger
                  key={flow.id}
                  value={flow.id}
                  className="h-8 rounded-full px-3.5 text-[0.8125rem] data-active:bg-white data-active:text-foreground data-active:shadow-sm"
                >
                  {flow.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <button
              type="button"
              onClick={togglePlaying}
              aria-label={playing ? 'Pause the demo' : 'Play the demo'}
              className={cn(buttonVariants({ variant: 'glass', size: 'icon' }), 'size-10')}
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
          </div>

          {content.flows.map((flow) => (
            <TabsContent key={flow.id} value={flow.id} className="w-full">
              <div className="relative mx-auto w-fit">
                <DemoPhone
                  screen={screen}
                  contactName={content.contactName}
                  contactStatus={content.contactStatus}
                  animate={animate}
                />
              </div>

              <DemoSteps stages={flow.stages} current={stageIndex} onSelect={goToStage} />
            </TabsContent>
          ))}
        </Tabs>

        <figcaption id={captionId} className="mt-1 text-center text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{content.caption}</span>{' '}
          {content.captionDetail}
        </figcaption>
      </figure>
    </div>
  )
}
