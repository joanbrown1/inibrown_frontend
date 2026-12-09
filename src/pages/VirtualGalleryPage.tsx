import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { EmptyState } from '@/components/ui/EmptyState'
import { getVirtualGalleryArtworks } from '@/services/content'

export function VirtualGalleryPage() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const { data: artworks = [] } = useQuery({
    queryKey: ['virtual-gallery'],
    queryFn: getVirtualGalleryArtworks,
  })

  const [index, setIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const total = artworks.length
  const current = artworks[index]

  const goNext = useCallback(() => {
    if (total === 0) return
    setIndex((i) => (i + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    if (total === 0) return
    setIndex((i) => (i - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (!autoPlay || total <= 1 || reduceMotion) return
    const timer = window.setInterval(goNext, 6000)
    return () => window.clearInterval(timer)
  }, [autoPlay, total, reduceMotion, goNext])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') goNext()
      else if (event.key === 'ArrowLeft') goPrev()
      else if (event.key === 'Escape') navigate('/gallery')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, navigate])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    if (delta > 50) goPrev()
    else if (delta < -50) goNext()
    touchStartX.current = null
  }

  return (
    <div
      className="flex min-h-dvh flex-col bg-midnight text-ivory"
      data-theme="dark-gallery"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <PageMeta
        title="The Virtual Gallery"
        description="A distraction-free virtual exhibition experience featuring curated works by Ini Brown."
        path="/gallery/virtual"
      />

      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-ivory/10 px-[var(--gutter)] py-4">
        <div className="flex items-center gap-4">
          <p className="text-eyebrow text-gold">The Virtual Gallery</p>
          {total > 0 ? (
            <span className="text-xs text-ivory/50">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          {total > 1 ? (
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-pressed={autoPlay}
              className="inline-flex min-h-10 items-center gap-2 border border-ivory/20 px-3 text-xs uppercase tracking-[0.12em] text-ivory/80 hover:border-ivory hover:text-ivory"
            >
              {autoPlay ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
              {autoPlay ? 'Pause' : 'Auto-play'}
            </button>
          ) : null}
          <Link
            to="/gallery"
            className="inline-flex min-h-10 items-center gap-1.5 px-2 text-sm text-ivory/75 no-underline hover:text-ivory"
            aria-label="Exit virtual gallery"
          >
            <X size={18} aria-hidden />
            <span className="hidden sm:inline">Exit</span>
          </Link>
        </div>
      </header>

      {/* Main exhibition stage */}
      {current ? (
        <main className="grid flex-1 items-center gap-8 px-[var(--gutter)] py-8 lg:grid-cols-[1fr_22rem] lg:gap-12">
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="flex max-h-[70dvh] w-full items-center justify-center"
              >
                {current.images[0] ? (
                  <img
                    src={current.images[0].url}
                    alt={current.images[0].alt}
                    className="max-h-[70dvh] w-auto max-w-full object-contain shadow-[0_25px_80px_rgba(0,0,0,0.65)]"
                  />
                ) : null}
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Museum placard */}
          <aside className="flex flex-col justify-between border-t border-ivory/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-eyebrow text-gold">
                {[current.mediumDetail, current.year].filter(Boolean).join(' · ')}
              </p>
              <h1 className="mt-3 font-display text-h2 text-ivory">{current.title}</h1>
              {current.sizeLabel ? (
                <p className="mt-3 text-xs uppercase tracking-[0.1em] text-ivory/50">
                  {current.sizeLabel}
                </p>
              ) : null}
              {current.description ? (
                <p className="mt-5 text-sm leading-relaxed text-ivory/75">
                  {current.description}
                </p>
              ) : null}
              <div className="mt-6">
                <Link
                  to={`/gallery/${current.slug}`}
                  className="text-sm font-medium text-gold no-underline hover:underline"
                >
                  View artwork details &amp; enquire →
                </Link>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 border border-ivory/20 text-sm text-ivory hover:border-ivory"
                aria-label="Previous artwork"
              >
                <ChevronLeft size={18} aria-hidden />
                Previous
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 border border-ivory/20 text-sm text-ivory hover:border-ivory"
                aria-label="Next artwork"
              >
                Next
                <ChevronRight size={18} aria-hidden />
              </button>
            </div>
          </aside>
        </main>
      ) : (
        <div className="flex flex-1 items-center justify-center px-[var(--gutter)] pb-16">
          <div className="w-full max-w-3xl">
            <EmptyState
              className="border-ivory/20 bg-transparent text-ivory"
              title="Exhibition sequence not configured"
              description="No artworks are currently published for the virtual gallery."
              actionLabel="Return to gallery"
              actionTo="/gallery"
            />
          </div>
        </div>
      )}
    </div>
  )
}
