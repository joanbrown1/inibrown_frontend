import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { getExhibitions } from '@/services/content'
import { artworkImageUrl } from '@/services/mock/data'

const exhibitionVisuals: Record<string, string> = {
  'the-content-2018': artworkImageUrl('THE_FESTIVAL_CROWD.jpeg'),
  'moods-and-habitat-2022': artworkImageUrl('THE_CORAL_QUEEN.jpeg'),
}

export function ExhibitionsPage() {
  const { data: exhibitions = [] } = useQuery({
    queryKey: ['exhibitions'],
    queryFn: getExhibitions,
  })

  return (
    <>
      <PageMeta
        title="Exhibitions"
        description="Exhibition archive for Ini Brown — solo and group shows across Nigeria and the world."
        path="/exhibitions"
      />
      <PageHero
        eyebrow="Exhibitions"
        title="An archive of presentations."
        description="Verified exhibition records are listed below. Additional shows will be published as documentation becomes available."
        tone="dark"
      />
      <Section>
        <span className="inline-flex items-center rounded-full border border-sunset/20 bg-sunset/8 px-3.5 py-1 text-eyebrow text-sunset">
          Recent Exhibitions
        </span>
        <h2 className="mt-3 font-display text-h2">
          Selected{' '}
          <span className="font-editorial font-normal italic">landmark shows.</span>
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {exhibitions
            .slice()
            .sort((a, b) => b.year - a.year)
            .map((exhibition) => {
              const visual = exhibitionVisuals[exhibition.slug]
              return (
                <article
                  key={exhibition.id}
                  className="group grid overflow-hidden rounded-[2rem] border border-midnight/8 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-[0.42fr_0.58fr]"
                >
                  <div className="relative min-h-[16rem] overflow-hidden bg-midnight">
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
                        View details
                        <ArrowUpRight size={15} aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
        </div>
      </Section>
    </>
  )
}
