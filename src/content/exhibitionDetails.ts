import { artworkImageUrl } from '@/services/mock/data'

export type ExhibitionHighlight = {
  title: string
  medium: string
  size: string
  note?: string
}

export type ExhibitionDetailExtra = {
  subtitle?: string
  visual?: string
  programme?: string[]
  facts?: Array<{ label: string; value: string }>
  body?: string[]
  highlights?: ExhibitionHighlight[]
  credits?: Array<{ label: string; value: string }>
}

/**
 * Brochure-backed enrichment for verified exhibitions.
 * Core listing fields live in the API/mock; these extras power the detail page.
 */
export const exhibitionDetailsBySlug: Record<string, ExhibitionDetailExtra> = {
  'africas-splendour-2024': {
    subtitle: 'A vibrant tribute to African heritage',
    visual: artworkImageUrl('THE_FESTIVAL_CROWD_II.jpeg'),
    programme: [
      'Opening: Friday 1 November 2024, 4:00pm',
      'Exhibition run: 1–23 November 2024',
      'Guest of honour: HRH (Dr) Chevalier Abiola Dosunmu, The Erelu Kuti IV of Lagos, Yeye Odua of the Source',
      'Unveilers: John Momoh, Chairman & CEO, Channels TV; and Sola Momoh, Vice Chairman, Channels Media Group',
    ],
    facts: [
      { label: 'Presentation', value: 'Solo exhibition' },
      { label: 'Venue', value: 'ArtLab Gallery, 8 Isaac John Street, GRA, Ikeja, Lagos' },
      { label: 'Works shown', value: '40 watercolours, 10 acrylics on canvas, plus pencil drawings & miniatures' },
      { label: 'Curator', value: 'Lekan Onabanjo (FSNA)' },
      { label: 'Project direction', value: 'ArtLab and Adam & Eve' },
    ],
    body: [
      'Africa’s Splendour opened as Ini Brown’s solo presentation at ArtLab Gallery — the first exhibition under the gallery’s new name after its rebrand from The Content. The show brought together watercolour masterpieces with acrylic works on canvas, pencil drawings and miniatures, presenting previously unseen works that depict the rich and vibrant culture of Africa.',
      'Through riverine life, market scenes, urban rooftops, celebratory aso-ebi gatherings and quiet landscapes, the exhibition framed Brown’s practice as a love letter to African heritage: colour, community, resilience and everyday splendour.',
      'Curator Lekan Onabanjo described the outing as a landmark debut for ArtLab on the Lagos mainland, immersing collectors and the viewing public in works that bridge serene landscapes and the energy of African daily life.',
    ],
    highlights: [
      {
        title: 'Tender Bond',
        medium: 'Acrylic on canvas',
        size: '48 × 36 inches',
        note: 'A mother-and-child portrait celebrating intimacy, nourishment and maternal love.',
      },
      {
        title: 'Aso-Ebi Elegance',
        medium: 'Acrylic on canvas',
        size: '48 × 36 inches',
        note: 'A celebration of Nigerian festivity through matching aso-ebi attire, gele and communal joy.',
      },
      {
        title: 'Serene Passage',
        medium: 'Watercolour on paper',
        size: '22 × 30 inches (unframed)',
        note: 'A tranquil forest pathway with layered foliage, soft light and communal figures.',
      },
      {
        title: 'Beautiful Covers',
        medium: 'Watercolour on paper',
        size: '22 × 30 inches (unframed)',
        note: 'Market umbrellas as colourful covers over a bustling community scene.',
      },
      {
        title: 'Riverine Harmony',
        medium: 'Acrylic on canvas',
        size: '48 × 36 inches',
        note: 'Niger Delta life rendered through forests, palms, river waters and women’s daily movement.',
      },
      {
        title: 'Urban Tapestry',
        medium: 'Acrylic on canvas',
        size: '48 × 36 inches',
        note: 'Earthy rooftops and city fragments woven into a rhythmic urban narrative.',
      },
      {
        title: 'River Market Harmony',
        medium: 'Acrylic on canvas',
        size: '48 × 36 inches',
        note: 'Three women trading from canoes in a kaleidoscope of river-market colour.',
      },
      {
        title: 'Scarlet Rhythm',
        medium: 'Acrylic on canvas',
        size: '42 × 42 inches',
        note: 'African dance energy captured in bold reds with fluid white and blue accents.',
      },
    ],
    credits: [
      { label: 'Project consultant / curator', value: 'Lekan Onabanjo' },
      { label: 'Project director / concept', value: 'ArtLab and Adam & Eve' },
      { label: 'Catalogue design & production', value: 'Kennyosa100' },
      { label: 'Source documentation', value: 'Africa’s Splendour exhibition brochure, 2024' },
    ],
  },
  'the-content-2018': {
    visual: artworkImageUrl('THE_FESTIVAL_CROWD.jpeg'),
  },
  'moods-and-habitat-2022': {
    visual: artworkImageUrl('THE_CORAL_QUEEN.jpeg'),
  },
}

export function getExhibitionVisual(slug: string): string | undefined {
  return exhibitionDetailsBySlug[slug]?.visual
}
