import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { PageMeta } from '@/components/seo/PageMeta'
import { PageHero } from '@/components/pages/PageHero'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { getSiteSettings, submitEnquiry } from '@/services/content'
import {
  buildEnquiryWhatsAppMessage,
  formatWhatsAppDisplay,
  whatsappChatUrl,
} from '@/lib/whatsapp'

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.email('Enter a valid email address'),
  phone: z.string().optional(),
  country: z.string().min(2, 'Please enter your country'),
  organisation: z.string().optional(),
  enquiryType: z.string().min(1, 'Select an enquiry type'),
  artworkReference: z.string().optional(),
  message: z.string().min(10, 'Please share a little more detail'),
  privacyConsent: z.boolean().refine((value) => value === true, {
    message: 'Consent is required to send your enquiry',
  }),
})

type EnquiryFormValues = z.infer<typeof enquirySchema>

const enquiryTypes = [
  'Purchase original artwork',
  'Commission private artwork',
  'Commission a portrait',
  'Corporate artwork acquisition',
  'Exhibition invitation',
  'Masterclass or workshop',
  'Cultural collaboration',
  'Media enquiry',
  'Private viewing',
  'General enquiry',
]

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const prefilledType = searchParams.get('type') ?? ''
  const prefilledTitle = searchParams.get('title') ?? ''

  const { data: settings } = useQuery({
    queryKey: ['site-settings'],
    queryFn: getSiteSettings,
  })

  const studioEmail = settings?.email ?? 'brownini4@gmail.com'
  const studioPhone = settings?.phone ?? '+234 8023277734'
  const studioWhatsApp = settings?.whatsapp || whatsappChatUrl(studioPhone)
  const studioAddress = settings?.address ?? 'Abuja, FCT, Nigeria'
  const whatsappDisplay = formatWhatsAppDisplay(studioPhone)

  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      enquiryType: enquiryTypes.includes(prefilledType) ? prefilledType : '',
      artworkReference: prefilledTitle,
    },
  })

  function openWhatsApp(url: string) {
    const opened = window.open(url, '_blank', 'noopener,noreferrer')
    if (!opened) {
      window.location.href = url
    }
  }

  async function onSubmit(values: EnquiryFormValues) {
    setSubmitError(null)
    const waUrl = whatsappChatUrl(
      studioPhone,
      buildEnquiryWhatsAppMessage(values),
    )

    try {
      await submitEnquiry(values)
    } catch {
      setSubmitError(
        `We could not save your enquiry right now. Please try again, email ${studioEmail}, or message the studio on WhatsApp.`,
      )
      return
    }

    openWhatsApp(waUrl)
    setSubmitted(true)
    reset()
  }

  return (
    <>
      <PageMeta
        title="Contact"
        description="Contact Ini Brown for acquisitions, commissions, exhibitions, media and collaborations."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Begin a conversation."
        description="Collectors, institutions and collaborators are welcome. Enquiries reach the studio by email, WhatsApp and the admin desk."
      />
      <Section narrow>
        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-midnight/8 bg-white p-6 shadow-xs">
            <div>
              <p className="text-eyebrow text-sunset">Direct Studio Email</p>
              <a
                href={`mailto:${studioEmail}`}
                className="mt-1 block font-display text-xl font-semibold text-midnight no-underline hover:text-sunset"
              >
                {studioEmail}
              </a>
              <p className="mt-1 text-xs text-midnight/55">{studioAddress}</p>
            </div>
            <a
              href={`mailto:${studioEmail}`}
              className="inline-flex min-h-11 items-center justify-center self-start rounded-full border border-midnight/15 px-5 text-sm font-medium text-midnight no-underline transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory"
            >
              Email Directly
            </a>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-midnight/8 bg-white p-6 shadow-xs">
            <div>
              <p className="text-eyebrow text-sunset">Studio WhatsApp</p>
              <a
                href={studioWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block font-display text-xl font-semibold text-midnight no-underline hover:text-sunset"
              >
                {whatsappDisplay}
              </a>
              <p className="mt-1 text-xs text-midnight/55">Messages &amp; studio enquiries</p>
            </div>
            <a
              href={studioWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center self-start rounded-full border border-midnight/15 px-5 text-sm font-medium text-midnight no-underline transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>

        {submitted ? (
          <div
            className="rounded-3xl border border-emerald/30 bg-emerald/5 px-6 py-10"
            role="status"
            aria-live="polite"
          >
            <h2 className="font-display text-h3">Thank you</h2>
            <p className="mt-4 text-midnight/75">
              Your enquiry has been saved for the studio and prepared in WhatsApp. Send the
              WhatsApp message to complete delivery to {whatsappDisplay}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                variant="primary"
                onClick={() => openWhatsApp(whatsappChatUrl(studioPhone))}
              >
                Open WhatsApp again
              </Button>
              <Button variant="secondary" onClick={() => setSubmitted(false)}>
                Send another enquiry
              </Button>
            </div>
          </div>
        ) : (
          <form
            id="enquiry-form"
            className="space-y-6"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {submitError ? (
              <div
                className="rounded-2xl border border-crimson/30 bg-crimson/5 px-4 py-3 text-sm text-crimson"
                role="alert"
              >
                {submitError}
              </div>
            ) : null}

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full name" error={errors.fullName?.message}>
                <input
                  className={inputClass}
                  autoComplete="name"
                  {...register('fullName')}
                />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input
                  type="email"
                  className={inputClass}
                  autoComplete="email"
                  {...register('email')}
                />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <input
                  type="tel"
                  className={inputClass}
                  autoComplete="tel"
                  {...register('phone')}
                />
              </Field>
              <Field label="Country" error={errors.country?.message}>
                <input
                  className={inputClass}
                  autoComplete="country-name"
                  {...register('country')}
                />
              </Field>
            </div>

            <Field label="Organisation (optional)" error={errors.organisation?.message}>
              <input className={inputClass} {...register('organisation')} />
            </Field>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Enquiry type" error={errors.enquiryType?.message}>
                <select className={inputClass} {...register('enquiryType')}>
                  <option value="">Select an option</option>
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Artwork of interest (optional)" error={errors.artworkReference?.message}>
                <input
                  className={inputClass}
                  placeholder="e.g. The Fisherman"
                  {...register('artworkReference')}
                />
              </Field>
            </div>

            <Field label="Message" error={errors.message?.message}>
              <textarea className={`${inputClass} min-h-40`} rows={6} {...register('message')} />
            </Field>

            <label className="flex items-start gap-3 text-sm text-midnight/75">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-sunset"
                {...register('privacyConsent')}
              />
              <span>
                I consent to the processing of my details for the purpose of this enquiry, in
                accordance with the privacy policy. Submitting saves your enquiry for the studio
                and opens WhatsApp to {whatsappDisplay}.
              </span>
            </label>
            {errors.privacyConsent ? (
              <p className="text-sm text-crimson">{errors.privacyConsent.message}</p>
            ) : null}

            <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send enquiry'}
            </Button>
          </form>
        )}
      </Section>
    </>
  )
}

const inputClass =
  'w-full min-h-12 rounded-2xl border border-midnight/15 bg-white/80 px-4 py-3 text-midnight outline-none transition-colors focus:border-sunset focus:bg-white'

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-midnight/80">{label}</span>
      {children}
      {error ? <span className="block text-sm text-crimson">{error}</span> : null}
    </label>
  )
}
