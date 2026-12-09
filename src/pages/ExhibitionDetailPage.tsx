import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { EmptyState } from '@/components/ui/EmptyState'
import { getExhibitionBySlug } from '@/services/content'

export function ExhibitionDetailPage() {
  const { slug = '' } = useParams()
  const { data: exhibition } = useQuery({
    queryKey: ['exhibition', slug],
    queryFn: () => getExhibitionBySlug(slug),
    enabled: Boolean(slug),
  })

  return (
    <>
      <PageMeta
        title={exhibition?.title ?? 'Exhibition'}
        description={exhibition?.description ?? 'Exhibition by Ini Brown.'}
        path={`/exhibitions/${slug}`}
      />
      <PageHero
        eyebrow={exhibition ? `${exhibition.year} · ${exhibition.type}` : 'Exhibition'}
        title={exhibition?.title ?? 'Exhibition'}
        description={exhibition?.description}
      />
      <Section>
        {exhibition ? (
          <div className="max-w-3xl space-y-4 text-midnight/75">
            {(exhibition.venue || exhibition.city) && (
              <p>
                {[exhibition.venue, exhibition.city, exhibition.country]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            )}
            <EmptyState
              title="Exhibition media coming soon"
              description="Photographs, posters, catalogues and related artworks can be attached from the admin exhibition manager."
              actionLabel="All exhibitions"
              actionTo="/exhibitions"
            />
          </div>
        ) : (
          <EmptyState
            title="Exhibition not found"
            description="This exhibition record is not published or does not exist."
            actionLabel="Back to exhibitions"
            actionTo="/exhibitions"
          />
        )}
      </Section>
    </>
  )
}
