import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { Artwork } from '@/types'
import { cn } from '@/utils/cn'

type SelectedWorksShowcaseProps = {
  artworks: Artwork[]
}

export function SelectedWorksShowcase({ artworks }: SelectedWorksShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const items = artworks.slice(0, 8)
  const current = items[activeIndex] ?? items[0]
  if (!current) return null

  const primaryImg = current.images[0]
  const slides = items.map((art) => ({
    src: art.images[0]?.url ?? '',
    alt: art.images[0]?.alt ?? art.title,
  }))

  return (
    <>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
        {/* Main Spotlight Stage */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-midnight/8 bg-white shadow-[0_12px_40px_rgba(14,14,16,0.06)]">
          <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#f2efe8] p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full w-full items-center justify-center"
              >
                {primaryImg ? (
                  <img
                    src={primaryImg.url}
                    alt={primaryImg.alt}
                    className="max-h-full max-w-full rounded-lg object-contain shadow-lg"
                  />
                ) : null}
              </motion.div>
            </AnimatePresence>

            <span className="absolute left-4 top-4 rounded-full bg-midnight/75 px-3.5 py-1 text-xs font-medium text-ivory backdrop-blur-md">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Zoom ${current.title}`}
              className="absolute right-4 top-4 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ivory/25 bg-midnight/75 px-3.5 text-xs font-medium text-ivory backdrop-blur-md transition-colors hover:bg-midnight"
            >
              <Maximize2 size={13} aria-hidden />
              Zoom
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                {current.mediumDetail ? (
                  <span className="rounded-full bg-sunset/10 px-3 py-1 text-sunset">
                    {current.mediumDetail}
                  </span>
                ) : null}
                {current.year ? (
                  <span className="rounded-full bg-midnight/6 px-3 py-1 text-midnight/70">
                    {current.year}
                  </span>
                ) : null}
                {current.width && current.height ? (
                  <span className="rounded-full bg-midnight/6 px-3 py-1 text-midnight/70">
                    {current.width} × {current.height} in
                  </span>
                ) : null}
              </div>

              <h3 className="mt-4 font-display text-h3 text-midnight">
                <Link
                  to={`/gallery/${current.slug}`}
                  className="no-underline transition-colors hover:text-sunset"
                >
                  {current.title}
                </Link>
              </h3>

              {current.description ? (
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-midnight/70">
                  {current.description}
                </p>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button to={`/gallery/${current.slug}`} variant="primary" size="sm">
                View Full Artwork
                <ArrowUpRight size={15} aria-hidden />
              </Button>
              <Button
                to={`/contact?artwork=${encodeURIComponent(current.slug)}&title=${encodeURIComponent(current.title)}&type=${encodeURIComponent('Purchase original artwork')}`}
                variant="secondary"
                size="sm"
              >
                Enquire
              </Button>
            </div>
          </div>
        </div>

        {/* Interactive Curated Selector — swipeable on mobile, grid on sm+ */}
        <div className="flex min-w-0 flex-col justify-between gap-4">
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0 lg:grid-cols-2">
            {items.map((art, i) => {
              const active = i === activeIndex
              const thumb = art.images[0]
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    'group flex w-[68vw] shrink-0 snap-start items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-300 sm:w-auto',
                    active
                      ? 'border-midnight bg-midnight text-ivory shadow-md'
                      : 'border-midnight/8 bg-white text-midnight hover:border-midnight/25 hover:shadow-sm',
                  )}
                >
                  <div className="size-14 shrink-0 overflow-hidden rounded-xl bg-midnight/5">
                    {thumb ? (
                      <img
                        src={thumb.url}
                        alt={art.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        'truncate font-display text-sm font-semibold leading-tight',
                        active ? 'text-ivory' : 'text-midnight',
                      )}
                    >
                      {art.title}
                    </p>
                    <p
                      className={cn(
                        'mt-1 truncate text-[11px]',
                        active ? 'text-gold' : 'text-midnight/50',
                      )}
                    >
                      {art.year ?? art.mediumDetail}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          <Link
            to="/gallery"
            className="group flex items-center justify-between rounded-2xl border border-midnight/10 bg-[#f2efe9] px-5 py-4 no-underline transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory"
          >
            <div>
              <p className="font-display text-sm font-semibold">Explore all 57 artworks</p>
              <p className="text-xs opacity-65">
                Filter by Watercolour, Oil, Acrylic &amp; Portraits
              </p>
            </div>
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        index={activeIndex}
        close={() => setLightboxOpen(false)}
        slides={slides}
        on={{ view: ({ index }) => setActiveIndex(index) }}
      />
    </>
  )
}
