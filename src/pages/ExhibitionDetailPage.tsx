import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { EmptyState } from '@/components/ui/EmptyState'
import { exhibitionDetailsBySlug } from '@/content/exhibitionDetails'
import { getExhibitionBySlug } from '@/services/content'

function formatExhibitionDates(start?: string | null, end?: string | null): string | null {
  if (!start && !end) return null
  const opts: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }
  const startLabel = start ? new Date(`${start}T12:00:00`).toLocaleDateString('en-GB', opts) : null
  const endLabel = end ? new Date(`${end}T12:00:00`).toLocaleDateString('en-GB', opts) : null
  if (startLabel && endLabel) return `${startLabel} – ${endLabel}`
  return startLabel ?? endLabel
}

export function ExhibitionDetailPage() {
  const { slug = '' } = useParams()
  const { data: exhibition } = useQuery({
    queryKey: ['exhibition', slug],
    queryFn: () => getExhibitionBySlug(slug),
    enabled: Boolean(slug),
  })

  const extras = exhibitionDetailsBySlug[slug]
  const dateLabel = formatExhibitionDates(exhibition?.startDate, exhibition?.endDate)
  const location = [exhibition?.venue, exhibition?.city, exhibition?.country]
    .filter(Boolean)
    .join(', ')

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
        description={extras?.subtitle ?? exhibition?.description}
      />
      <Section>
        {exhibition ? (
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="space-y-8">
              <div className="space-y-3 text-midnight/75">
                {location ? (
                  <p className="inline-flex items-start gap-2 text-sm font-medium text-midnight/70">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-sunset" aria-hidden />
                    <span>{location}</span>
                  </p>
                ) : null}
                {dateLabel ? (
                  <p className="inline-flex items-start gap-2 text-sm font-medium text-midnight/70">
                    <CalendarDays size={16} className="mt-0.5 shrink-0 text-sunset" aria-hidden />
                    <span>{dateLabel}</span>
                  </p>
                ) : null}
              </div>

              <div className="space-y-4 text-base leading-relaxed text-midnight/80">
                {(extras?.body ?? [exhibition.description]).map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>

              {extras?.programme?.length ? (
                <div className="rounded-[1.75rem] border border-midnight/10 bg-white p-6 sm:p-8">
                  <h2 className="font-display text-h3 text-midnight">Opening programme</h2>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-midnight/75">
                    {extras.programme.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sunset" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {extras?.highlights?.length ? (
                <div>
                  <h2 className="font-display text-h3 text-midnight">Selected works from the show</h2>
                  <p className="mt-2 max-w-2xl text-sm text-midnight/60">
                    Titles, mediums and notes drawn from the Africa&apos;s Splendour exhibition
                    brochure.
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {extras.highlights.map((work) => (
                      <article
                        key={work.title}
                        className="rounded-3xl border border-midnight/8 bg-[#f7f4ee] p-5"
                      >
                        <h3 className="font-display text-lg text-midnight">{work.title}</h3>
                        <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-sunset">
                          {work.medium}
                        </p>
                        <p className="mt-1 text-xs text-midnight/50">{work.size}</p>
                        {work.note ? (
                          <p className="mt-3 text-sm leading-relaxed text-midnight/70">{work.note}</p>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}

              <Link
                to="/exhibitions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-midnight no-underline hover:text-sunset"
              >
                <ArrowLeft size={15} aria-hidden />
                All exhibitions
              </Link>
            </div>

            <aside className="space-y-6">
              {extras?.visual ? (
                <div className="overflow-hidden rounded-[2rem] border border-midnight/8 bg-midnight shadow-lg">
                  <img
                    src={extras.visual}
                    alt={`${exhibition.title} exhibition visual`}
                    className="aspect-[4/5] w-full object-cover opacity-90"
                    loading="lazy"
                  />
                </div>
              ) : null}

              {extras?.facts?.length ? (
                <div className="rounded-[1.75rem] border border-midnight/10 bg-white p-6">
                  <h2 className="text-eyebrow text-sunset">Exhibition facts</h2>
                  <dl className="mt-5 space-y-4">
                    {extras.facts.map((fact) => (
                      <div key={fact.label} className="border-b border-midnight/8 pb-4 last:border-0 last:pb-0">
                        <dt className="text-xs font-medium uppercase tracking-[0.08em] text-midnight/45">
                          {fact.label}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-midnight/80">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              {extras?.credits?.length ? (
                <div className="rounded-[1.75rem] border border-midnight/10 bg-[#f7f4ee] p-6">
                  <h2 className="text-eyebrow text-sunset">Credits</h2>
                  <dl className="mt-5 space-y-3 text-sm text-midnight/75">
                    {extras.credits.map((credit) => (
                      <div key={credit.label}>
                        <dt className="text-xs uppercase tracking-[0.08em] text-midnight/45">
                          {credit.label}
                        </dt>
                        <dd className="mt-1">{credit.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : (
                !extras?.facts?.length && (
                  <EmptyState
                    title="Exhibition media coming soon"
                    description="Photographs, posters, catalogues and related artworks can be attached from the admin exhibition manager."
                    actionLabel="All exhibitions"
                    actionTo="/exhibitions"
                  />
                )
              )}
            </aside>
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
