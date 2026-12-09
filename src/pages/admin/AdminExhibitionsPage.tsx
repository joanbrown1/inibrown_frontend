import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import type { Exhibition } from '@/types'
import {
  createAdminExhibition,
  deleteAdminExhibition,
  fetchAdminExhibitions,
  updateAdminExhibition,
} from '@/services/api/admin'

export function AdminExhibitionsPage() {
  const queryClient = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Exhibition | null>(null)
  const [title, setTitle] = useState('')
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [type, setType] = useState<'solo' | 'group'>('solo')
  const [venue, setVenue] = useState('')
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('Nigeria')
  const [description, setDescription] = useState('')
  const [featured, setFeatured] = useState(true)
  const [published, setPublished] = useState(true)

  const { data: exhibitions = [], isLoading } = useQuery({
    queryKey: ['admin', 'exhibitions'],
    queryFn: fetchAdminExhibitions,
  })

  const saveMutation = useMutation({
    mutationFn: () => {
      const payload = {
        title: title.trim(),
        year: Number(year),
        type,
        venue: venue.trim() || null,
        city: city.trim() || null,
        country: country.trim(),
        description: description.trim(),
        featured,
        published,
      }
      if (editing) return updateAdminExhibition(editing.id, payload)
      return createAdminExhibition(payload)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'exhibitions'] })
      void queryClient.invalidateQueries({ queryKey: ['exhibitions'] })
      setModalOpen(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminExhibition(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'exhibitions'] })
      void queryClient.invalidateQueries({ queryKey: ['exhibitions'] })
    },
  })

  function openCreate() {
    setEditing(null)
    setTitle('')
    setYear(String(new Date().getFullYear()))
    setType('solo')
    setVenue('')
    setCity('')
    setCountry('Nigeria')
    setDescription('')
    setFeatured(true)
    setPublished(true)
    setModalOpen(true)
  }

  function openEdit(item: Exhibition) {
    setEditing(item)
    setTitle(item.title)
    setYear(String(item.year))
    setType(item.type)
    setVenue(item.venue ?? '')
    setCity(item.city ?? '')
    setCountry(item.country)
    setDescription(item.description)
    setFeatured(item.featured)
    setPublished(item.published)
    setModalOpen(true)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim() || !country.trim()) return
    saveMutation.mutate()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-midnight">Exhibitions</h2>
          <p className="mt-1 text-sm text-midnight/60">
            Manage solo and group exhibitions displayed across the site.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2.5 text-xs font-medium text-ivory transition-colors hover:bg-sunset"
        >
          <Plus className="size-4" />
          <span>Add Exhibition</span>
        </button>
      </div>

      {isLoading ? (
        <p className="text-sm text-midnight/60">Loading exhibitions…</p>
      ) : (
        <div className="space-y-3">
          {exhibitions.map((ex) => (
            <div
              key={ex.id}
              className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-midnight/10 bg-[#fafaf9] p-5"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-midnight px-2.5 py-0.5 text-xs font-medium text-ivory">
                    {ex.year}
                  </span>
                  <span className="rounded-full bg-sunset/10 px-2.5 py-0.5 text-xs font-medium capitalize text-sunset">
                    {ex.type}
                  </span>
                  {!ex.published ? (
                    <span className="rounded-full bg-midnight/10 px-2.5 py-0.5 text-xs text-midnight/60">
                      Draft
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-base font-semibold text-midnight">{ex.title}</h3>
                <p className="text-xs text-midnight/60">
                  {[ex.venue, ex.city, ex.country].filter(Boolean).join(' · ')}
                </p>
                <p className="mt-2 text-sm text-midnight/75">{ex.description}</p>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => openEdit(ex)}
                  className="rounded-lg p-2 text-midnight/65 hover:bg-midnight/5 hover:text-midnight"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete exhibition "${ex.title}"?`)) {
                      deleteMutation.mutate(ex.id)
                    }
                  }}
                  className="rounded-lg p-2 text-midnight/55 hover:bg-crimson/10 hover:text-crimson"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {editing ? 'Edit Exhibition' : 'Add Exhibition'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 text-midnight/60 hover:bg-midnight/5"
              >
                <X className="size-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Title *</span>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Year *</span>
                  <input
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Type *</span>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'solo' | 'group')}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  >
                    <option value="solo">Solo</option>
                    <option value="group">Group</option>
                  </select>
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Venue</span>
                <input
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">City</span>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Country *</span>
                  <input
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Description</span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>
              <div className="flex gap-5 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="size-4 accent-sunset"
                  />
                  <span>Featured</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="size-4 accent-sunset"
                  />
                  <span>Published</span>
                </label>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-midnight/15 px-5 py-2 text-sm font-medium text-midnight/75"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="rounded-full bg-midnight px-6 py-2 text-sm font-medium text-ivory hover:bg-sunset disabled:opacity-60"
                >
                  {saveMutation.isPending ? 'Saving…' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}
