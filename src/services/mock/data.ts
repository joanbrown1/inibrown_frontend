import type {
  AchievementStat,
  ArtistPhoto,
  ArtistProfile,
  Artwork,
  Collection,
  Exhibition,
  Publication,
  SiteSettings,
} from '@/types'
import rawCatalogue from './artwork-catalogue.json'
import { API_BASE_URL } from '@/services/api/client'

interface RawCatalogueItem {
  order: number
  slug: string
  filename: string
  title: string
  description: string | null
  medium: string | null
  medium_detail: string | null
  year: number | null
  width: number | null
  height: number | null
  framed_width: number | null
  framed_height: number | null
  dimension_unit: 'cm' | 'in' | null
  size_label: string | null
  collection: string | null
  availability: 'available' | 'reserved' | 'sold' | 'not_for_sale'
  price: number | null
  currency: string | null
  price_on_request: boolean
  featured: boolean
}

export function artworkImageUrl(filename: string): string {
  return `${API_BASE_URL}/media/artworks/${encodeURIComponent(filename)}`
}

export const artworks: Artwork[] = (rawCatalogue as RawCatalogueItem[]).map((item) => ({
  id: String(item.order),
  title: item.title,
  slug: item.slug,
  description: item.description,
  medium: item.medium,
  mediumDetail: item.medium_detail,
  year: item.year,
  width: item.width,
  height: item.height,
  framedWidth: item.framed_width,
  framedHeight: item.framed_height,
  dimensionUnit: item.dimension_unit,
  sizeLabel: item.size_label,
  price: item.price,
  currency: item.currency,
  priceOnRequest: item.price_on_request,
  availabilityStatus: item.availability,
  publicationStatus: item.description ? 'published' : 'draft',
  featured: item.featured,
  displayOrder: item.order,
  images: [
    {
      id: `${item.order}-primary`,
      url: artworkImageUrl(item.filename),
      alt: `${item.title} by Ini Brown${item.medium_detail ? ` — ${item.medium_detail}` : ''}`,
      isPrimary: true,
    },
  ],
  collectionSlugs: item.collection ? [item.collection] : [],
}))

export const publishedArtworks: Artwork[] = artworks.filter(
  (a) => a.publicationStatus === 'published',
)

const heroSlugs = [
  'the-sunset-carriers',
  'the-owambe-women-in-yellow',
  'the-market-crowd',
  'the-owambe-dancers',
  'the-durbar',
]

export const heroArtworks: Artwork[] = heroSlugs
  .map((slug) => publishedArtworks.find((a) => a.slug === slug))
  .filter((a): a is Artwork => Boolean(a))
  .map((artwork) => ({
    ...artwork,
    images: artwork.images.map((img, i) =>
      i === 0
        ? {
            ...img,
            url: `/media/hero/${artwork.slug}.jpeg`,
            width: 1600,
            height: 1000,
          }
        : img,
    ),
  }))

export const artistPhotos: ArtistPhoto[] = [
  {
    id: 'artist-1',
    url: '/media/artist/pic_1.jpeg',
    alt: 'Ini Brown — Nigerian Master Watercolourist',
  },
  {
    id: 'artist-2',
    url: '/media/artist/pic_2.jpeg',
    alt: 'Ini Brown portrait',
  },
  {
    id: 'artist-3',
    url: '/media/artist/pic_3.jpeg',
    alt: 'Ini Brown in the studio',
  },
]

export const artistProfile: ArtistProfile = {
  name: 'Ini Brown',
  title: 'Nigerian Master Watercolourist',
  tagline: 'A Lifetime Expressed in Colour.',
  secondaryTagline: 'Art. Culture. Legacy.',
  location: 'Abuja, FCT, Nigeria',
  shortBio:
    'Ini Brown is a Nigerian artist based in Abuja, renowned as a master watercolourist with high proficiency in oil and acrylic. His career spans about four decades of exhibitions across Africa, Europe and the United States.',
  fullBio: [
    'Ini Brown is a Nigerian artist based in Abuja, FCT, Nigeria, renowned as a master watercolourist with high proficiency in oil and acrylic.',
    'He is regarded as one of the most prolific and versatile watercolourists practising in Africa. His distinctive technique, dramatic use of colour, creativity, originality and artistic dexterity characterise his work.',
    'His career spans about four decades, during which he has participated in more than 30 solo and group exhibitions across Nigeria, South Africa, the United States, Sweden, England, France and Germany.',
    'His subject matter focuses on the daily lives of those within his immediate environment, portraying the diverse peoples and landscapes of Africa, their circumstances, aspirations, hopes, struggles and despairs.',
    'Based in Abuja, he continues to paint, exhibit and mentor.',
  ],
  education: [
    'First Class Honours, Federal Polytechnic, Auchi, Edo State, Nigeria.',
    'Informal training and research in watercolour in England.',
    'Studies at the FATE Foundation in Lagos.',
  ],
  philosophy:
    "Ini Brown's artistic inspiration comes from the daily lives, landscapes, hopes, aspirations, struggles and experiences of African people. Through watercolour, oil and acrylic, he seeks to express humanity with colour, empathy and mastery.",
  practice:
    'Working from Abuja, Ini Brown continues to create original works, exhibit internationally, and mentor emerging artists through studio practice and masterclasses.',
}

export const achievementStats: AchievementStat[] = [
  { id: 'years', label: 'Years of Artistic Excellence', value: 30, suffix: '+' },
  { id: 'exhibitions', label: 'Solo & Group Exhibitions', value: 30, suffix: '+' },
  { id: 'countries', label: 'Countries', value: 7 },
  { id: 'mediums', label: 'Core Artistic Mediums', value: 3, prefix: '' },
]

function countForCollection(slug: string): number {
  return publishedArtworks.filter((a) => a.collectionSlugs.includes(slug)).length
}

export const collections: Collection[] = [
  {
    id: '1',
    title: 'Watercolour Masters',
    slug: 'watercolour-masters',
    description:
      'Expressive watercolour works that capture light, atmosphere and the lived textures of African life.',
    coverImage: artworkImageUrl('THE_CORAL_QUEEN.jpeg'),
    accentColor: '#2369A8',
    artworkCount: countForCollection('watercolour-masters'),
    published: true,
  },
  {
    id: '2',
    title: 'Oil & Acrylic',
    slug: 'oil-and-acrylic',
    description:
      'Bold compositions in oil and acrylic exploring colour, form and emotional intensity.',
    coverImage: artworkImageUrl('THE_DURBAR.jpeg'),
    accentColor: '#E66B27',
    artworkCount: countForCollection('oil-and-acrylic'),
    published: true,
  },
  {
    id: '3',
    title: 'Portraiture',
    slug: 'portraiture',
    description:
      'Portraits that honour individuality, presence and the quiet dignity of the human subject.',
    coverImage: artworkImageUrl('THE_ROYAL_COUPLE.jpeg'),
    accentColor: '#A45338',
    artworkCount: countForCollection('portraiture'),
    published: true,
  },
]

export const exhibitions: Exhibition[] = [
  {
    id: '3',
    title: "Africa's Splendour",
    slug: 'africas-splendour-2024',
    year: 2024,
    type: 'solo',
    venue: 'ArtLab Gallery, 8 Isaac John Street, GRA, Ikeja',
    city: 'Lagos',
    country: 'Nigeria',
    description:
      "Solo exhibition presenting 40 watercolour masterpieces, 10 acrylics on canvas, plus pencil drawings and miniatures. The first show under ArtLab Gallery's rebrand from The Content, curated by Lekan Onabanjo and running 1–23 November 2024.",
    startDate: '2024-11-01',
    endDate: '2024-11-23',
    featured: true,
    published: true,
  },
  {
    id: '1',
    title: 'The Content',
    slug: 'the-content-2018',
    year: 2018,
    type: 'group',
    venue: 'Adam and Eve, GRA, Ikeja',
    city: 'Lagos',
    country: 'Nigeria',
    description:
      'A group exhibition of watercolour masters organised by Mrs. Modupe Ogunlesi of Adam and Eve, GRA, Ikeja, Lagos, and unveiled by His Imperial Majesty, the Ooni of Ife.',
    featured: true,
    published: true,
  },
  {
    id: '2',
    title: 'Moods and Habitat',
    slug: 'moods-and-habitat-2022',
    year: 2022,
    type: 'solo',
    venue: 'Creative Art and Visual Imagery Centre',
    city: 'Abuja',
    country: 'Nigeria',
    description:
      'A solo exhibition at the Creative Art and Visual Imagery Centre, Abuja.',
    featured: true,
    published: true,
  },
]

export const publications: Publication[] = [
  {
    id: '1',
    title: 'Artists of Nigeria',
    slug: 'artists-of-nigeria',
    author: 'Onyema Offoedu-Okeke',
    publisher: 'Five Continents Editions',
    year: 2012,
    description:
      'An overview of modern and contemporary Nigerian art from 1900 to the present through the works of over one hundred artists.',
    coverImage: '/media/publications/artists-of-nigeria.jpg',
    published: true,
  },
  {
    id: '2',
    title: "For Art's Sake: A Selection from The Yinka Fisher Collection",
    slug: 'for-arts-sake-yinka-fisher-collection',
    author: 'Edited by Jess Castellote',
    publisher: 'Foundation for Contemporary and Modern Visual Arts (FCMVA)',
    year: 2020,
    description:
      'A curated selection of modern and contemporary Nigerian artworks from The Yinka Fisher Collection.',
    coverImage: '/media/publications/for-arts-sake.jpg',
    published: true,
  },
  {
    id: '3',
    title: "Nigerian Artists: A Who's Who and Bibliography",
    slug: 'nigerian-artists-whos-who',
    author: 'Compiled by Bernice M. Kelly, Edited by Janet L. Stanley',
    publisher: 'Hans Zell Publishers / Smithsonian Institution Libraries',
    year: 1993,
    description:
      'Biographical profiles and bibliographies documenting modern Nigerian artists and art history.',
    coverImage: '/media/publications/nigerian-artists-whos-who.jpg',
    published: true,
  },
]

/** Contact channels remain unset until verified values are configured in admin. */
export const siteSettings: SiteSettings = {
  email: 'brownini4@gmail.com',
  whatsapp: 'https://wa.me/2348023277734',
  instagram: null,
  phone: '+234 8023277734',
  address: 'Abuja, FCT, Nigeria',
}

export const exhibitionCountries = [
  'Nigeria',
  'South Africa',
  'United States',
  'Sweden',
  'England',
  'France',
  'Germany',
] as const
