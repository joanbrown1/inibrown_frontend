import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { EmptyState } from '@/components/ui/EmptyState'
import { ArtworkCard } from '@/components/artwork/ArtworkCard'
import { getArtworks, getCollectionBySlug } from '@/services/content'

export function CollectionDetailPage() {
  const { slug = '' } = useParams()
  const { data: collection } = useQuery({
    queryKey: ['collection', slug],
    queryFn: () => getCollectionBySlug(slug),
    enabled: Boolean(slug),
  })
  const { data: artworks = [] } = useQuery({
    queryKey: ['artworks', { collection: slug }],
    queryFn: () => getArtworks({ collection: slug }),
    enabled: Boolean(slug),
  })

  return (
    <>
      <PageMeta
        title={collection?.title ?? 'Collection'}
        description={collection?.description ?? 'Artwork collection by Ini Brown.'}
        path={`/collections/${slug}`}
      />
      <PageHero
        eyebrow={`Collection · ${artworks.length} ${artworks.length === 1 ? 'artwork' : 'artworks'}`}
        title={collection?.title ?? 'Collection'}
        description={collection?.description}
      />
      <Section>
        {artworks.length > 0 ? (
          <div className="columns-1 gap-8 space-y-10 sm:columns-2 lg:columns-3">
            {artworks.map((artwork, i) => (
              <div key={artwork.id} className="break-inside-avoid">
                <ArtworkCard artwork={artwork} priority={i < 3} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No artworks in this collection yet"
            description="Assign published artworks to this collection from the admin dashboard."
            actionLabel="Back to collections"
            actionTo="/collections"
          />
        )}
      </Section>
    </>
  )
}
