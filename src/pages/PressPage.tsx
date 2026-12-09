import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

export function PressPage() {
  return (
    <>
      <PageMeta
        title="Press & Media"
        description="Press and media kit for Ini Brown — biography, high-resolution imagery and interview requests."
        path="/press"
      />
      <PageHero
        eyebrow="Press"
        title="Media kit and press resources."
        description="Approved biography excerpts, portraits and artwork images for editorial use will be available here when authorised."
      />
      <Section>
        <EmptyState
          title="Media kit in preparation"
          description="Downloadable assets and press contacts will be published through the admin content manager. For media enquiries, use the contact form."
          actionLabel="Media enquiry"
          actionTo="/contact"
        />
        <div className="mt-8">
          <Button to="/about" variant="secondary">
            Read artist biography
          </Button>
        </div>
      </Section>
    </>
  )
}
