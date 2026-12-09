import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react'
import { InstagramIcon } from '@/components/icons/InstagramIcon'
import { Wordmark } from '@/components/ui/Wordmark'
import { Container } from '@/components/ui/Container'
import { footerNav, legalNav } from './navConfig'
import { collections } from '@/services/mock/data'
import type { SiteSettings } from '@/types'

type SiteFooterProps = {
  settings: SiteSettings
}

export function SiteFooter({ settings }: SiteFooterProps) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="rounded-t-[2.5rem] bg-midnight text-ivory">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark inverse subtitle />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65">
              Nigerian master watercolourist based in Abuja. Over three decades of colour,
              humanity and African storytelling through paint.
            </p>
          </div>

          <div>
            <h2 className="text-eyebrow text-gold">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {footerNav.slice(0, 7).map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/75 no-underline transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-gold">Collections</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    to={`/collections/${collection.slug}`}
                    className="text-ivory/75 no-underline transition-colors hover:text-ivory"
                  >
                    {collection.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-gold">Connect</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/75">
              {settings.address ? <li>{settings.address}</li> : null}
              {settings.email ? (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <Mail size={16} aria-hidden />
                    {settings.email}
                  </a>
                </li>
              ) : null}
              {settings.phone ? (
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <Phone size={16} aria-hidden />
                    {settings.phone}
                  </a>
                </li>
              ) : null}
              {settings.instagram ? (
                <li>
                  <a
                    href={settings.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <InstagramIcon className="size-4" aria-hidden />
                    Instagram
                  </a>
                </li>
              ) : null}
              {settings.whatsapp ? (
                <li>
                  <a
                    href={settings.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 no-underline hover:text-ivory"
                  >
                    <MessageCircle size={16} aria-hidden />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {!settings.email && !settings.instagram && !settings.whatsapp ? (
                <li className="text-ivory/45">
                  Contact channels available via the enquiry form.
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ivory/50">
            <p>© 2026 Ini Brown. All rights reserved.</p>
            {legalNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="no-underline transition-colors hover:text-ivory"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-ivory/15 bg-ivory/5 px-4 text-xs font-medium text-ivory/80 transition-colors hover:border-ivory/35 hover:text-ivory"
          >
            Back to top
            <ArrowUp size={14} aria-hidden />
          </button>
        </div>
      </Container>
    </footer>
  )
}
