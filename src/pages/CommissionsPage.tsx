import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

const enquiryTypes = [
  'Commission private artwork',
  'Commission a portrait',
  'Corporate artwork acquisition',
  'Exhibition invitation',
  'Masterclass or workshop',
  'Cultural collaboration',
]

export function CommissionsPage() {
  return (
    <>
      <PageMeta
        title="Commissions"
        description="Commission original artwork by Ini Brown — private works, portraits, corporate acquisitions and collaborations."
        path="/commissions"
      />
      <PageHero
        eyebrow="Private Commissions"
        title="Let Art Become Part of Your Story."
        description="Available for private commissions, artwork acquisitions, exhibitions, masterclasses and cultural collaborations in Nigeria and internationally."
        tone="dark"
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-h3">Commission pathways</h2>
              <ul className="mt-8 space-y-4">
                {enquiryTypes.map((type) => (
                  <li key={type} className="border-l-2 border-sunset pl-4 text-midnight/80">
                    {type}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-midnight/10 bg-[#f3eee2] p-8 shadow-sm">
              <h2 className="font-display text-h3">Begin an enquiry</h2>
              <p className="mt-4 text-midnight/70">
                Share your vision, preferred medium and timeframe. The full enquiry form with
                validation and email notifications is connected in Phase 3–5. For now, use the
                contact page to send a message.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary">
                  Open enquiry form
                </Button>
                <Button to="/gallery" variant="secondary">
                  Browse available works
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
