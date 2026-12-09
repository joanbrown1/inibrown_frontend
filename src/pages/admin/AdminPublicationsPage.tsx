import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import type { Publication } from '@/types'
import {
  createAdminPublication,
  deleteAdminPublication,
  fetchAdminPublications,
  updateAdminPublication,
} from '@/services/api/admin'

export function AdminPublicationsPage() {
  const queryClient = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Publication | null>(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publisher, setPublisher] = useState('')
  const [year, setYear] = useState('')
  const [description, setDescription] = useState('')
  const [published, setPublished] = useState(true)
  const [coverFile, setCoverFile] = useState<File | null>(null)

  const { data: publications = [], isLoading } = useQuery({
    queryKey: ['admin', 'publications'],
    queryFn: fetchAdminPublications,
  })

  const saveMutation = useMutation({
    mutationFn: () => {
      const fd = new FormData()
      fd.append('title', title.trim())
      if (author.trim()) fd.append('author', author.trim())
      if (publisher.trim()) fd.append('publisher', publisher.trim())
      if (year) fd.append('year', year)
      if (description.trim()) fd.append('description', description.trim())
      fd.append('published', published ? '1' : '0')
      if (coverFile) fd.append('coverFile', coverFile)
      if (editing) return updateAdminPublication(editing.id, fd)
      return createAdminPublication(fd)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'publications'] })
      void queryClient.invalidateQueries({ queryKey: ['publications'] })
      setModalOpen(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminPublication(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'publications'] })
      void queryClient.invalidateQueries({ queryKey: ['publications'] })
    },
  })

  function openCreate() {
    setEditing(null)
    setTitle('')
    setAuthor('')
    setPublisher('')
    setYear('')
    setDescription('')
    setPublished(true)
    setCoverFile(null)
    setModalOpen(true)
  }

  function openEdit(item: Publication) {
    setEditing(item)
    setTitle(item.title)
    setAuthor(item.author ?? '')
    setPublisher(item.publisher ?? '')
    setYear(item.year ? String(item.year) : '')
    setDescription(item.description ?? '')
    setPublished(item.published)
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
          <h2 className="text-xl font-semibold text-midnight">Publications &amp; Recognition</h2>
          <p className="mt-1 text-sm text-midnight/60">
            Manage books, catalogues and monographs featuring Ini Brown.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2.5 text-xs font-medium text-ivory transition-colors hover:bg-sunset"
        >
          <Plus className="size-4" />
          <span>Add Publication</span>
        </button>
      </div>

      {isLoading ? (
        <p className="text-sm text-midnight/60">Loading publications…</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publications.map((pub) => (
            <div
              key={pub.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-midnight/10 bg-[#fafaf9]"
            >
              <div className="flex h-48 items-center justify-center bg-midnight/5 p-4">
                {pub.coverImage ? (
                  <img
                    src={pub.coverImage}
                    alt={pub.title}
                    className="max-h-full max-w-full rounded object-contain shadow-xs"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs text-midnight/50">
                  {[pub.publisher, pub.year].filter(Boolean).join(' · ')}
                </p>
                <h3 className="mt-1 font-semibold text-midnight">{pub.title}</h3>
                {pub.author ? (
                  <p className="mt-0.5 text-xs text-midnight/65">{pub.author}</p>
                ) : null}
                <p className="mt-2 line-clamp-3 flex-1 text-xs text-midnight/65">
                  {pub.description}
                </p>
                <div className="mt-4 flex justify-end gap-1 border-t border-midnight/8 pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(pub)}
                    className="rounded-lg p-1.5 text-midnight/65 hover:bg-midnight/5 hover:text-midnight"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete "${pub.title}"?`)) {
                        deleteMutation.mutate(pub.id)
                      }
                    }}
                    className="rounded-lg p-1.5 text-midnight/55 hover:bg-crimson/10 hover:text-crimson"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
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
                {editing ? 'Edit Publication' : 'Add Publication'}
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
                <span className="text-xs font-medium text-midnight/70">Author / Editor</span>
                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>
              <div className="grid grid-cols-3 gap-3">
                <label className="col-span-2 block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Publisher</span>
                  <input
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-midnight/70">Year</span>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Description</span>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-midnight/15 px-3.5 py-2 text-sm outline-none focus:border-sunset"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-midnight/70">Cover Image</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
                  className="block w-full text-xs text-midnight/70"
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
