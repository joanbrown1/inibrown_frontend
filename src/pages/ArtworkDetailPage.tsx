import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { ArrowLeft, ArrowRight, Check, Maximize2, Share2 } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { ArtworkCard } from '@/components/artwork/ArtworkCard'
import {
  getArtworkBySlug,
  getArtworkNeighbors,
  getCollections,
  getRelatedArtworks,
} from '@/services/content'

export function ArtworkDetailPage() {
  const { slug = '' } = useParams()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const { data: artwork, isLoading } = useQuery({
    queryKey: ['artwork', slug],
    queryFn: () => getArtworkBySlug(slug),
    enabled: Boolean(slug),
  })
  const { data: neighbors } = useQuery({
    queryKey: ['artwork-neighbors', slug],
    queryFn: () => getArtworkNeighbors(slug),
    enabled: Boolean(slug),
  })
  const { data: related = [] } = useQuery({
    queryKey: ['artwork-related', slug],
    queryFn: () => getRelatedArtworks(slug, 4),
    enabled: Boolean(slug),
  })
  const { data: collections = [] } = useQuery({
    queryKey: ['collections'],
    queryFn: getCollections,
  })

  async function handleShare() {
    const shareUrl = window.location.href
    if (navigator.share && artwork) {
      try {
        await navigator.share({
          title: `${artwork.title} — Ini Brown`,
          url: shareUrl,
        })
        return
      } catch {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center pt-[var(--header-height)] text-sm uppercase tracking-[0.14em] text-midnight/45">
        Loading artwork
      </div>
    )
  }

  if (!artwork) {
    return (
      <div className="pt-[var(--header-height)]">
        <PageMeta title="Artwork not found" path={`/gallery/${slug}`} noIndex />
        <Section>
          <EmptyState
            title="Artwork not found"
            description="This artwork may have been moved or is not currently published."
            actionLabel="Browse gallery"
            actionTo="/gallery"
          />
        </Section>
      </div>
    )
  }

  const primaryImage = artwork.images[0]
  const collection = collections.find((c) => artwork.collectionSlugs.includes(c.slug))
  const enquiryHref = `/contact?artwork=${encodeURIComponent(artwork.slug)}&title=${encodeURIComponent(artwork.title)}&type=${encodeURIComponent('Purchase original artwork')}`
  const viewingHref = `/contact?artwork=${encodeURIComponent(artwork.slug)}&title=${encodeURIComponent(artwork.title)}&type=${encodeURIComponent('Private viewing')}`

  return (
    <>
      <PageMeta
        title={artwork.title}
        description={
          artwork.description ??
          `${artwork.title} by Ini Brown — ${artwork.mediumDetail ?? 'Original Artwork'}.`
        }
        path={`/gallery/${artwork.slug}`}
        image={primaryImage?.url}
      />

      <div className="pt-[calc(var(--header-height)+2rem)] pb-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-midnight/55">
            <Link to="/gallery" className="no-underline hover:text-midnight">
              Gallery
            </Link>
            <span className="mx-2">/</span>
            <span className="text-midnight">{artwork.title}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            {/* Artwork frame */}
            <div>
              {primaryImage ? (
                <div className="group relative overflow-hidden rounded-3xl bg-midnight/[0.04] shadow-md">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="block w-full cursor-zoom-in text-left focus-visible:outline-none"
                    aria-label={`Open ${artwork.title} in full-screen viewer`}
                  >
                    <img
                      src={primaryImage.url}
                      alt={primaryImage.alt}
                      className="w-full object-contain"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="absolute bottom-4 right-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-ivory/30 bg-midnight/75 px-4 text-xs font-medium uppercase tracking-[0.1em] text-ivory backdrop-blur-md hover:bg-midnight"
                  >
                    <Maximize2 size={14} aria-hidden />
                    Full screen
                  </button>
                </div>
              ) : null}
            </div>

            {/* Metadata & actions */}
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              {collection ? (
                <Link
                  to={`/collections/${collection.slug}`}
                  className="text-eyebrow text-sunset no-underline hover:underline"
                >
                  {collection.title}
                </Link>
              ) : null}

              <h1 className="mt-3 font-display text-h1 text-midnight">{artwork.title}</h1>

              <p className="mt-2 font-editorial text-lg text-midnight/65">Ini Brown</p>

              <dl className="mt-8 divide-y divide-midnight/10 border-y border-midnight/10 text-sm">
                {artwork.year ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-midnight/55">Year</dt>
                    <dd className="text-right font-medium text-midnight">{artwork.year}</dd>
                  </div>
                ) : null}
                {artwork.mediumDetail ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-midnight/55">Medium</dt>
                    <dd className="text-right font-medium text-midnight">
                      {artwork.mediumDetail}
                    </dd>
                  </div>
                ) : null}
                {artwork.sizeLabel ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="shrink-0 text-midnight/55">Dimensions</dt>
                    <dd className="text-right font-medium text-midnight">
                      {artwork.sizeLabel}
                    </dd>
                  </div>
                ) : null}
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-midnight/55">Availability</dt>
                  <dd className="text-right font-medium capitalize text-midnight">
                    {artwork.availabilityStatus.replace(/_/g, ' ')}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-midnight/55">Price</dt>
                  <dd className="text-right font-medium text-midnight">
                    {artwork.price && !artwork.priceOnRequest
                      ? `${artwork.currency ?? ''} ${artwork.price.toLocaleString()}`
                      : 'Price on Request'}
                  </dd>
                </div>
              </dl>

              {artwork.description ? (
                <p className="mt-8 leading-relaxed text-midnight/80">{artwork.description}</p>
              ) : null}

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button to={enquiryHref} variant="primary" size="lg" className="flex-1">
                  Enquire About This Artwork
                </Button>
                <Button to={viewingHref} variant="secondary" size="lg">
                  Request Private Viewing
                </Button>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex min-h-10 items-center gap-2 text-sm text-midnight/65 hover:text-midnight"
                >
                  {copied ? <Check size={15} aria-hidden /> : <Share2 size={15} aria-hidden />}
                  {copied ? 'Link copied' : 'Share artwork'}
                </button>
              </div>
            </div>
          </div>

          {/* Previous / Next navigation */}
          {neighbors?.previous || neighbors?.next ? (
            <nav
              aria-label="Adjacent artworks"
              className="mt-20 grid gap-6 border-t border-midnight/10 pt-10 sm:grid-cols-2"
            >
              <div>
                {neighbors.previous ? (
                  <Link
                    to={`/gallery/${neighbors.previous.slug}`}
                    className="group inline-flex items-center gap-3 no-underline"
                  >
                    <ArrowLeft
                      size={18}
                      className="text-midnight/50 transition-transform group-hover:-translate-x-1"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-midnight/45">
                        Previous
                      </p>
                      <p className="font-display text-xl text-midnight group-hover:text-sunset">
                        {neighbors.previous.title}
                      </p>
                    </div>
                  </Link>
                ) : null}
              </div>
              <div className="sm:text-right">
                {neighbors.next ? (
                  <Link
                    to={`/gallery/${neighbors.next.slug}`}
                    className="group inline-flex items-center gap-3 no-underline"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-midnight/45">
                        Next
                      </p>
                      <p className="font-display text-xl text-midnight group-hover:text-sunset">
                        {neighbors.next.title}
                      </p>
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-midnight/50 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                ) : null}
              </div>
            </nav>
          ) : null}
        </Container>
      </div>

      {/* Related artworks */}
      {related.length > 0 ? (
        <Section className="border-t border-midnight/10 bg-[#f3eee2]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-eyebrow text-indigo">Related Works</p>
              <h2 className="mt-3 font-display text-h2">Continue exploring.</h2>
            </div>
            <Button to="/gallery" variant="secondary" size="sm">
              All artworks
            </Button>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ArtworkCard key={item.id} artwork={item} />
            ))}
          </div>
        </Section>
      ) : null}

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={
          primaryImage
            ? [{ src: primaryImage.url, alt: primaryImage.alt }]
            : []
        }
      />
    </>
  )
}
