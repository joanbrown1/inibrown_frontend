import type {
  AchievementStat,
  ArtistPhoto,
  ArtistProfile,
  Artwork,
  ArtworkFilters,
  Collection,
  Enquiry,
  EnquirySubmissionPayload,
  Exhibition,
  Publication,
  SiteSettings,
} from '@/types'
import { apiClient } from './api/client'
import {
  achievementStats as mockStats,
  artistPhotos as mockArtistPhotos,
  artistProfile as mockArtist,
  collections as mockCollections,
  exhibitions as mockExhibitions,
  heroArtworks as mockHeroArtworks,
  publications as mockPublications,
  publishedArtworks as mockArtworks,
  siteSettings as mockSettings,
} from './mock/data'

export type DataSource = 'mock' | 'api'

export function getDataSource(): DataSource {
  const value = import.meta.env.VITE_DATA_SOURCE
  return value === 'mock' ? 'mock' : 'api'
}

interface SiteBundle {
  artistProfile: ArtistProfile
  artistPhotos: ArtistPhoto[]
  achievementStats: AchievementStat[]
  settings: SiteSettings
}

let siteBundlePromise: Promise<SiteBundle> | null = null

async function fetchSiteBundle(): Promise<SiteBundle> {
  if (!siteBundlePromise) {
    siteBundlePromise = apiClient
      .get<SiteBundle>('/site')
      .then((res) => res.data)
      .catch((err) => {
        siteBundlePromise = null
        throw err
      })
  }
  return siteBundlePromise
}

export function invalidateSiteBundle(): void {
  siteBundlePromise = null
}

export async function getArtistProfile(): Promise<ArtistProfile> {
  if (getDataSource() === 'mock') return mockArtist
  const bundle = await fetchSiteBundle()
  return bundle.artistProfile
}

export async function getArtistPhotos(): Promise<ArtistPhoto[]> {
  if (getDataSource() === 'mock') return mockArtistPhotos
  const bundle = await fetchSiteBundle()
  return bundle.artistPhotos
}

export async function getAchievementStats(): Promise<AchievementStat[]> {
  if (getDataSource() === 'mock') return mockStats
  const bundle = await fetchSiteBundle()
  return bundle.achievementStats
}

export async function getHeroArtworks(): Promise<Artwork[]> {
  if (getDataSource() === 'mock') return mockHeroArtworks
  const { data } = await apiClient.get<Artwork[]>('/hero-artworks')
  return data
}

export async function getFeaturedArtworks(): Promise<Artwork[]> {
  if (getDataSource() === 'mock') return mockArtworks.filter((a) => a.featured)
  const { data } = await apiClient.get<Artwork[]>('/artworks', {
    params: { featured: 1 },
  })
  return data
}

export async function getVirtualGalleryArtworks(): Promise<Artwork[]> {
  if (getDataSource() === 'mock') {
    const featured = mockArtworks.filter((a) => a.featured)
    const rest = mockArtworks.filter((a) => !a.featured).slice(0, 12)
    return [...featured, ...rest]
  }
  const all = await getArtworks({ sort: 'curated' })
  const featured = all.filter((a) => a.featured)
  const rest = all.filter((a) => !a.featured).slice(0, 12)
  return [...featured, ...rest]
}

export async function getArtworks(filters?: ArtworkFilters): Promise<Artwork[]> {
  if (getDataSource() === 'api') {
    const { data } = await apiClient.get<Artwork[]>('/artworks', {
      params: {
        category: filters?.category,
        collection: filters?.collection,
        search: filters?.search,
        sort: filters?.sort,
      },
    })
    return data
  }

  let result = [...mockArtworks]

  if (filters?.collection) {
    result = result.filter((a) => a.collectionSlugs.includes(filters.collection!))
  }

  if (filters?.category && filters.category !== 'all') {
    const cat = filters.category.toLowerCase()
    if (cat === 'watercolour' || cat === 'oil' || cat === 'acrylic') {
      result = result.filter((a) => a.medium?.toLowerCase() === cat)
    } else if (cat === 'portraits') {
      result = result.filter((a) => a.collectionSlugs.includes('portraiture'))
    } else if (cat === 'available') {
      result = result.filter((a) => a.availabilityStatus === 'available')
    } else if (cat === 'sold') {
      result = result.filter((a) => a.availabilityStatus === 'sold')
    } else if (cat === 'featured') {
      result = result.filter((a) => a.featured)
    }
  }

  if (filters?.search?.trim()) {
    const q = filters.search.trim().toLowerCase()
    result = result.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.description?.toLowerCase().includes(q) ?? false) ||
        (a.mediumDetail?.toLowerCase().includes(q) ?? false) ||
        (a.year ? String(a.year).includes(q) : false) ||
        a.collectionSlugs.some((s) => s.toLowerCase().includes(q)),
    )
  }

  switch (filters?.sort) {
    case 'newest':
      result.sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
      break
    case 'oldest':
      result.sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999))
      break
    case 'title':
      result.sort((a, b) => a.title.localeCompare(b.title))
      break
    case 'curated':
    default:
      result.sort((a, b) => a.displayOrder - b.displayOrder)
      break
  }

  return result
}

interface ArtworkDetailResponse {
  artwork: Artwork
  previous: Artwork | null
  next: Artwork | null
  related: Artwork[]
}

const artworkDetailCache = new Map<string, Promise<ArtworkDetailResponse | null>>()

function fetchArtworkDetail(slug: string): Promise<ArtworkDetailResponse | null> {
  if (!artworkDetailCache.has(slug)) {
    const promise = apiClient
      .get<ArtworkDetailResponse>(`/artworks/${encodeURIComponent(slug)}`)
      .then((res) => res.data)
      .catch(() => null)
    artworkDetailCache.set(slug, promise)
    // Clear cache entry after 30s so admin edits show up quickly
    setTimeout(() => artworkDetailCache.delete(slug), 30_000)
  }
  return artworkDetailCache.get(slug)!
}

export async function getArtworkBySlug(slug: string): Promise<Artwork | undefined> {
  if (getDataSource() === 'mock') {
    return mockArtworks.find((a) => a.slug === slug)
  }
  const detail = await fetchArtworkDetail(slug)
  return detail?.artwork
}

export async function getArtworkNeighbors(
  slug: string,
): Promise<{ previous?: Artwork; next?: Artwork }> {
  if (getDataSource() === 'mock') {
    const index = mockArtworks.findIndex((a) => a.slug === slug)
    if (index === -1) return {}
    return {
      previous: index > 0 ? mockArtworks[index - 1] : undefined,
      next: index < mockArtworks.length - 1 ? mockArtworks[index + 1] : undefined,
    }
  }
  const detail = await fetchArtworkDetail(slug)
  return {
    previous: detail?.previous ?? undefined,
    next: detail?.next ?? undefined,
  }
}

export async function getRelatedArtworks(slug: string, limit = 4): Promise<Artwork[]> {
  if (getDataSource() === 'mock') {
    const current = mockArtworks.find((a) => a.slug === slug)
    if (!current) return mockArtworks.slice(0, limit)
    const sameCollection = mockArtworks.filter(
      (a) =>
        a.slug !== slug &&
        a.collectionSlugs.some((c) => current.collectionSlugs.includes(c)),
    )
    return sameCollection.slice(0, limit)
  }
  const detail = await fetchArtworkDetail(slug)
  return (detail?.related ?? []).slice(0, limit)
}

export async function getCollections(): Promise<Collection[]> {
  if (getDataSource() === 'mock') return mockCollections
  const { data } = await apiClient.get<Collection[]>('/collections')
  return data
}

export async function getCollectionBySlug(
  slug: string,
): Promise<Collection | undefined> {
  if (getDataSource() === 'mock') {
    return mockCollections.find((item) => item.slug === slug)
  }
  try {
    const { data } = await apiClient.get<Collection>(
      `/collections/${encodeURIComponent(slug)}`,
    )
    return data
  } catch {
    return undefined
  }
}

export async function getExhibitions(): Promise<Exhibition[]> {
  if (getDataSource() === 'mock') {
    return mockExhibitions.filter((item) => item.published)
  }
  const { data } = await apiClient.get<Exhibition[]>('/exhibitions')
  return data
}

export async function getExhibitionBySlug(
  slug: string,
): Promise<Exhibition | undefined> {
  if (getDataSource() === 'mock') {
    return mockExhibitions.find((item) => item.published && item.slug === slug)
  }
  try {
    const { data } = await apiClient.get<Exhibition>(
      `/exhibitions/${encodeURIComponent(slug)}`,
    )
    return data
  } catch {
    return undefined
  }
}

export async function getPublications(): Promise<Publication[]> {
  if (getDataSource() === 'mock') return mockPublications
  const { data } = await apiClient.get<Publication[]>('/publications')
  return data
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (getDataSource() === 'mock') return mockSettings
  const { data } = await apiClient.get<SiteSettings>('/settings')
  return data
}

export async function submitEnquiry(
  payload: EnquirySubmissionPayload,
): Promise<{ message: string; enquiry: Enquiry }> {
  const { data } = await apiClient.post<{ message: string; enquiry: Enquiry }>(
    '/enquiries',
    payload,
  )
  return data
}
