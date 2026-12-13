import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import worldAtlas from 'world-atlas/countries-110m.json'
import { ArrowUpRight, Globe2, MapPin } from 'lucide-react'
import type { Exhibition } from '@/types'
import { cn } from '@/utils/cn'

type InternationalJourneyProps = {
  exhibitions: Exhibition[]
}

interface CountryPin {
  name: string
  isoNumeric: string
  region: string
  coordinates: [number, number] // [lon, lat]
  labelDx: number
  labelDy: number
  labelAnchor: 'start' | 'middle' | 'end'
}

const countryPins: CountryPin[] = [
  {
    name: 'United States',
    isoNumeric: '840',
    region: 'North America',
    coordinates: [-98.5, 39.8],
    labelDx: 0,
    labelDy: -13,
    labelAnchor: 'middle',
  },
  {
    name: 'England',
    isoNumeric: '826',
    region: 'Europe',
    coordinates: [-1.5, 52.8],
    labelDx: -12,
    labelDy: -5,
    labelAnchor: 'end',
  },
  {
    name: 'France',
    isoNumeric: '250',
    region: 'Europe',
    coordinates: [2.2, 46.6],
    labelDx: -10,
    labelDy: 14,
    labelAnchor: 'end',
  },
  {
    name: 'Germany',
    isoNumeric: '276',
    region: 'Europe',
    coordinates: [10.4, 51.2],
    labelDx: 12,
    labelDy: 5,
    labelAnchor: 'start',
  },
  {
    name: 'Sweden',
    isoNumeric: '752',
    region: 'Northern Europe',
    coordinates: [16.5, 61.5],
    labelDx: 12,
    labelDy: -6,
    labelAnchor: 'start',
  },
  {
    name: 'Nigeria',
    isoNumeric: '566',
    region: 'West Africa · Home Base',
    coordinates: [7.49, 9.08],
    labelDx: -12,
    labelDy: 5,
    labelAnchor: 'end',
  },
  {
    name: 'South Africa',
    isoNumeric: '710',
    region: 'Southern Africa',
    coordinates: [25.0, -29.0],
    labelDx: 12,
    labelDy: 5,
    labelAnchor: 'start',
  },
]

const pinByIso = new Map(countryPins.map((p) => [p.isoNumeric, p]))

const MAP_WIDTH = 960
const MAP_HEIGHT = 480

export function InternationalJourney({ exhibitions }: InternationalJourneyProps) {
  const [selected, setSelected] = useState<string>('Nigeria')
  const activePin = countryPins.find((c) => c.name === selected) ?? countryPins[5]
  const matching = exhibitions.filter(
    (e) => e.country.toLowerCase() === selected.toLowerCase(),
  )

  const mapData = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection
    }>
    const allCountries = feature(topology, topology.objects.countries)
    // Exclude Antarctica (010) so the inhabited continents fill the frame generously
    const visibleFeatures = allCountries.features.filter(
      (f) => String(f.id) !== '010',
    )

    const projection = geoNaturalEarth1().fitExtent(
      [
        [14, 18],
        [MAP_WIDTH - 14, MAP_HEIGHT - 14],
      ],
      { type: 'FeatureCollection', features: visibleFeatures },
    )
    const pathGenerator = geoPath(projection)

    const countryPaths = visibleFeatures.map((f) => {
      const iso = String(f.id ?? '').padStart(3, '0')
      return {
        id: iso,
        d: pathGenerator(f) ?? '',
        pin: pinByIso.get(iso),
      }
    })

    const graticulePath = pathGenerator(geoGraticule10()) ?? ''

    const nigeria = countryPins.find((p) => p.name === 'Nigeria')!
    const projectedPins = countryPins.map((pin) => {
      const coords = projection(pin.coordinates) ?? [0, 0]
      const arcPath =
        pin.name !== 'Nigeria'
          ? pathGenerator({
              type: 'LineString',
              coordinates: [nigeria.coordinates, pin.coordinates],
            }) ?? ''
          : ''
      return {
        ...pin,
        x: coords[0],
        y: coords[1],
        arcPath,
      }
    })

    return { countryPaths, graticulePath, projectedPins }
  }, [])

  return (
    <div className="mt-8 overflow-hidden rounded-[2rem] border border-midnight/10 bg-midnight text-ivory shadow-2xl">
      <div className="grid lg:grid-cols-[1.22fr_0.78fr]">
        {/* Geographically Accurate Interactive World Map (Natural Earth 110m) */}
        <div className="relative min-w-0 overflow-hidden border-b border-ivory/10 p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_58%,rgba(35,105,168,0.26),transparent_65%),radial-gradient(circle_at_24%_32%,rgba(230,107,39,0.14),transparent_55%)]"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-ivory/70">
              <Globe2 size={15} className="text-gold" aria-hidden />
              <span>7 Countries · 30+ Exhibitions</span>
            </div>
            <span className="rounded-full border border-ivory/15 bg-ivory/8 px-3 py-1 text-[11px] font-medium text-gold">
              Select a country or pin
            </span>
          </div>

          <div className="relative mt-4">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label="Accurate world map of Ini Brown's international exhibitions across 7 countries"
            >
              {/* Subtle geographic graticule */}
              <path
                d={mapData.graticulePath}
                fill="none"
                stroke="rgba(250,248,244,0.055)"
                strokeWidth="0.7"
              />

              {/* Real Natural Earth country polygons */}
              <g>
                {mapData.countryPaths.map(({ id, d, pin }) => {
                  const isHighlighted = Boolean(pin)
                  const isSelected = pin?.name === selected
                  return (
                    <path
                      key={id}
                      d={d}
                      onClick={pin ? () => setSelected(pin.name) : undefined}
                      className={cn(
                        'transition-colors duration-300',
                        isHighlighted && 'cursor-pointer',
                      )}
                      fill={
                        isSelected
                          ? 'rgba(229,182,61,0.55)'
                          : isHighlighted
                            ? 'rgba(230,107,39,0.32)'
                            : 'rgba(250,248,244,0.1)'
                      }
                      stroke={
                        isSelected
                          ? '#E5B63D'
                          : isHighlighted
                            ? 'rgba(230,107,39,0.75)'
                            : 'rgba(250,248,244,0.16)'
                      }
                      strokeWidth={isSelected ? 1.15 : isHighlighted ? 0.85 : 0.45}
                    />
                  )
                })}
              </g>

              {/* Great-circle geodesic arcs from Abuja, Nigeria to exhibition countries */}
              <g>
                {mapData.projectedPins
                  .filter((p) => p.arcPath)
                  .map((pin) => {
                    const active = pin.name === selected
                    return (
                      <path
                        key={pin.name}
                        d={pin.arcPath}
                        fill="none"
                        stroke={active ? '#E5B63D' : 'rgba(230,107,39,0.45)'}
                        strokeWidth={active ? 2.1 : 1.1}
                        strokeDasharray={active ? undefined : '4 4'}
                        strokeLinecap="round"
                      />
                    )
                  })}
              </g>

              {/* Interactive country pins */}
              <g>
                {mapData.projectedPins.map((pin) => {
                  const active = pin.name === selected
                  const isHome = pin.name === 'Nigeria'
                  return (
                    <g
                      key={pin.name}
                      className="cursor-pointer"
                      onClick={() => setSelected(pin.name)}
                    >
                      {active ? (
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r="15"
                          fill="rgba(229,182,61,0.22)"
                        />
                      ) : null}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={active ? 6.5 : isHome ? 5.5 : 4.5}
                        fill={active || isHome ? '#E5B63D' : '#E66B27'}
                        stroke="#0E0E10"
                        strokeWidth="1.8"
                      />
                      <text
                        x={pin.x + pin.labelDx}
                        y={pin.y + pin.labelDy}
                        textAnchor={pin.labelAnchor}
                        fill={active ? '#FAF8F4' : 'rgba(250,248,244,0.78)'}
                        fontSize={active ? '12.5' : '11'}
                        fontWeight={active ? '600' : '500'}
                        style={{ paintOrder: 'stroke' }}
                        stroke="#0E0E10"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      >
                        {pin.name}
                      </text>
                    </g>
                  )
                })}
              </g>
            </svg>
          </div>

          {/* Country quick-select pills */}
          <div
            className="relative mt-4 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Exhibition countries"
          >
            {countryPins.map((pin) => {
              const active = selected === pin.name
              return (
                <button
                  key={pin.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(pin.name)}
                  className={cn(
                    'min-h-9 rounded-full border px-3.5 text-xs font-medium transition-all',
                    active
                      ? 'border-gold bg-gold text-midnight shadow-sm'
                      : 'border-ivory/15 bg-ivory/6 text-ivory/80 hover:border-ivory/35 hover:text-ivory',
                  )}
                >
                  {pin.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Details Panel */}
        <div className="flex flex-col justify-between p-6 sm:p-8" role="tabpanel">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/8 px-3 py-1 text-xs font-medium text-gold">
              <MapPin size={13} aria-hidden />
              {activePin.region}
            </div>

            <h3 className="mt-4 font-display text-h2 text-ivory">{selected}</h3>

            {matching.length > 0 ? (
              <div className="mt-6 space-y-4">
                {matching.map((exhibition) => (
                  <article
                    key={exhibition.id}
                    className="rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-4 transition-colors hover:border-ivory/25"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-gold">{exhibition.year}</span>
                      <span className="uppercase tracking-[0.1em] text-ivory/50">
                        {exhibition.type} Exhibition
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-display text-lg font-semibold text-ivory">
                      <Link
                        to={`/exhibitions/${exhibition.slug}`}
                        className="no-underline hover:text-gold"
                      >
                        {exhibition.title}
                      </Link>
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/70">
                      {exhibition.description}
                    </p>
                    {exhibition.venue ? (
                      <p className="mt-2 text-[11px] text-ivory/45">
                        {[exhibition.venue, exhibition.city].filter(Boolean).join(', ')}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-5">
                <p className="text-sm leading-relaxed text-ivory/75">
                  Ini Brown has exhibited his work in {selected} as part of over 30 solo and
                  group exhibitions spanning about four decades.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ivory/50">
                  Detailed venue and date records for {selected} will be added here as archival
                  documentation is published.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-ivory/10 pt-5">
            <Link
              to="/exhibitions"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gold no-underline hover:underline"
            >
              Open full exhibition archive
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
