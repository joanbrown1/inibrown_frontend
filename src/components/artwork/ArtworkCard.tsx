import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Artwork } from '@/types'
import { cn } from '@/utils/cn'

type ArtworkCardProps = {
  artwork: Artwork
  className?: string
  priority?: boolean
  onQuickView?: (artwork: Artwork) => void
}

export function ArtworkCard({
  artwork,
  className,
  priority = false,
  onQuickView,
}: ArtworkCardProps) {
  const primaryImage = artwork.images[0]

  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-3xl border border-midnight/6 bg-white p-3 shadow-[0_2px_16px_rgba(14,14,16,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,14,16,0.1)]',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-2xl bg-midnight/[0.03]">
        <Link
          to={`/gallery/${artwork.slug}`}
          className="block focus-visible:outline-none"
          aria-label={`View ${artwork.title}`}
        >
          {primaryImage ? (
            <img
              src={primaryImage.url}
              alt={primaryImage.alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : null}
        </Link>

        {/* Floating pill CTA on desktop hover */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden items-center justify-between rounded-full bg-midnight/80 px-4 py-2 text-ivory opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 md:flex">
          <span className="text-xs font-medium tracking-tight">View Artwork</span>
          <ArrowUpRight size={15} aria-hidden />
        </div>

        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(artwork)}
            className="absolute right-3 top-3 min-h-9 rounded-full border border-ivory/25 bg-midnight/70 px-3.5 text-xs font-medium text-ivory backdrop-blur-md transition-colors hover:bg-midnight md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
          >
            Zoom
          </button>
        ) : null}
      </div>

      <div className="flex items-baseline justify-between gap-3 px-2 pb-1.5 pt-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold tracking-tight text-midnight">
            <Link
              to={`/gallery/${artwork.slug}`}
              className="no-underline transition-colors hover:text-sunset"
            >
              {artwork.title}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs font-medium text-midnight/55">
            {[artwork.mediumDetail, artwork.year].filter(Boolean).join(' · ')}
          </p>
        </div>
        {artwork.availabilityStatus === 'sold' ? (
          <span className="shrink-0 rounded-full bg-crimson/10 px-2.5 py-0.5 text-[11px] font-semibold text-crimson">
            Sold
          </span>
        ) : null}
      </div>
    </article>
  )
}
