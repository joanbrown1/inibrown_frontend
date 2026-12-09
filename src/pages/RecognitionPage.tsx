import { useQuery } from '@tanstack/react-query'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { getPublications } from '@/services/content'

export function RecognitionPage() {
  const { data: publications = [] } = useQuery({
    queryKey: ['publications'],
    queryFn: getPublications,
  })

  return (
    <>
      <PageMeta
        title="Publications & Recognition"
        description="Books, catalogues and references featuring the work of Ini Brown."
        path="/recognition"
      />
      <PageHero
        eyebrow="Recognition"
        title="Publications and cultural references."
        description="Published books and reference literature documenting Ini Brown's contribution to Nigerian and African art."
      />
      <Section>
        <div className="space-y-12">
          {publications.map((publication, index) => (
            <Reveal key={publication.id} delay={0.06 * index}>
              <article className="grid gap-8 border-b border-midnight/10 pb-12 md:grid-cols-[12rem_1fr] md:items-start">
                <div className="overflow-hidden rounded-2xl border border-midnight/10 bg-midnight/5 shadow-md">
                  {publication.coverImage ? (
                    <img
                      src={publication.coverImage}
                      alt={`Book cover for ${publication.title}`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="aspect-[3/4] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[3/4] items-center justify-center p-4 text-center text-xs uppercase tracking-[0.14em] text-midnight/35">
                      Cover pending
                    </div>
                  )}
                </div>
                <div>
                  {publication.year ? (
                    <p className="text-eyebrow text-sunset">{publication.year}</p>
                  ) : null}
                  <h2 className="mt-2 font-editorial text-3xl md:text-4xl">
                    {publication.title}
                  </h2>
                  {publication.author ? (
                    <p className="mt-3 font-medium text-midnight/75">{publication.author}</p>
                  ) : null}
                  {publication.publisher ? (
                    <p className="mt-1 text-sm text-midnight/55">{publication.publisher}</p>
                  ) : null}
                  {publication.description ? (
                    <p className="mt-4 max-w-2xl text-midnight/70">
                      {publication.description}
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
