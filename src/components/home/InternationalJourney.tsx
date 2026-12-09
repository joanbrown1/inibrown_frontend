import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Globe2, MapPin } from 'lucide-react'
import type { Exhibition } from '@/types'
import { cn } from '@/utils/cn'

type InternationalJourneyProps = {
  exhibitions: Exhibition[]
}

const countryPins = [
  { name: 'United States', region: 'North America', x: 215, y: 175 },
  { name: 'England', region: 'Europe', x: 472, y: 132 },
  { name: 'France', region: 'Europe', x: 484, y: 158 },
  { name: 'Germany', region: 'Europe', x: 512, y: 140 },
  { name: 'Sweden', region: 'Northern Europe', x: 530, y: 98 },
  { name: 'Nigeria', region: 'West Africa · Home Base', x: 506, y: 268 },
  { name: 'South Africa', region: 'Southern Africa', x: 556, y: 375 },
] as const

export function InternationalJourney({ exhibitions }: InternationalJourneyProps) {
  const [selected, setSelected] = useState<string>('Nigeria')
  const activePin = countryPins.find((c) => c.name === selected) ?? countryPins[5]
  const matching = exhibitions.filter(
    (e) => e.country.toLowerCase() === selected.toLowerCase(),
  )

  return (
    <div className="mt-8 overflow-hidden rounded-[2rem] border border-midnight/10 bg-midnight text-ivory shadow-2xl">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        {/* Interactive Artistic World Map */}
        <div className="relative min-w-0 overflow-hidden border-b border-ivory/10 p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(35,105,168,0.28),transparent_65%),radial-gradient(circle_at_25%_35%,rgba(230,107,39,0.18),transparent_55%)]"
          />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-ivory/70">
              <Globe2 size={15} className="text-gold" aria-hidden />
              <span>7 Countries · 30+ Exhibitions</span>
            </div>
            <span className="rounded-full border border-ivory/15 bg-ivory/8 px-3 py-1 text-[11px] font-medium text-gold">
              Click a pin or country
            </span>
          </div>

          {/* Stylized continent map with interactive exhibition pins */}
          <div className="relative mt-4">
            <svg
              viewBox="0 0 960 460"
              className="h-auto w-full"
              role="img"
              aria-label="Map of Ini Brown's international exhibitions across 7 countries"
            >
              {/* Subtle graticule lines */}
              {[110, 220, 330].map((y) => (
                <line
                  key={y}
                  x1="20"
                  y1={y}
                  x2="940"
                  y2={y}
                  stroke="rgba(250,248,244,0.06)"
                  strokeDasharray="4 6"
                />
              ))}

              {/* Simplified clean continental silhouettes */}
              <g fill="rgba(250,248,244,0.11)" stroke="rgba(250,248,244,0.16)" strokeWidth="1">
                {/* North America */}
                <path d="M90,95 L180,75 L270,95 L295,145 L255,205 L210,225 L165,205 L115,155 Z" />
                {/* South America */}
                <path d="M235,245 L295,255 L325,310 L290,395 L255,410 L235,345 L220,285 Z" />
                {/* Europe */}
                <path d="M445,105 L520,75 L595,95 L585,155 L525,175 L460,170 L445,135 Z" />
                {/* Africa */}
                <path d="M445,195 L535,188 L605,235 L615,295 L575,392 L525,392 L495,315 L445,265 Z" />
                {/* Asia */}
                <path d="M595,90 L765,95 L845,155 L825,235 L735,260 L645,225 L595,165 Z" />
                {/* Australia */}
                <path d="M750,310 L835,315 L855,375 L785,390 L740,360 Z" />
              </g>

              {/* Connecting arcs from Nigeria to international destinations */}
              {countryPins
                .filter((p) => p.name !== 'Nigeria')
                .map((pin) => {
                  const active = pin.name === selected
                  const midX = (506 + pin.x) / 2
                  const midY = Math.min(268, pin.y) - 42
                  return (
                    <path
                      key={pin.name}
                      d={`M506,268 Q${midX},${midY} ${pin.x},${pin.y}`}
                      fill="none"
                      stroke={active ? '#E5B63D' : 'rgba(230,107,39,0.35)'}
                      strokeWidth={active ? 2.2 : 1.2}
                      strokeDasharray={active ? undefined : '4 4'}
                    />
                  )
                })}

              {/* Interactive pins */}
              {countryPins.map((pin) => {
                const active = pin.name === selected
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
                        r="16"
                        fill="rgba(229,182,61,0.22)"
                      />
                    ) : null}
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={active ? 7 : 5}
                      fill={active ? '#E5B63D' : '#E66B27'}
                      stroke="#0E0E10"
                      strokeWidth="2"
                    />
                    <text
                      x={pin.x}
                      y={pin.y - 12}
                      textAnchor="middle"
                      fill={active ? '#FAF8F4' : 'rgba(250,248,244,0.68)'}
                      fontSize={active ? '12' : '10.5'}
                      fontWeight={active ? '600' : '400'}
                    >
                      {pin.name}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Country quick-select pills */}
          <div className="relative mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Exhibition countries">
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
                  group exhibitions spanning three decades.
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
