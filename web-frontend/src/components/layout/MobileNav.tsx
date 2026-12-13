import { Menu, MessageCircle, Phone } from 'lucide-react'
import { type MouseEvent, useRef, useState } from 'react'

import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { primaryNav, siteConfig } from '@/config/site'
import { telHref, whatsappHref } from '@/lib/contact'
import { cn } from '@/lib/utils'

interface MobileNavProps {
  activeId: string | null
}

export function MobileNav({ activeId }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  // Scroll after the sheet has closed, so the body scroll lock is released first.
  const pendingTarget = useRef<string | null>(null)

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    pendingTarget.current = event.currentTarget.hash.slice(1)
    setOpen(false)
  }

  const handleOpenChangeComplete = (isOpen: boolean) => {
    if (isOpen || pendingTarget.current === null) return
    const id = pendingTarget.current
    pendingTarget.current = null
    const target = document.getElementById(id)
    if (!target) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen} onOpenChangeComplete={handleOpenChangeComplete}>
      <SheetTrigger render={<Button variant="glass" size="icon" aria-label="Open menu" />}>
        <Menu />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[88vw] max-w-sm gap-0 rounded-l-3xl border-l-0 glass-strong"
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="text-lg font-semibold">Menu</SheetTitle>
          <SheetDescription>Jump to a section</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-3 py-2">
          <ul className="flex flex-col">
            {primaryNav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  data-active={activeId === item.id ? '' : undefined}
                  className="flex min-h-12 items-center rounded-2xl px-3 text-base font-medium text-foreground/80 transition-colors hover:bg-white/70 hover:text-foreground data-active:bg-white/80 data-active:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SheetFooter className="gap-2 px-6 pb-8">
          <a
            href={whatsappHref('quote')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
          >
            <WhatsAppIcon className="size-[1.125rem]" />
            Get a quote
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappHref('general')}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'glass', size: 'lg' }), 'w-full')}
            >
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={telHref()}
              className={cn(buttonVariants({ variant: 'glass', size: 'lg' }), 'w-full')}
            >
              <Phone aria-hidden="true" />
              Call
            </a>
          </div>
          <p className="pt-1 text-center text-xs text-muted-foreground">
            {siteConfig.contact.hours}
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
