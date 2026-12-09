import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Search, Star, Trash2, Upload, X } from 'lucide-react'
import type { Artwork, AvailabilityStatus, PublicationStatus } from '@/types'
import {
  createAdminArtwork,
  deleteAdminArtwork,
  fetchAdminArtworks,
  fetchAdminCollections,
  updateAdminArtwork,
} from '@/services/api/admin'

interface ArtworkFormState {
  title: string
  description: string
  medium: string
  mediumDetail: string
  year: string
  width: string
  height: string
  dimensionUnit: 'in' | 'cm'
  sizeLabel: string
  availabilityStatus: AvailabilityStatus
  publicationStatus: PublicationStatus
  priceOnRequest: boolean
  price: string
  currency: string
  featured: boolean
  isHero: boolean
  collectionSlugs: string[]
  imageFile: File | null
}

const emptyForm: ArtworkFormState = {
  title: '',
  description: '',
  medium: 'watercolour',
  mediumDetail: 'Watercolour on paper',
  year: '',
  width: '',
  height: '',
  dimensionUnit: 'in',
  sizeLabel: '',
  availabilityStatus: 'available',
  publicationStatus: 'published',
  priceOnRequest: true,
  price: '',
  currency: 'USD',
  featured: false,
  isHero: false,
  collectionSlugs: [],
  imageFile: null,
}

export function AdminArtworksPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [editing, setEditing] = useState<Artwork | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<ArtworkFormState>(emptyForm)
  const [formError, setFormError] = useState<string | null>(null)

  const { data: artworks = [], isLoading } = useQuery({
    queryKey: ['admin', 'artworks', search, statusFilter],
    queryFn: () => fetchAdminArtworks({ search: search || undefined, status: statusFilter }),
  })

  const { data: collections = [] } = useQuery({
    queryKey: ['admin', 'collections'],
    queryFn: fetchAdminCollections,
  })

  const saveMutation = useMutation({
    mutationFn: async () => {
      const fd = new FormData()
      fd.append('title', form.title.trim())
      if (form.description.trim()) fd.append('description', form.description.trim())
      if (form.medium) fd.append('medium', form.medium)
      if (form.mediumDetail.trim()) fd.append('mediumDetail', form.mediumDetail.trim())
      if (form.year) fd.append('year', form.year)
      if (form.width) fd.append('width', form.width)
      if (form.height) fd.append('height', form.height)
      fd.append('dimensionUnit', form.dimensionUnit)
      if (form.sizeLabel.trim()) fd.append('sizeLabel', form.sizeLabel.trim())
      fd.append('availabilityStatus', form.availabilityStatus)
      fd.append('publicationStatus', form.publicationStatus)
      fd.append('priceOnRequest', form.priceOnRequest ? '1' : '0')
      if (!form.priceOnRequest && form.price) {
        fd.append('price', form.price)
        if (form.currency) fd.append('currency', form.currency)
      }
      fd.append('featured', form.featured ? '1' : '0')
      fd.append('isHero', form.isHero ? '1' : '0')
      fd.append('collectionSlugs', JSON.stringify(form.collectionSlugs))
      if (form.imageFile) {
        fd.append('image', form.imageFile)
      }

      if (editing) {
        return updateAdminArtwork(editing.id, fd)
      }
      return createAdminArtwork(fd)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'artworks'] })
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] })
      void queryClient.invalidateQueries({ queryKey: ['artworks'] })
      setModalOpen(false)
      setEditing(null)
      setForm(emptyForm)
    },
    onError: () => {
      setFormError('Could not save artwork. Check required fields and image size (max 15MB).')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminArtwork(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'artworks'] })
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] })
      void queryClient.invalidateQueries({ queryKey: ['artworks'] })
    },
  })

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setFormError(null)
    setModalOpen(true)
  }

  function openEdit(artwork: Artwork) {
    setEditing(artwork)
    setForm({
      title: artwork.title,
      description: artwork.description ?? '',
      medium: artwork.medium ?? 'watercolour',
      mediumDetail: artwork.mediumDetail ?? '',
      year: artwork.year ? String(artwork.year) : '',
      width: artwork.width ? String(artwork.width) : '',
      height: artwork.height ? String(artwork.height) : '',
      dimensionUnit: artwork.dimensionUnit ?? 'in',
      sizeLabel: artwork.sizeLabel ?? '',
      availabilityStatus: artwork.availabilityStatus,
      publicationStatus: artwork.publicationStatus,
      priceOnRequest: artwork.priceOnRequest,
      price: artwork.price ? String(artwork.price) : '',
      currency: artwork.currency ?? 'USD',
      featured: artwork.featured,
      isHero: Boolean(artwork.isHero),
      collectionSlugs: artwork.collectionSlugs,
      imageFile: null,
    })
    setFormError(null)
    setModalOpen(true)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) {
      setFormError('Title is required.')
      return
    }
    setFormError(null)
    saveMutation.mutate()
  }

  function toggleCollection(slug: string) {
    setForm((prev) => ({
      ...prev,
      collectionSlugs: prev.collectionSlugs.includes(slug)
        ? prev.collectionSlugs.filter((s) => s !== slug)
        : [...prev.collectionSlugs, slug],
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-midnight">Artworks</h2>
          <p className="mt-1 text-sm text-midnight/60">
            {artworks.length} works in catalogue. Upload images, edit metadata, or manage visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2.5 text-xs font-medium text-ivory transition-colors hover:bg-sunset"
        >
          <Plus className="size-4" />
          <span>Add Artwork</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-midnight/40" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, medium or description…"
            className="w-full rounded-xl border border-midnight/15 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-sunset"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-midnight/15 bg-white px-3.5 py-2 text-sm outline-none focus:border-sunset"
        >
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {isLoading ? (
        <p className="text-sm text-midnight/60">Loading artworks…</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-midnight/10">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-midnight/10 bg-[#fafaf9] text-xs uppercase tracking-wider text-midnight/50">
                <th className="px-4 py-3 font-medium">Artwork</th>
                <th className="px-4 py-3 font-medium">Medium / Year</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Availability</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-midnight/8">
              {artworks.map((artwork) => {
                const thumb = artwork.images[0]?.url
                return (
                  <tr key={artwork.id} className="hover:bg-[#fafaf9]/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-12 shrink-0 overflow-hidden rounded-lg border border-midnight/10 bg-midnight/5">
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={artwork.title}
                              className="size-full object-cover"
                              loading="lazy"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate font-medium text-midnight">{artwork.title}</p>
                            {artwork.featured ? (
                              <Star className="size-3.5 shrink-0 fill-gold text-gold" />
                            ) : null}
                          </div>
                          <p className="truncate text-xs text-midnight/50">
                            {artwork.sizeLabel ?? 'Dimensions on request'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-midnight/70">
                      <p className="capitalize">{artwork.medium ?? '—'}</p>
                      <p className="text-midnight/45">{artwork.year ?? 'Undated'}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                          artwork.publicationStatus === 'published'
                            ? 'bg-emerald/10 text-emerald'
                            : 'bg-midnight/10 text-midnight/65'
                        }`}
                      >
                        {artwork.publicationStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs capitalize text-midnight/70">
                      {artwork.availabilityStatus.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(artwork)}
                          className="rounded-lg p-2 text-midnight/65 transition-colors hover:bg-midnight/5 hover:text-midnight"
                          title="Edit"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete "${artwork.title}"?`)) {
                              deleteMutation.mutate(artwork.id)
                            }
                          }}
                          className="rounded-lg p-2 text-midnight/55 transition-colors hover:bg-crimson/10 hover:text-crimson"
                          title="Delete"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-midnight">
                {editing ? `Edit "${editing.title}"` : 'Add New Artwork'}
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
              {formError ? (
                <div className="rounded-xl border border-crimson/25 bg-crimson/5 px-4 py-2.5 text-sm text-crimson">
                  {formError}
                </div>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1 sm:col-span-2">
                  <span className="text-xs font-medium text-midnight/70">Title *</span>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Medium</span>
                  <select
                    value={form.medium}
                    onChange={(e) => setForm({ ...form, medium: e.target.value })}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  >
                    <option value="watercolour">Watercolour</option>
                    <option value="oil">Oil</option>
                    <option value="acrylic">Acrylic</option>
                    <option value="mixed_media">Mixed Media</option>
                    <option value="other">Other</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Year</span>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>

                <label className="block space-y-1 sm:col-span-2">
                  <span className="text-xs font-medium text-midnight/70">Medium Detail</span>
                  <input
                    value={form.mediumDetail}
                    onChange={(e) => setForm({ ...form, mediumDetail: e.target.value })}
                    placeholder="e.g. Watercolour on 300gsm cold-pressed paper"
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Size Label</span>
                  <input
                    value={form.sizeLabel}
                    onChange={(e) => setForm({ ...form, sizeLabel: e.target.value })}
                    placeholder="e.g. 22 × 30 inches"
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>

                <div className="grid grid-cols-3 gap-2">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-midnight/70">Width</span>
                    <input
                      type="number"
                      step="0.1"
                      value={form.width}
                      onChange={(e) => setForm({ ...form, width: e.target.value })}
                      className="w-full rounded-xl border border-midnight/15 px-2.5 py-2 text-sm outline-none focus:border-sunset"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-midnight/70">Height</span>
                    <input
                      type="number"
                      step="0.1"
                      value={form.height}
                      onChange={(e) => setForm({ ...form, height: e.target.value })}
                      className="w-full rounded-xl border border-midnight/15 px-2.5 py-2 text-sm outline-none focus:border-sunset"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-midnight/70">Unit</span>
                    <select
                      value={form.dimensionUnit}
                      onChange={(e) =>
                        setForm({ ...form, dimensionUnit: e.target.value as 'in' | 'cm' })
                      }
                      className="w-full rounded-xl border border-midnight/15 px-2 py-2 text-sm outline-none focus:border-sunset"
                    >
                      <option value="in">in</option>
                      <option value="cm">cm</option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Publication Status</span>
                  <select
                    value={form.publicationStatus}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        publicationStatus: e.target.value as PublicationStatus,
                      })
                    }
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Availability</span>
                  <select
                    value={form.availabilityStatus}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        availabilityStatus: e.target.value as AvailabilityStatus,
                      })
                    }
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  >
                    <option value="available">Available</option>
                    <option value="reserved">Reserved</option>
                    <option value="sold">Sold</option>
                    <option value="not_for_sale">Not for sale</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Description / Write-up</span>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>

              <div>
                <span className="mb-2 block text-xs font-medium text-midnight/70">Collections</span>
                <div className="flex flex-wrap gap-2">
                  {collections.map((col) => {
                    const active = form.collectionSlugs.includes(col.slug)
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => toggleCollection(col.slug)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'border-midnight bg-midnight text-ivory'
                            : 'border-midnight/15 text-midnight/70 hover:border-midnight/40'
                        }`}
                      >
                        {col.title}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="size-4 accent-sunset"
                  />
                  <span>Featured on Homepage</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.priceOnRequest}
                    onChange={(e) => setForm({ ...form, priceOnRequest: e.target.checked })}
                    className="size-4 accent-sunset"
                  />
                  <span>Price on Request</span>
                </label>
              </div>

              {!form.priceOnRequest ? (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-midnight/70">Price</span>
                    <input
                      type="number"
                      step="0.01"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-midnight/70">Currency</span>
                    <input
                      value={form.currency}
                      onChange={(e) => setForm({ ...form, currency: e.target.value })}
                      className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                    />
                  </label>
                </div>
              ) : null}

              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">
                  {editing ? 'Replace Primary Image (optional)' : 'Artwork Image'}
                </span>
                <div className="flex items-center gap-3 rounded-xl border border-dashed border-midnight/20 bg-[#fafaf9] p-3">
                  <Upload className="size-4 text-midnight/50" />
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      setForm({ ...form, imageFile: e.target.files?.[0] ?? null })
                    }
                    className="text-xs text-midnight/70"
                  />
                </div>
              </label>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-midnight/15 px-5 py-2 text-sm font-medium text-midnight/75 hover:bg-midnight/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="rounded-full bg-midnight px-6 py-2 text-sm font-medium text-ivory transition-colors hover:bg-sunset disabled:opacity-60"
                >
                  {saveMutation.isPending ? 'Saving…' : editing ? 'Save Changes' : 'Create Artwork'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}
