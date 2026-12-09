import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { Grid2x2, LayoutGrid, Rows2, Search, Sparkles, X } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { ArtworkCard } from '@/components/artwork/ArtworkCard'
import { getArtworks } from '@/services/content'
import type { Artwork, ArtworkFilters } from '@/types'
import { cn } from '@/utils/cn'

const filterOptions = [
  { id: 'all', label: 'All Artworks' },
  { id: 'watercolour', label: 'Watercolour' },
  { id: 'oil', label: 'Oil' },
  { id: 'acrylic', label: 'Acrylic' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'available', label: 'Available' },
  { id: 'sold', label: 'Sold' },
  { id: 'featured', label: 'Featured' },
]

type ViewMode = 'masonry' | 'grid' | 'large'
const PAGE_SIZE = 18

export function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') ?? 'all'
  const search = searchParams.get('q') ?? ''
  const sort = (searchParams.get('sort') as ArtworkFilters['sort']) ?? 'curated'
  const view = (searchParams.get('view') as ViewMode) ?? 'masonry'

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const { data: artworks = [], isLoading } = useQuery({
    queryKey: ['artworks', { category, search, sort }],
    queryFn: () => getArtworks({ category, search, sort }),
  })

  const visibleArtworks = useMemo(
    () => artworks.slice(0, visibleCount),
    [artworks, visibleCount],
  )

  const slides = useMemo(
    () =>
      artworks.map((art) => ({
        src: art.images[0]?.url ?? '',
        alt: art.images[0]?.alt ?? art.title,
      })),
    [artworks],
  )

  function updateParam(key: string, value: string, resetDefault?: string) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === resetDefault) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
    setVisibleCount(PAGE_SIZE)
  }

  function handleQuickView(artwork: Artwork) {
    const idx = artworks.findIndex((a) => a.id === artwork.id)
    if (idx >= 0) setLightboxIndex(idx)
  }

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Explore the complete artwork gallery of Ini Brown — watercolour, oil and acrylic masterpieces."
        path="/gallery"
      />
      <PageHero
        eyebrow="Digital Gallery"
        title="Complete Artwork Collection"
        description="Original watercolour, oil and acrylic paintings celebrating African humanity, culture and landscapes."
      />

      <Section spaced={false} className="pb-24 pt-6">
        {/* Controls bar */}
        <div className="flex flex-col gap-6 border-b border-midnight/10 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex w-full flex-nowrap gap-2 overflow-x-auto pb-2 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="toolbar"
              aria-label="Filter artworks"
            >
              {filterOptions.map((option) => {
                const active = category === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateParam('category', option.id, 'all')}
                    className={cn(
                      'min-h-10 shrink-0 rounded-full border px-4 text-xs font-medium tracking-wide transition-all',
                      active
                        ? 'border-midnight bg-midnight text-ivory shadow-sm'
                        : 'border-midnight/15 bg-white/60 text-midnight/75 hover:border-midnight/40 hover:bg-white hover:text-midnight',
                    )}
                    aria-pressed={active}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>

            <Button to="/gallery/virtual" variant="secondary" size="sm">
              <Sparkles size={15} aria-hidden />
              Virtual Gallery
            </Button>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search
                size={16}
                aria-hidden
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-midnight/45"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search title, medium, year…"
                aria-label="Search artworks"
                className="min-h-11 w-full rounded-full border border-midnight/15 bg-white/75 pl-10 pr-9 text-sm text-midnight outline-none transition-colors focus:border-sunset focus:bg-white"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-midnight/50 hover:text-midnight"
                >
                  <X size={15} />
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <p className="text-sm text-midnight/55">
                {artworks.length} {artworks.length === 1 ? 'artwork' : 'artworks'}
              </p>

              <label className="flex items-center gap-2 text-sm text-midnight/70">
                <span className="sr-only">Sort artworks</span>
                <select
                  value={sort}
                  onChange={(e) => updateParam('sort', e.target.value, 'curated')}
                  className="min-h-10 rounded-full border border-midnight/15 bg-white/75 px-4 text-sm text-midnight outline-none focus:border-sunset"
                >
                  <option value="curated">Curated Order</option>
                  <option value="newest">Newest Year</option>
                  <option value="oldest">Oldest Year</option>
                  <option value="title">Alphabetical (A–Z)</option>
                </select>
              </label>

              <div
                className="hidden items-center overflow-hidden rounded-full border border-midnight/15 bg-white/70 sm:inline-flex"
                role="group"
                aria-label="Gallery layout"
              >
                {(
                  [
                    { id: 'masonry', label: 'Editorial masonry', icon: LayoutGrid },
                    { id: 'grid', label: 'Standard grid', icon: Grid2x2 },
                    { id: 'large', label: 'Large view', icon: Rows2 },
                  ] as const
                ).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => updateParam('view', id, 'masonry')}
                    aria-label={label}
                    aria-pressed={view === id}
                    className={cn(
                      'inline-flex min-h-10 min-w-10 items-center justify-center transition-colors',
                      view === id
                        ? 'bg-midnight text-ivory'
                        : 'text-midnight/60 hover:text-midnight',
                    )}
                  >
                    <Icon size={17} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Artwork list */}
        <div className="mt-12">
          {isLoading ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[4/5] animate-pulse bg-midnight/[0.06]"
                />
              ))}
            </div>
          ) : visibleArtworks.length === 0 ? (
            <EmptyState
              title="No matching artworks"
              description="Try clearing your search or selecting another medium or collection filter."
              actionLabel="Reset filters"
              actionTo="/gallery"
            />
          ) : view === 'masonry' ? (
            <div className="columns-1 gap-8 space-y-10 sm:columns-2 lg:columns-3">
              {visibleArtworks.map((artwork, i) => (
                <div key={artwork.id} className="break-inside-avoid">
                  <ArtworkCard
                    artwork={artwork}
                    priority={i < 3}
                    onQuickView={handleQuickView}
                  />
                </div>
              ))}
            </div>
          ) : view === 'large' ? (
            <div className="mx-auto max-w-4xl space-y-16">
              {visibleArtworks.map((artwork, i) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  priority={i < 2}
                  onQuickView={handleQuickView}
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {visibleArtworks.map((artwork, i) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  priority={i < 3}
                  onQuickView={handleQuickView}
                />
              ))}
            </div>
          )}
        </div>

        {/* Progressive load more */}
        {visibleCount < artworks.length ? (
          <div className="mt-16 text-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            >
              Load more artworks ({artworks.length - visibleCount} remaining)
            </Button>
          </div>
        ) : null}
      </Section>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
      />
    </>
  )
}
