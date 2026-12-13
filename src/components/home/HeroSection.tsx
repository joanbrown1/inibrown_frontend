import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import type { Artwork } from '@/types'

type HeroSectionProps = {
  artworks: Artwork[]
  tagline: string
}

export function HeroSection({ artworks, tagline }: HeroSectionProps) {
  const [index, setIndex] = useState(0)
  const [allLoaded, setAllLoaded] = useState(false)
  const reduceMotion = useReducedMotion()

  // Preload all hero images and wait until every slide is ready before auto-advancing
  useEffect(() => {
    const urls = artworks
      .map((art) => art.images[0]?.url)
      .filter((url): url is string => Boolean(url))

    if (urls.length === 0) return

    let cancelled = false
    let completed = 0

    const markDone = () => {
      completed += 1
      if (!cancelled && completed >= urls.length) {
        setAllLoaded(true)
      }
    }

    urls.forEach((url) => {
      const img = new window.Image()
      img.onload = markDone
      img.onerror = markDone
      img.src = url
      if (img.complete) {
        markDone()
      }
    })

    return () => {
      cancelled = true
    }
  }, [artworks])

  useEffect(() => {
    if (!allLoaded || artworks.length <= 1 || reduceMotion) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % artworks.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [allLoaded, artworks.length, reduceMotion])

  const current = artworks[index]
  const image = current?.images[0]

  return (
    <section className="relative flex min-h-[90dvh] w-full items-end overflow-hidden bg-midnight text-ivory sm:h-[92dvh] sm:min-h-[640px] sm:max-h-[960px]">
      <AnimatePresence mode="sync">
        {image ? (
          <motion.div
            key={current.id}
            className="absolute inset-0 h-full w-full"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={image.url}
              alt={image.alt}
              width={1600}
              height={1000}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Clean modern gradient scrims */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-midnight/92 via-midnight/38 to-midnight/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-midnight/72 via-midnight/20 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-[var(--gutter)] pb-10 pt-[calc(var(--header-height)+4rem)] md:pb-14">
        <motion.span
          className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-midnight/40 px-4 py-1.5 text-eyebrow text-gold backdrop-blur-md"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="size-1.5 rounded-full bg-gold" aria-hidden />
          Nigerian Master Watercolourist
        </motion.span>

        <motion.h1
          className="mt-5 max-w-4xl font-display text-display"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {tagline === 'A Lifetime Expressed in Colour.' ? (
            <>
              A Lifetime Expressed in{' '}
              <span className="font-editorial font-normal italic text-gold">Colour.</span>
            </>
          ) : (
            tagline
          )}
        </motion.h1>

        <motion.p
          className="mt-5 max-w-xl text-lead text-ivory/80"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16 }}
        >
          For about four decades, Ini Brown has captured the soul, humanity and diverse
          landscapes of Africa through watercolour, oil and acrylic.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap gap-3.5"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
        >
          <MagneticButton to="/gallery" variant="primary" size="lg">
            Explore the Gallery
          </MagneticButton>
          <MagneticButton
            to="/about"
            variant="inverse"
            size="lg"
            className="bg-ivory/95 backdrop-blur-md"
          >
            Discover the Artist
          </MagneticButton>
        </motion.div>

        {current ? (
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to={`/gallery/${current.slug}`}
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-ivory/15 bg-midnight/45 px-4 py-2 text-sm text-ivory/85 no-underline backdrop-blur-md transition-colors hover:border-ivory/35 hover:bg-midnight/65"
            >
              <span className="font-medium text-ivory">{current.title}</span>
              <span className="text-xs text-ivory/55">
                {[current.mediumDetail, current.year].filter(Boolean).join(' · ')}
              </span>
              <ArrowUpRight
                size={14}
                className="text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            {artworks.length > 1 ? (
              <div
                className="flex items-center gap-2 rounded-full border border-ivory/15 bg-midnight/40 px-3 py-2 backdrop-blur-md"
                role="tablist"
                aria-label="Featured hero artworks"
              >
                {artworks.map((art, i) => (
                  <button
                    key={art.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show ${art.title}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? 'w-8 bg-gold' : 'w-2 bg-ivory/40 hover:bg-ivory/70'
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
