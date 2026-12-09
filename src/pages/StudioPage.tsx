import { useQuery } from '@tanstack/react-query'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { getArtistPhotos, getArtistProfile } from '@/services/content'

export function StudioPage() {
  const { data: artist } = useQuery({ queryKey: ['artist'], queryFn: getArtistProfile })
  const { data: photos = [] } = useQuery({
    queryKey: ['artist-photos'],
    queryFn: getArtistPhotos,
  })

  return (
    <>
      <PageMeta
        title="The Studio"
        description="Inside the studio of Ini Brown — process, materials, mentorship and creative practice in Abuja."
        path="/studio"
      />
      <PageHero
        eyebrow="The Studio · Abuja, Nigeria"
        title="Where colour takes form."
        description="Working from Abuja, Ini Brown continues to paint in watercolour, oil and acrylic, welcoming collectors, collaborators and emerging artists."
      />

      {photos.length > 0 ? (
        <Section spaced={false} className="pb-20 pt-4">
          <div className="grid gap-8 md:grid-cols-3">
            {photos.map((photo, index) => (
              <Reveal key={photo.id} delay={0.08 * index}>
                <figure className="overflow-hidden rounded-3xl bg-midnight/5 shadow-md">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      <Section className="bg-[#f3eee2]">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-eyebrow text-sunset">Materials &amp; Mediums</p>
            <h2 className="mt-4 font-display text-h2">Watercolour, oil and acrylic.</h2>
            <p className="mt-6 text-lead text-midnight/75">
              Known foremost as a master watercolourist, Ini Brown moves fluidly between
              transparent washes on paper and expressive, textured brushwork on canvas.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-eyebrow text-emerald">Mentorship &amp; Masterclasses</p>
            <h2 className="mt-4 font-display text-h2">Passing the craft forward.</h2>
            <p className="mt-6 text-lead text-midnight/75">{artist?.practice}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact?type=Masterclass%20or%20workshop" variant="primary">
                Enquire about masterclasses
              </Button>
              <Button to="/commissions" variant="secondary">
                Collaborate with the studio
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
