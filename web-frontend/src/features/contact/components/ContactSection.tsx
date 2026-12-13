import { Info } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { IconTile } from '@/components/shared/IconTile'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import {
  contactChannels,
  contactDetails,
  contactIntro,
  contactQuickLinks,
  noFormNote,
} from '@/data/contact'

import { ContactActionCard } from './ContactActionCard'
import { ContactQuickLinkList } from './ContactQuickLinkList'

/**
 * Final call to action: a deep-green panel that sits on the boundary with the dark footer.
 * No form and no backend: WhatsApp, phone and email links with pre-filled messages.
 */
export function ContactSection() {
  return (
    <Section id={sectionIds.contact} className="pb-14 md:pb-20">
      <Aurora tone="green" className="-top-16 left-1/2 size-[42rem] -translate-x-1/2" />
      <Aurora tone="teal" className="top-1/4 -left-48 size-[30rem]" />
      {/* Dark band (painted over the glows) that continues into the footer, so the panel
          straddles the page and the footer. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-brand-950" />

      <div className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-br from-brand-800 via-brand-900 to-brand-950 px-5 py-10 text-white shadow-2xl ring-1 shadow-brand-950/40 ring-white/10 sm:px-8 md:rounded-[2.5rem] md:px-12 md:py-14 lg:px-14">
        <Aurora tone="green" className="-top-48 -right-32 size-[36rem] opacity-40" />
        <Aurora tone="teal" className="-bottom-56 -left-40 size-[34rem] opacity-25" />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <SectionHeader
              sectionId={sectionIds.contact}
              eyebrow={contactIntro.eyebrow}
              title={contactIntro.title}
              description={contactIntro.description}
              tone="inverted"
            />

            <Reveal delay={60}>
              <dl className="flex flex-col gap-4">
                {/* dt/dd must be direct children of the dl's div, so the icon sits inside the dt. */}
                {contactDetails.map((detail) => (
                  <div key={detail.id} className="relative min-h-9 pl-12">
                    <dt className="text-sm font-semibold text-white">
                      <IconTile
                        icon={detail.icon}
                        size="sm"
                        tone="inverted"
                        className="absolute top-0 left-0"
                      />
                      {detail.label}
                    </dt>
                    <dd className="text-[0.9375rem] text-white/75">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <p className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-200" />
                {noFormNote}
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <ul className="flex flex-col gap-3">
              {contactChannels.map((channel, index) => (
                <Reveal as="li" key={channel.id} delay={index * 80}>
                  <ContactActionCard channel={channel} />
                </Reveal>
              ))}
            </ul>

            <Reveal delay={240}>
              <ContactQuickLinkList quickLinks={contactQuickLinks} />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  )
}
