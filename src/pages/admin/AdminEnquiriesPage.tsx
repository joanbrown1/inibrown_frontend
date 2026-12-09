import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Mail, Trash2 } from 'lucide-react'
import type { Enquiry, EnquiryStatus } from '@/types'
import {
  deleteAdminEnquiry,
  fetchAdminEnquiries,
  updateAdminEnquiry,
} from '@/services/api/admin'

const statuses: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'replied', label: 'Replied' },
  { value: 'archived', label: 'Archived' },
]

export function AdminEnquiriesPage() {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({})

  const { data: enquiries = [], isLoading } = useQuery({
    queryKey: ['admin', 'enquiries', filter],
    queryFn: () => fetchAdminEnquiries(filter),
  })

  const selected: Enquiry | undefined =
    enquiries.find((e) => e.id === selectedId) ?? enquiries[0]

  const updateMutation = useMutation({
    mutationFn: (vars: { id: string; status?: EnquiryStatus; adminNotes?: string }) =>
      updateAdminEnquiry(vars.id, { status: vars.status, adminNotes: vars.adminNotes }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'enquiries'] })
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminEnquiry(id),
    onSuccess: () => {
      setSelectedId(null)
      void queryClient.invalidateQueries({ queryKey: ['admin', 'enquiries'] })
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] })
    },
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-midnight">Enquiries Inbox</h2>
          <p className="mt-1 text-sm text-midnight/60">
            Collector, commission and exhibition enquiries submitted from the website.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {statuses.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setFilter(s.value)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === s.value
                  ? 'bg-midnight text-ivory'
                  : 'bg-midnight/5 text-midnight/70 hover:bg-midnight/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <p className="text-sm text-midnight/60">Loading enquiries…</p>
      ) : enquiries.length === 0 ? (
        <div className="rounded-2xl border border-midnight/10 bg-[#fafaf9] p-10 text-center">
          <p className="text-sm text-midnight/60">No enquiries in this view yet.</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="max-h-[65vh] divide-y divide-midnight/8 overflow-y-auto rounded-2xl border border-midnight/10">
            {enquiries.map((item) => {
              const active = selected?.id === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`block w-full p-4 text-left transition-colors ${
                    active ? 'bg-midnight text-ivory' : 'bg-white hover:bg-[#fafaf9]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-sm font-semibold">{item.fullName}</p>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                        active
                          ? 'bg-white/15 text-ivory'
                          : item.status === 'new'
                            ? 'bg-sunset/15 text-sunset'
                            : 'bg-midnight/10 text-midnight/65'
                      }`}
                    >
                      {item.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p
                    className={`mt-1 truncate text-xs ${
                      active ? 'text-ivory/75' : 'text-midnight/60'
                    }`}
                  >
                    {item.enquiryType}
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      active ? 'text-ivory/55' : 'text-midnight/45'
                    }`}
                  >
                    {item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}
                  </p>
                </button>
              )
            })}
          </div>

          {selected ? (
            <div className="space-y-5 rounded-2xl border border-midnight/10 bg-[#fafaf9] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-midnight/10 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-midnight">{selected.fullName}</h3>
                  <p className="text-xs text-midnight/60">
                    {selected.email}
                    {selected.phone ? ` · ${selected.phone}` : ''}
                    {selected.country ? ` · ${selected.country}` : ''}
                  </p>
                  {selected.organisation ? (
                    <p className="text-xs text-midnight/55">{selected.organisation}</p>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.enquiryType}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-midnight px-3.5 py-1.5 text-xs font-medium text-ivory no-underline hover:bg-sunset"
                  >
                    <Mail className="size-3.5" />
                    <span>Reply via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Delete this enquiry?')) {
                        deleteMutation.mutate(selected.id)
                      }
                    }}
                    className="rounded-full p-2 text-midnight/55 hover:bg-crimson/10 hover:text-crimson"
                    title="Delete enquiry"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                <span className="rounded-full bg-white px-3 py-1 font-medium text-midnight/80 shadow-2xs">
                  Type: {selected.enquiryType}
                </span>
                {selected.artworkReference ? (
                  <span className="rounded-full bg-sunset/10 px-3 py-1 font-medium text-sunset">
                    Artwork: {selected.artworkReference}
                  </span>
                ) : null}
              </div>

              <div className="rounded-2xl bg-white p-4 text-sm leading-relaxed text-midnight/85 whitespace-pre-wrap">
                {selected.message}
              </div>

              <div className="grid gap-4 border-t border-midnight/10 pt-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Status</span>
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      updateMutation.mutate({
                        id: selected.id,
                        status: e.target.value as EnquiryStatus,
                      })
                    }
                    className="w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  >
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                </label>
              </div>

              <div className="space-y-2">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Internal Studio Notes</span>
                  <textarea
                    rows={3}
                    value={notesDraft[selected.id] ?? selected.adminNotes ?? ''}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [selected.id]: e.target.value }))
                    }
                    placeholder="Private notes for the studio team…"
                    className="w-full rounded-xl border border-midnight/15 bg-white px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    updateMutation.mutate({
                      id: selected.id,
                      adminNotes: notesDraft[selected.id] ?? selected.adminNotes ?? '',
                    })
                  }
                  disabled={updateMutation.isPending}
                  className="rounded-full bg-midnight px-4 py-2 text-xs font-medium text-ivory hover:bg-sunset disabled:opacity-60"
                >
                  {updateMutation.isPending ? 'Saving…' : 'Save Notes'}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
