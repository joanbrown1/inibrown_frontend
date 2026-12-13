import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { HeroSection } from '@/components/home/HeroSection'
import { InternationalJourney } from '@/components/home/InternationalJourney'
import { SelectedWorksShowcase } from '@/components/home/SelectedWorksShowcase'
import {
  getAchievementStats,
  getArtistPhotos,
  getArtistProfile,
  getCollections,
  getExhibitions,
  getFeaturedArtworks,
  getHeroArtworks,
  getPublications,
} from '@/services/content'
import { artworkImageUrl } from '@/services/mock/data'

const statAccents = ['#E66B27', '#38358C', '#15594B', '#2369A8']

const philosophyPillars = [
  {
    title: 'Everyday Humanity',
    text: 'Market women, fishermen, commuters and families rendered with warmth and dignity.',
  },
  {
    title: 'Living Culture',
    text: 'Owambe celebrations, talking drummers, durbars and ancestral masquerades in motion.',
  },
  {
    title: 'African Landscapes',
    text: 'Lagoons at dusk, forest streams and historic Lagos streets alive with light.',
  },
]

const exhibitionEraVisuals: Record<string, string> = {
  'the-content-2018': artworkImageUrl('THE_FESTIVAL_CROWD.jpeg'),
  'moods-and-habitat-2022': artworkImageUrl('THE_CORAL_QUEEN.jpeg'),
}

export function HomePage() {
  const { data: artist } = useQuery({ queryKey: ['artist'], queryFn: getArtistProfile })
  const { data: artistPhotos = [] } = useQuery({
    queryKey: ['artist-photos'],
    queryFn: getArtistPhotos,
  })
  const { data: heroArtworks = [] } = useQuery({
    queryKey: ['hero-artworks'],
    queryFn: getHeroArtworks,
  })
  const { data: featuredArtworks = [] } = useQuery({
    queryKey: ['featured-artworks'],
    queryFn: getFeaturedArtworks,
  })
  const { data: stats = [] } = useQuery({
    queryKey: ['stats'],
    queryFn: getAchievementStats,
  })
  const { data: collections = [] } = useQuery({
    queryKey: ['collections'],
    queryFn: getCollections,
  })
  const { data: exhibitions = [] } = useQuery({
    queryKey: ['exhibitions'],
    queryFn: getExhibitions,
  })
  const { data: publications = [] } = useQuery({
    queryKey: ['publications'],
    queryFn: getPublications,
  })

  const primaryPortrait = artistPhotos[0]
  const secondaryPortrait = artistPhotos[1]

  return (
    <>
      <PageMeta
        title="Ini Brown"
        description="A Lifetime Expressed in Colour. Nigerian master watercolourist Ini Brown — three decades of African art, humanity and cultural legacy."
        path="/"
      />

      {/* Section A: Cinematic hero */}
      <HeroSection
        artworks={heroArtworks}
        tagline={artist?.tagline ?? 'A Lifetime Expressed in Colour.'}
      />

      {/* Section B: Artistic legacy — visual museum bento with artwork & timeline */}
      <Section className="bg-ivory">
        <div className="relative overflow-hidden rounded-[2rem] border border-midnight/10 bg-midnight p-6 text-ivory shadow-2xl sm:p-10 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_15%,rgba(230,107,39,0.28),transparent_45%),radial-gradient(circle_at_90%_85%,rgba(35,105,168,0.28),transparent_50%),radial-gradient(circle_at_55%_10%,rgba(229,182,61,0.16),transparent_40%)]"
          />

          <div className="relative grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Editorial story + 3-step career timeline */}
            <Reveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-eyebrow text-gold">
                  <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                  Artistic Legacy
                </span>
                <h2 className="mt-4 font-display text-h2 text-ivory">
                  Three decades of colour, exhibitions and{' '}
                  <span className="font-editorial font-normal italic text-gold">
                    cultural presence.
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
                  From Federal Polytechnic Auchi to international exhibitions across seven
                  countries, Ini Brown&apos;s practice bridges technical mastery with lived
                  African stories.
                </p>
              </div>

              <ol className="mt-7 space-y-3.5 border-l border-ivory/15 pl-4">
                {[
                  {
                    place: 'Auchi, Edo State',
                    detail: 'First Class Honours, Federal Polytechnic Auchi',
                  },
                  {
                    place: 'England',
                    detail: 'Informal training & research in watercolour',
                  },
                  {
                    place: 'Abuja & 7 Countries',
                    detail: '30+ solo & group exhibitions, studio & mentorship',
                  },
                ].map((step) => (
                  <li key={step.place} className="relative">
                    <span
                      aria-hidden
                      className="absolute -left-[1.3125rem] top-1.5 size-2 rounded-full bg-gold ring-4 ring-midnight"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                      {step.place}
                    </p>
                    <p className="mt-0.5 text-sm text-ivory/80">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Center: Visual artwork centerpiece */}
            <Reveal delay={0.08} className="lg:col-span-4">
              <Link
                to="/gallery"
                className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl border border-ivory/15 bg-black/30 p-5 no-underline"
              >
                <img
                  src={artworkImageUrl('THE_CORAL_QUEEN.jpeg')}
                  alt="The Coral Queen by Ini Brown"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent"
                />
                <div className="relative flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                      Signature Mastery
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-ivory">
                      Watercolour, Oil &amp; Acrylic
                    </p>
                  </div>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-midnight/50 text-ivory backdrop-blur-md transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
                    <ArrowUpRight size={17} aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* Right: Bold pigment-accented stat stack */}
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-3 lg:grid-cols-1">
              {stats.map((stat, index) => {
                const accent = statAccents[index % statAccents.length]
                return (
                  <Reveal key={stat.id} delay={0.05 * index}>
                    <div className="flex h-full items-center justify-between gap-3 rounded-2xl border border-ivory/12 bg-ivory/[0.06] px-4 py-4 backdrop-blur-md transition-colors hover:border-ivory/25 hover:bg-ivory/[0.1]">
                      <div>
                        <p className="font-display text-3xl font-bold leading-none tracking-[-0.04em] text-ivory sm:text-4xl">
                          <AnimatedCounter
                            value={stat.value}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                          />
                        </p>
                        <p className="mt-1.5 text-[11px] font-medium leading-snug text-ivory/65">
                          {stat.label}
                        </p>
                      </div>
                      <span
                        className="h-9 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                        aria-hidden
                      />
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* Section C: Meet the artist — balanced editorial split */}
      <Section className="bg-[#f2efe9]">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-indigo/20 bg-indigo/8 px-3.5 py-1 text-eyebrow text-indigo">
                The Artist
              </span>
              <h2 className="mt-3 font-display text-h2">
                The Man Behind the{' '}
                <span className="font-editorial font-normal italic">Masterpieces.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 text-lead text-midnight/80">{artist?.shortBio}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-3.5 text-midnight/65">{artist?.practice}</p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-midnight/6 bg-white/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo">
                    Training
                  </p>
                  <p className="mt-1 text-sm text-midnight/75">
                    First Class Honours, Federal Polytechnic, Auchi · Watercolour research in
                    England
                  </p>
                </div>
                <div className="rounded-2xl border border-midnight/6 bg-white/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-sunset">
                    Studio Base
                  </p>
                  <p className="mt-1 text-sm text-midnight/75">
                    Abuja, FCT, Nigeria · Painting, exhibiting and mentoring emerging artists
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/about" variant="primary">
                  Discover His Story
                  <ArrowRight size={16} aria-hidden />
                </Button>
                <Button to="/studio" variant="secondary">
                  Visit the Studio
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative pb-10 pr-6 sm:pb-12 sm:pr-10">
              {primaryPortrait ? (
                <div className="overflow-hidden rounded-[2rem] bg-white p-2 shadow-xl">
                  <img
                    src={primaryPortrait.url}
                    alt={primaryPortrait.alt}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
                  />
                </div>
              ) : null}
              {secondaryPortrait ? (
                <div className="absolute bottom-0 right-0 w-2/5 overflow-hidden rounded-3xl bg-white p-1.5 shadow-2xl">
                  <img
                    src={secondaryPortrait.url}
                    alt={secondaryPortrait.alt}
                    loading="lazy"
                    className="aspect-square w-full rounded-[1.15rem] object-cover object-top"
                  />
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Section D: Redesigned Interactive Curatorial Spotlight */}
      <Section>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-terracotta/20 bg-terracotta/8 px-3.5 py-1 text-eyebrow text-terracotta">
              Featured Masterpieces
            </span>
            <h2 className="mt-3 font-display text-h2">
              Selected{' '}
              <span className="font-editorial font-normal italic">original works.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button to="/gallery/virtual" variant="ghost" size="sm">
              Virtual Gallery
            </Button>
            <Button to="/gallery" variant="secondary" size="sm">
              View All 57 Works
              <ArrowRight size={15} aria-hidden />
            </Button>
          </div>
        </div>

        <SelectedWorksShowcase artworks={featuredArtworks} />
      </Section>

      {/* Section E: Explore the collections */}
      <Section className="bg-midnight text-ivory" spaced>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-ivory/15 bg-ivory/10 px-3.5 py-1 text-eyebrow text-gold">
              Explore the Collections
            </span>
            <h2 className="mt-3 max-w-2xl font-display text-h2">
              Three pathways into a{' '}
              <span className="font-editorial font-normal italic text-gold">
                lifetime of painting.
              </span>
            </h2>
          </Reveal>
          <Button to="/collections" variant="inverse" size="sm">
            All collections
          </Button>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <Reveal key={collection.id} delay={0.06 * index}>
              <article
                className="group relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-ivory/10 shadow-xl"
                style={{
                  background: `linear-gradient(160deg, ${collection.accentColor}38, #0e0e10 80%)`,
                }}
              >
                {collection.coverImage ? (
                  <img
                    src={collection.coverImage}
                    alt={collection.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-55"
                  />
                ) : null}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/20"
                />

                <div className="relative z-10 p-6">
                  <span className="inline-flex rounded-full border border-ivory/15 bg-midnight/50 px-3.5 py-1 text-xs font-medium text-gold backdrop-blur-md">
                    {collection.artworkCount} artworks
                  </span>
                </div>

                <div className="relative z-10 p-6 pt-0">
                  <h3 className="font-display text-h3">{collection.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                    {collection.description}
                  </p>
                  <Button
                    to={`/collections/${collection.slug}`}
                    variant="inverse"
                    size="sm"
                    className="mt-5"
                  >
                    Explore collection
                    <ArrowUpRight size={15} aria-hidden />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Section F: Artistic philosophy */}
      <Section className="watercolor-wash">
        <div className="grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-xl">
              <img
                src={artworkImageUrl('THE_STREAM_FISHERMAN.jpeg')}
                alt="The Stream Fisherman by Ini Brown — Watercolour on Paper"
                loading="lazy"
                className="w-full rounded-[1.5rem] object-contain"
              />
            </div>
            <p className="mt-3 text-xs font-medium text-midnight/50">
              The Stream Fisherman · Watercolour on Paper · 2024
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="inline-flex items-center rounded-full border border-emerald/20 bg-emerald/8 px-3.5 py-1 text-eyebrow text-emerald">
              Artistic Philosophy
            </span>
            <h2 className="mt-3 font-display text-h2">
              Humanity Through the Eyes of an{' '}
              <span className="font-editorial font-normal italic">Artist.</span>
            </h2>
            <p className="mt-5 text-lead text-midnight/80">{artist?.philosophy}</p>

            <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
              {philosophyPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-midnight/6 bg-white/80 p-4 shadow-xs"
                >
                  <h3 className="font-display text-sm font-semibold text-midnight">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-midnight/65">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Section G: Redesigned From Nigeria to the World (Interactive Atlas) */}
      <Section>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-ocean/20 bg-ocean/8 px-3.5 py-1 text-eyebrow text-ocean">
              International Journey
            </span>
            <h2 className="mt-3 font-display text-h2">
              From Nigeria to the{' '}
              <span className="font-editorial font-normal italic">World.</span>
            </h2>
          </Reveal>
          <p className="max-w-md text-sm text-midnight/60">
            Over three decades of solo and group exhibitions across Africa, Europe and the
            United States.
          </p>
        </div>
        <InternationalJourney exhibitions={exhibitions} />
      </Section>

      {/* Section H: Redesigned Landmark Exhibitions Spotlight */}
      <Section className="bg-[#f2efe9]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-crimson/20 bg-crimson/8 px-3.5 py-1 text-eyebrow text-crimson">
              Exhibitions
            </span>
            <h2 className="mt-3 font-display text-h2">
              Spotlight on{' '}
              <span className="font-editorial font-normal italic">landmark shows.</span>
            </h2>
          </div>
          <Button to="/exhibitions" variant="primary" size="sm">
            Full exhibition archive
            <ArrowRight size={15} aria-hidden />
          </Button>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {exhibitions.map((exhibition) => {
            const visual = exhibitionEraVisuals[exhibition.slug]
            return (
              <article
                key={exhibition.id}
                className="group grid overflow-hidden rounded-[2rem] border border-midnight/8 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-[0.42fr_0.58fr]"
              >
                <div className="relative min-h-[15rem] overflow-hidden bg-midnight">
                  {visual ? (
                    <img
                      src={visual}
                      alt={`${exhibition.title} (${exhibition.year})`}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/25 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <span className="font-display text-4xl font-bold leading-none tracking-tight text-ivory">
                      {exhibition.year}
                    </span>
                    <span className="rounded-full border border-ivory/20 bg-midnight/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-gold backdrop-blur-md">
                      {exhibition.type}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-h3 text-midnight">
                      <Link
                        to={`/exhibitions/${exhibition.slug}`}
                        className="no-underline transition-colors group-hover:text-sunset"
                      >
                        {exhibition.title}
                      </Link>
                    </h3>
                    {(exhibition.venue || exhibition.city) && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-midnight/55">
                        <MapPin size={13} className="shrink-0 text-sunset" aria-hidden />
                        {[exhibition.venue, exhibition.city, exhibition.country]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    )}
                    <p className="mt-3.5 text-sm leading-relaxed text-midnight/70">
                      {exhibition.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-midnight/8 pt-4">
                    <Link
                      to={`/exhibitions/${exhibition.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight no-underline transition-colors group-hover:text-sunset"
                    >
                      Explore exhibition
                      <ArrowUpRight size={15} aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Section>

      {/* Section I: Publications */}
      <Section>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-indigo/20 bg-indigo/8 px-3.5 py-1 text-eyebrow text-indigo">
              Publications &amp; Recognition
            </span>
            <h2 className="mt-3 font-display text-h2">
              Documented in African art literature.
            </h2>
          </div>
          <Button to="/recognition" variant="secondary" size="sm">
            View all recognition
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {publications.map((publication) => (
            <article
              key={publication.id}
              className="flex items-start gap-4 rounded-3xl border border-midnight/6 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              {publication.coverImage ? (
                <div className="w-24 shrink-0 overflow-hidden rounded-xl bg-midnight/5">
                  <img
                    src={publication.coverImage}
                    alt={`Cover of ${publication.title}`}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col">
                {publication.year ? (
                  <p className="text-xs font-semibold text-sunset">{publication.year}</p>
                ) : null}
                <h3 className="mt-1 font-display text-base font-semibold leading-snug">
                  {publication.title}
                </h3>
                {publication.author ? (
                  <p className="mt-1.5 text-xs text-midnight/60">{publication.author}</p>
                ) : null}
                {publication.publisher ? (
                  <p className="mt-1 text-[11px] text-midnight/45">{publication.publisher}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Section J: Modern rounded Commission CTA */}
      <Section spaced={false} className="pb-16">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-midnight px-8 py-14 text-ivory shadow-2xl sm:px-14 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(230,107,39,0.55),transparent_55%),radial-gradient(ellipse_at_15%_90%,rgba(56,53,140,0.45),transparent_55%)]"
          />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center rounded-full border border-ivory/20 bg-ivory/10 px-3.5 py-1 text-eyebrow text-gold backdrop-blur-md">
                Commissions &amp; Acquisitions
              </span>
              <h2 className="mt-4 font-display text-h1">
                Let Art Become Part of{' '}
                <span className="font-editorial font-normal italic text-gold">
                  Your Story.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-lead text-ivory/80">
                Available for private commissions, artwork acquisitions, exhibitions,
                masterclasses and cultural collaborations in Nigeria and internationally.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button to="/commissions" variant="primary" size="lg">
                Commission an Artwork
              </Button>
              <Button to="/contact" variant="inverse" size="lg">
                Contact the Artist
              </Button>
              <Button
                to="/gallery"
                variant="ghost"
                size="lg"
                className="text-ivory hover:bg-ivory/10"
              >
                Explore Available Works
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
