export type AvailabilityStatus =
  | 'available'
  | 'reserved'
  | 'sold'
  | 'not_for_sale'

export type PublicationStatus = 'draft' | 'published' | 'archived'

export type Medium = 'watercolour' | 'oil' | 'acrylic' | 'mixed_media' | 'other'

export interface ArtworkImage {
  id: string
  url: string
  alt: string
  width?: number
  height?: number
  isPrimary?: boolean
}

export interface Artwork {
  id: string
  title: string
  slug: string
  description?: string | null
  medium: Medium | string | null
  mediumDetail?: string | null
  year?: number | null
  width?: number | null
  height?: number | null
  framedWidth?: number | null
  framedHeight?: number | null
  dimensionUnit?: 'cm' | 'in' | null
  sizeLabel?: string | null
  price?: number | null
  currency?: string | null
  priceOnRequest: boolean
  availabilityStatus: AvailabilityStatus
  publicationStatus: PublicationStatus
  featured: boolean
  isHero?: boolean
  heroOrder?: number | null
  displayOrder: number
  images: ArtworkImage[]
  collectionSlugs: string[]
}

export interface Collection {
  id: string
  title: string
  slug: string
  description: string
  coverImage?: string | null
  accentColor: string
  artworkCount: number
  published: boolean
}

export interface Exhibition {
  id: string
  title: string
  slug: string
  year: number
  type: 'solo' | 'group'
  venue?: string | null
  city?: string | null
  country: string
  description: string
  startDate?: string | null
  endDate?: string | null
  featured: boolean
  published: boolean
}

export interface Publication {
  id: string
  title: string
  slug: string
  author?: string | null
  publisher?: string | null
  year?: number | null
  description?: string | null
  coverImage?: string | null
  externalUrl?: string | null
  published: boolean
}

export interface AchievementStat {
  id: string
  label: string
  value: number
  suffix?: string
  prefix?: string
}

export interface ArtistProfile {
  name: string
  title: string
  tagline: string
  secondaryTagline: string
  location: string
  shortBio: string
  fullBio: string[]
  education: string[]
  philosophy: string
  practice: string
}

export interface ArtistPhoto {
  id: string
  url: string
  alt: string
  caption?: string
}

export interface SiteSettings {
  email?: string | null
  whatsapp?: string | null
  instagram?: string | null
  phone?: string | null
  address?: string | null
}

export interface NavItem {
  label: string
  to: string
}

export interface ArtworkFilters {
  category?: string
  search?: string
  sort?: 'curated' | 'newest' | 'oldest' | 'title'
  collection?: string
}

export type EnquiryStatus = 'new' | 'in_progress' | 'replied' | 'archived'

export interface Enquiry {
  id: string
  fullName: string
  email: string
  phone?: string | null
  country?: string | null
  organisation?: string | null
  enquiryType: string
  artworkReference?: string | null
  artworkId?: string | null
  message: string
  status: EnquiryStatus
  adminNotes?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface EnquirySubmissionPayload {
  fullName: string
  email: string
  phone?: string
  country: string
  organisation?: string
  enquiryType: string
  artworkReference?: string
  message: string
  privacyConsent: boolean
}

export interface AdminUser {
  id: number
  name: string
  email: string
  role: 'super_admin' | 'editor' | string
}

export interface AdminOverview {
  counts: {
    artworksTotal: number
    artworksPublished: number
    artworksDraft: number
    artworksFeatured: number
    collectionsTotal: number
    exhibitionsTotal: number
    publicationsTotal: number
    enquiriesTotal: number
    enquiriesNew: number
  }
  recentEnquiries: Enquiry[]
  recentActivity: {
    id: string
    action: string
    entityType: string | null
    entityId: string | null
    user: string
    createdAt: string | null
  }[]
}
