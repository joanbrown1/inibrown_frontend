import type {
  AdminOverview,
  AdminUser,
  Artwork,
  Collection,
  Enquiry,
  EnquiryStatus,
  Exhibition,
  Publication,
  SiteSettings,
} from '@/types'
import { apiClient, ensureCsrfCookie } from './client'

export async function loginAdmin(email: string, password: string): Promise<AdminUser> {
  await ensureCsrfCookie()
  const { data } = await apiClient.post<{ user: AdminUser }>('/auth/login', {
    email,
    password,
    remember: true,
  })
  return data.user
}

export async function logoutAdmin(): Promise<void> {
  await apiClient.post('/auth/logout')
}

export async function fetchAuthUser(): Promise<AdminUser | null> {
  try {
    const { data } = await apiClient.get<{ user: AdminUser }>('/auth/user')
    return data.user
  } catch {
    return null
  }
}

export async function fetchAdminOverview(): Promise<AdminOverview> {
  const { data } = await apiClient.get<AdminOverview>('/admin/overview')
  return data
}

// Artworks
export async function fetchAdminArtworks(params?: {
  search?: string
  status?: string
}): Promise<Artwork[]> {
  const { data } = await apiClient.get<Artwork[]>('/admin/artworks', { params })
  return data
}

export async function createAdminArtwork(formData: FormData): Promise<Artwork> {
  const { data } = await apiClient.post<Artwork>('/admin/artworks', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function updateAdminArtwork(
  id: string,
  formData: FormData,
): Promise<Artwork> {
  const { data } = await apiClient.post<Artwork>(`/admin/artworks/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function deleteAdminArtwork(id: string): Promise<void> {
  await apiClient.delete(`/admin/artworks/${id}`)
}

// Collections
export async function fetchAdminCollections(): Promise<Collection[]> {
  const { data } = await apiClient.get<Collection[]>('/admin/collections')
  return data
}

export async function createAdminCollection(formData: FormData): Promise<Collection> {
  const { data } = await apiClient.post<Collection>('/admin/collections', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function updateAdminCollection(
  id: string,
  formData: FormData,
): Promise<Collection> {
  const { data } = await apiClient.post<Collection>(`/admin/collections/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function deleteAdminCollection(id: string): Promise<void> {
  await apiClient.delete(`/admin/collections/${id}`)
}

// Exhibitions
export async function fetchAdminExhibitions(): Promise<Exhibition[]> {
  const { data } = await apiClient.get<Exhibition[]>('/admin/exhibitions')
  return data
}

export async function createAdminExhibition(
  payload: Omit<Exhibition, 'id' | 'slug'> & { slug?: string },
): Promise<Exhibition> {
  const { data } = await apiClient.post<Exhibition>('/admin/exhibitions', payload)
  return data
}

export async function updateAdminExhibition(
  id: string,
  payload: Omit<Exhibition, 'id' | 'slug'> & { slug?: string },
): Promise<Exhibition> {
  const { data } = await apiClient.put<Exhibition>(`/admin/exhibitions/${id}`, payload)
  return data
}

export async function deleteAdminExhibition(id: string): Promise<void> {
  await apiClient.delete(`/admin/exhibitions/${id}`)
}

// Publications
export async function fetchAdminPublications(): Promise<Publication[]> {
  const { data } = await apiClient.get<Publication[]>('/admin/publications')
  return data
}

export async function createAdminPublication(formData: FormData): Promise<Publication> {
  const { data } = await apiClient.post<Publication>('/admin/publications', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function updateAdminPublication(
  id: string,
  formData: FormData,
): Promise<Publication> {
  const { data } = await apiClient.post<Publication>(`/admin/publications/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function deleteAdminPublication(id: string): Promise<void> {
  await apiClient.delete(`/admin/publications/${id}`)
}

// Enquiries
export async function fetchAdminEnquiries(status?: string): Promise<Enquiry[]> {
  const { data } = await apiClient.get<Enquiry[]>('/admin/enquiries', {
    params: status && status !== 'all' ? { status } : undefined,
  })
  return data
}

export async function updateAdminEnquiry(
  id: string,
  payload: { status?: EnquiryStatus; adminNotes?: string | null },
): Promise<Enquiry> {
  const { data } = await apiClient.patch<Enquiry>(`/admin/enquiries/${id}`, payload)
  return data
}

export async function deleteAdminEnquiry(id: string): Promise<void> {
  await apiClient.delete(`/admin/enquiries/${id}`)
}

// Settings
export async function fetchAdminSettings(): Promise<SiteSettings> {
  const { data } = await apiClient.get<SiteSettings>('/admin/settings')
  return data
}

export async function updateAdminSettings(payload: SiteSettings): Promise<SiteSettings> {
  const { data } = await apiClient.put<SiteSettings>('/admin/settings', payload)
  return data
}
