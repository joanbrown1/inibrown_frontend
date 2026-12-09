import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import type { Collection } from '@/types'
import {
  createAdminCollection,
  deleteAdminCollection,
  fetchAdminCollections,
  updateAdminCollection,
} from '@/services/api/admin'

export function AdminCollectionsPage() {
  const queryClient = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Collection | null>(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [accentColor, setAccentColor] = useState('#2369A8')
  const [published, setPublished] = useState(true)
  const [coverFile, setCoverFile] = useState<File | null>(null)

  const { data: collections = [], isLoading } = useQuery({
    queryKey: ['admin', 'collections'],
    queryFn: fetchAdminCollections,
  })

  const saveMutation = useMutation({
    mutationFn: async () => {
      const fd = new FormData()
      fd.append('title', title.trim())
      fd.append('description', description.trim())
      fd.append('accentColor', accentColor)
      fd.append('published', published ? '1' : '0')
      if (coverFile) fd.append('coverFile', coverFile)
      if (editing) return updateAdminCollection(editing.id, fd)
      return createAdminCollection(fd)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'collections'] })
      void queryClient.invalidateQueries({ queryKey: ['collections'] })
      setModalOpen(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminCollection(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'collections'] })
      void queryClient.invalidateQueries({ queryKey: ['collections'] })
    },
  })

  function openCreate() {
    setEditing(null)
    setTitle('')
    setDescription('')
    setAccentColor('#2369A8')
    setPublished(true)
    setCoverFile(null)
    setModalOpen(true)
  }

  function openEdit(col: Collection) {
    setEditing(col)
    setTitle(col.title)
    setDescription(col.description)
    setAccentColor(col.accentColor)
    setPublished(col.published)
    setCoverFile(null)
    setModalOpen(true)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    saveMutation.mutate()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-midnight">Collections</h2>
          <p className="mt-1 text-sm text-midnight/60">
            Organise artworks into curated thematic collections.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2.5 text-xs font-medium text-ivory transition-colors hover:bg-sunset"
        >
          <Plus className="size-4" />
          <span>New Collection</span>
        </button>
      </div>

      {isLoading ? (
        <p className="text-sm text-midnight/60">Loading collections…</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => (
            <div
              key={col.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-midnight/10 bg-[#fafaf9]"
            >
              <div className="aspect-[16/10] w-full bg-midnight/10">
                {col.coverImage ? (
                  <img
                    src={col.coverImage}
                    alt={col.title}
                    className="size-full object-cover"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2">
                  <span
                    className="size-3 rounded-full"
                    style={{ backgroundColor: col.accentColor }}
                  />
                  <h3 className="font-semibold text-midnight">{col.title}</h3>
                </div>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-midnight/65">
                  {col.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-midnight/8 pt-3">
                  <span className="text-xs font-medium text-midnight/55">
                    {col.artworkCount} published works
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(col)}
                      className="rounded-lg p-1.5 text-midnight/65 hover:bg-midnight/5 hover:text-midnight"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete collection "${col.title}"?`)) {
                          deleteMutation.mutate(col.id)
                        }
                      }}
                      className="rounded-lg p-1.5 text-midnight/55 hover:bg-crimson/10 hover:text-crimson"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {editing ? 'Edit Collection' : 'New Collection'}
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
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Description</span>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-xs font-medium text-midnight/70">
                  <span>Accent Colour</span>
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="h-8 w-10 cursor-pointer rounded border border-midnight/15"
                  />
                </label>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="size-4 accent-sunset"
                  />
                  <span>Published</span>
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Cover Image (optional)</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
                  className="block w-full text-xs text-midnight/70"
                />
              </label>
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
