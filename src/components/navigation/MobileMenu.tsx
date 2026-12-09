import { useEffect, useId, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Mail, MessageCircle, Phone, X } from 'lucide-react'
import { InstagramIcon } from '@/components/icons/InstagramIcon'
import { Wordmark } from '@/components/ui/Wordmark'
import { Button } from '@/components/ui/Button'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { primaryNav } from './navConfig'
import { cn } from '@/utils/cn'
import type { SiteSettings } from '@/types'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
  settings: SiteSettings
}

export function MobileMenu({ open, onClose, settings }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const reduceMotion = useReducedMotion()

  useBodyScrollLock(open)
  useFocusTrap(dialogRef, open)

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[60] flex flex-col bg-midnight text-ivory"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 watercolor-wash"
          />

          <div className="relative flex items-center justify-between px-[var(--gutter)] py-5">
            <Wordmark inverse />
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-12 min-w-12 items-center justify-center text-ivory"
              aria-label="Close menu"
            >
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex flex-1 flex-col justify-between overflow-y-auto px-[var(--gutter)] pb-10 pt-6">
            <nav aria-labelledby={titleId}>
              <h2 id={titleId} className="sr-only">
                Main navigation
              </h2>
              <ul className="space-y-1">
                {primaryNav.map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 * index,
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'block font-display text-[clamp(2.4rem,10vw,3.75rem)] leading-[1.05] tracking-[-0.02em] no-underline transition-opacity hover:opacity-70',
                          isActive ? 'text-gold' : 'text-ivory',
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-12 space-y-8">
              <Button
                to="/commissions"
                variant="inverse"
                size="lg"
                className="w-full sm:w-auto"
                onClick={onClose}
              >
                Commission Artwork
              </Button>

              <div className="flex flex-wrap items-center gap-5 text-ivory/75">
                {settings.instagram ? (
                  <a
                    href={settings.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <InstagramIcon className="size-[18px]" aria-hidden />
                    Instagram
                  </a>
                ) : null}
                {settings.whatsapp ? (
                  <a
                    href={settings.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <MessageCircle size={18} aria-hidden />
                    WhatsApp
                  </a>
                ) : null}
                {settings.phone ? (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <Phone size={18} aria-hidden />
                    {settings.phone}
                  </a>
                ) : null}
                {settings.email ? (
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <Mail size={18} aria-hidden />
                    Email
                  </a>
                ) : null}
                {!settings.instagram && !settings.whatsapp && !settings.email ? (
                  <p className="text-sm text-ivory/55">
                    Social channels will appear here once configured.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
