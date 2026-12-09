import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions"
        description="Terms and conditions for using the Ini Brown website and digital gallery."
        path="/terms"
      />
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <Section narrow className="space-y-6 text-midnight/80">
        <p>
          These terms will govern use of the Ini Brown website, including browsing of artworks,
          submission of enquiries and access to downloadable materials.
        </p>
        <p>
          Content on this site may not be reproduced without permission. Prices, availability and
          exhibition details are subject to confirmation by the studio.
        </p>
        <p>
          Complete terms are managed through the admin dashboard and will replace this provisional
          notice before public launch.
        </p>
      </Section>
    </>
  )
}
