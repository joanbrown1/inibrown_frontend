import { useQuery } from '@tanstack/react-query'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { getCollections } from '@/services/content'

export function CollectionsPage() {
  const { data: collections = [] } = useQuery({
    queryKey: ['collections'],
    queryFn: getCollections,
  })

  return (
    <>
      <PageMeta
        title="Collections"
        description="Explore curated collections by Ini Brown — Watercolour Masters, Oil & Acrylic, and Portraiture."
        path="/collections"
      />
      <PageHero
        eyebrow="Collections"
        title="Curated bodies of work."
        description="Three collection pathways into Ini Brown's practice, showcasing original watercolour, oil, acrylic and portrait works."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          {collections.map((collection) => (
            <article
              key={collection.id}
              className="group relative flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-3xl border border-midnight/10 bg-midnight text-ivory shadow-lg"
            >
              {collection.coverImage ? (
                <img
                  src={collection.coverImage}
                  alt={collection.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-60"
                />
              ) : null}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/20"
              />
              <div className="relative z-10 p-8">
                <p className="text-xs uppercase tracking-[0.14em] text-gold">
                  {collection.artworkCount} artworks
                </p>
              </div>
              <div className="relative z-10 p-8 pt-0">
                <h2 className="font-display text-h3">{collection.title}</h2>
                <p className="mt-3 text-ivory/80">{collection.description}</p>
                <Button
                  to={`/collections/${collection.slug}`}
                  variant="inverse"
                  className="mt-6"
                >
                  View collection
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
