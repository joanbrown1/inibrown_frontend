import type { NavItem } from '@/types'

export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Exhibitions', to: '/exhibitions' },
  { label: 'Recognition', to: '/recognition' },
  { label: 'The Studio', to: '/studio' },
  { label: 'Contact', to: '/contact' },
]

export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: 'Collections', to: '/collections' },
  { label: 'Commissions', to: '/commissions' },
  { label: 'Press', to: '/press' },
]

export const legalNav: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms', to: '/terms' },
]
