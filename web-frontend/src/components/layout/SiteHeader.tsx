import { MessageCircle, Phone } from 'lucide-react'

import { Logo } from '@/components/shared/Logo'
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { buttonVariants } from '@/components/ui/button'
import { primaryNav, sectionIds, siteConfig } from '@/config/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrolled'
import { telHref, whatsappHref } from '@/lib/contact'
import { cn } from '@/lib/utils'

import { MobileNav } from './MobileNav'

const spyIds = [sectionIds.hero, ...primaryNav.map((item) => item.id)]
// TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
// const spyIds = [sectionIds.hero, ...primaryNav.map((item) => item.id), sectionIds.contact]

export function SiteHeader() {
  const scrolled = useScrolled(12)
  const activeId = useActiveSection(spyIds)

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          'mx-auto flex h-14 max-w-[76rem] items-center justify-between gap-3 rounded-full pr-2 pl-4 transition-[background-color,box-shadow,border-color] duration-300',
          scrolled ? 'glass-strong' : 'glass-subtle',
        )}
      >
        <a
          href={`#${sectionIds.hero}`}
          aria-label={`${siteConfig.name}, back to top`}
          className="rounded-full outline-offset-4"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {primaryNav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  data-active={activeId === item.id ? '' : undefined}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground data-active:bg-white/80 data-active:text-foreground data-active:shadow-[inset_0_1px_0_0_white,0_1px_3px_0_oklch(0.25_0.03_256/0.08)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={whatsappHref('general')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className={cn(buttonVariants({ variant: 'glass', size: 'icon' }), 'lg:hidden')}
          >
            <MessageCircle aria-hidden="true" />
          </a>
          <a
            href={telHref()}
            aria-label={`Call us on ${siteConfig.contact.phone}`}
            className={cn(buttonVariants({ variant: 'glass', size: 'icon' }), 'lg:hidden')}
          >
            <Phone aria-hidden="true" />
          </a>
          <a
            href={whatsappHref('quote')}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), 'hidden sm:inline-flex')}
          >
            <WhatsAppIcon />
            Get a quote
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
          <div className="lg:hidden">
            <MobileNav activeId={activeId} />
          </div>
        </div>
      </div>
    </header>
  )
}
