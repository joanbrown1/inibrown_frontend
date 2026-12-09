import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Privacy policy for the Ini Brown digital art platform."
        path="/privacy-policy"
      />
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <Section narrow className="prose-like space-y-6 text-midnight/80">
        <p>
          This privacy policy will describe how personal information submitted through enquiry
          forms and the administrative dashboard is collected, stored and protected.
        </p>
        <p>
          Full legal copy is editable via the admin content manager. Until final counsel-approved
          text is published, only essential enquiry data required to respond to messages is
          intended to be processed.
        </p>
        <p>
          Artwork images and artist materials remain the intellectual property of Ini Brown or
          their respective rights holders.
        </p>
      </Section>
    </>
  )
}
