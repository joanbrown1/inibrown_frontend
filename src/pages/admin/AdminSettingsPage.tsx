import { useEffect, useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import { fetchAdminSettings, updateAdminSettings } from '@/services/api/admin'
import { invalidateSiteBundle } from '@/services/content'

export function AdminSettingsPage() {
  const queryClient = useQueryClient()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [instagram, setInstagram] = useState('')
  const [address, setAddress] = useState('')
  const [saved, setSaved] = useState(false)

  const { data: settings, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: fetchAdminSettings,
  })

  useEffect(() => {
    if (!settings) return
    setEmail(settings.email ?? '')
    setPhone(settings.phone ?? '')
    setWhatsapp(settings.whatsapp ?? '')
    setInstagram(settings.instagram ?? '')
    setAddress(settings.address ?? '')
  }, [settings])

  const saveMutation = useMutation({
    mutationFn: () =>
      updateAdminSettings({
        email: email.trim() || null,
        phone: phone.trim() || null,
        whatsapp: whatsapp.trim() || null,
        instagram: instagram.trim() || null,
        address: address.trim() || null,
      }),
    onSuccess: () => {
      invalidateSiteBundle()
      void queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] })
      void queryClient.invalidateQueries({ queryKey: ['site-settings'] })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    },
  })

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    saveMutation.mutate()
  }

  if (isLoading) {
    return <p className="text-sm text-midnight/60">Loading settings…</p>
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-midnight">Studio &amp; Site Settings</h2>
        <p className="mt-1 text-sm text-midnight/60">
          Contact channels configured here appear automatically on the public Contact page,
          navigation menu and footer.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block space-y-1">
          <span className="text-xs font-medium text-midnight/70">WhatsApp Link</span>
          <input
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="https://wa.me/2348023277734"
            className="w-full rounded-xl border border-midnight/15 px-3.5 py-2.5 text-sm outline-none focus:border-sunset"
          />
          <span className="text-[11px] text-midnight/45">
            Primary public contact. Enquiry form messages open this WhatsApp chat.
          </span>
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-midnight/70">WhatsApp / Studio Phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 8023277734"
            className="w-full rounded-xl border border-midnight/15 px-3.5 py-2.5 text-sm outline-none focus:border-sunset"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-midnight/70">Studio Location / Address</span>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Abuja, FCT, Nigeria"
            className="w-full rounded-xl border border-midnight/15 px-3.5 py-2.5 text-sm outline-none focus:border-sunset"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-midnight/70">Internal Email (admin notifications)</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="brownini4@gmail.com"
            className="w-full rounded-xl border border-midnight/15 px-3.5 py-2.5 text-sm outline-none focus:border-sunset"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-midnight/70">Instagram URL (optional)</span>
          <input
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            placeholder="https://instagram.com/..."
            className="w-full rounded-xl border border-midnight/15 px-3.5 py-2.5 text-sm outline-none focus:border-sunset"
          />
        </label>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={saveMutation.isPending}
            className="rounded-full bg-midnight px-6 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-sunset disabled:opacity-60"
          >
            {saveMutation.isPending ? 'Saving…' : 'Save Settings'}
          </button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald">
              <Check className="size-4" />
              Saved
            </span>
          ) : null}
        </div>
      </form>
    </div>
  )
}
