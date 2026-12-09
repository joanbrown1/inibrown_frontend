import { useQuery } from '@tanstack/react-query'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import {
  getArtistPhotos,
  getArtistProfile,
  getExhibitions,
  getPublications,
} from '@/services/content'
import { exhibitionCountries } from '@/services/mock/data'

export function AboutPage() {
  const { data: artist } = useQuery({ queryKey: ['artist'], queryFn: getArtistProfile })
  const { data: photos = [] } = useQuery({
    queryKey: ['artist-photos'],
    queryFn: getArtistPhotos,
  })
  const { data: exhibitions = [] } = useQuery({
    queryKey: ['exhibitions'],
    queryFn: getExhibitions,
  })
  const { data: publications = [] } = useQuery({
    queryKey: ['publications'],
    queryFn: getPublications,
  })

  if (!artist) return null

  return (
    <>
      <PageMeta
        title="About the Artist"
        description="Meet Ini Brown — Nigerian master watercolourist based in Abuja, with over three decades of artistic excellence."
        path="/about"
      />
      <PageHero
        eyebrow="About the Artist"
        title="The Man Behind the Masterpieces."
        description={artist.shortBio}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div className="space-y-6">
            {artist.fullBio.map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)}>
                <p className="text-lead text-midnight/80">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            {photos[0] ? (
              <div className="overflow-hidden rounded-3xl bg-midnight/5 shadow-lg">
                <img
                  src={photos[0].url}
                  alt={photos[0].alt}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            ) : null}
          </Reveal>
        </div>
      </Section>

      <Section className="bg-[#f3eee2]">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {photos[1] ? (
            <Reveal>
              <div className="overflow-hidden rounded-3xl bg-midnight/5 shadow-lg">
                <img
                  src={photos[1].url}
                  alt={photos[1].alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </Reveal>
          ) : null}
          <div>
            <p className="text-eyebrow text-indigo">Education &amp; Development</p>
            <h2 className="mt-4 font-display text-h2">Formal training and lifelong study.</h2>
            <ul className="mt-10 space-y-5">
              {artist.education.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-gold pl-5 text-lead text-midnight/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <p className="text-eyebrow text-emerald">Artistic Philosophy</p>
        <h2 className="mt-4 max-w-3xl font-display text-h2">
          Humanity Through the Eyes of an Artist.
        </h2>
        <p className="mt-8 max-w-3xl text-lead text-midnight/75">{artist.philosophy}</p>
      </Section>

      <Section className="bg-midnight text-ivory">
        <p className="text-eyebrow text-gold">Career Milestones</p>
        <h2 className="mt-4 font-display text-h2">Exhibitions that shaped the journey.</h2>
        <div className="mt-12 space-y-10">
          {exhibitions.map((exhibition) => (
            <article key={exhibition.id} className="grid gap-2 md:grid-cols-[6rem_1fr]">
              <p className="font-display text-3xl text-gold">{exhibition.year}</p>
              <div>
                <h3 className="font-editorial text-2xl">{exhibition.title}</h3>
                <p className="mt-2 text-ivory/70">{exhibition.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <p className="text-eyebrow text-ocean">International Exhibitions</p>
        <h2 className="mt-4 font-display text-h2">Countries of presentation.</h2>
        <ul className="mt-10 flex flex-wrap gap-3">
          {exhibitionCountries.map((country) => (
            <li key={country} className="border border-midnight/15 px-4 py-3">
              {country}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-[#efe8d8]">
        <p className="text-eyebrow text-crimson">Publications &amp; Recognition</p>
        <h2 className="mt-4 font-display text-h2">Referenced in African art literature.</h2>
        <ul className="mt-10 space-y-6">
          {publications.map((publication) => (
            <li key={publication.id}>
              <h3 className="font-editorial text-2xl">{publication.title}</h3>
              {publication.author ? (
                <p className="mt-1 text-midnight/60">{publication.author}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <p className="text-eyebrow text-sunset">Current Practice</p>
        <h2 className="mt-4 font-display text-h2">Painting, exhibiting and mentoring.</h2>
        <p className="mt-6 max-w-3xl text-lead text-midnight/75">{artist.practice}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/commissions" variant="primary" size="lg">
            Commission an Artwork
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Start a Collaboration
          </Button>
        </div>
      </Section>
    </>
  )
}
