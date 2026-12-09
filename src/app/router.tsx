import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/layouts/PublicLayout'
import { AdminLayout } from '@/layouts/AdminLayout'
import { PageLoader } from '@/components/routing/PageLoader'

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((m) => ({ default: m.HomePage })),
)
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
)
const ArtworkDetailPage = lazy(() =>
  import('@/pages/ArtworkDetailPage').then((m) => ({ default: m.ArtworkDetailPage })),
)
const VirtualGalleryPage = lazy(() =>
  import('@/pages/VirtualGalleryPage').then((m) => ({ default: m.VirtualGalleryPage })),
)
const CollectionsPage = lazy(() =>
  import('@/pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage })),
)
const CollectionDetailPage = lazy(() =>
  import('@/pages/CollectionDetailPage').then((m) => ({ default: m.CollectionDetailPage })),
)
const ExhibitionsPage = lazy(() =>
  import('@/pages/ExhibitionsPage').then((m) => ({ default: m.ExhibitionsPage })),
)
const ExhibitionDetailPage = lazy(() =>
  import('@/pages/ExhibitionDetailPage').then((m) => ({ default: m.ExhibitionDetailPage })),
)
const RecognitionPage = lazy(() =>
  import('@/pages/RecognitionPage').then((m) => ({ default: m.RecognitionPage })),
)
const StudioPage = lazy(() =>
  import('@/pages/StudioPage').then((m) => ({ default: m.StudioPage })),
)
const CommissionsPage = lazy(() =>
  import('@/pages/CommissionsPage').then((m) => ({ default: m.CommissionsPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const PressPage = lazy(() =>
  import('@/pages/PressPage').then((m) => ({ default: m.PressPage })),
)
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })),
)
const TermsPage = lazy(() =>
  import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

// Admin pages
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
)
const AdminOverviewPage = lazy(() =>
  import('@/pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage })),
)
const AdminArtworksPage = lazy(() =>
  import('@/pages/admin/AdminArtworksPage').then((m) => ({ default: m.AdminArtworksPage })),
)
const AdminCollectionsPage = lazy(() =>
  import('@/pages/admin/AdminCollectionsPage').then((m) => ({ default: m.AdminCollectionsPage })),
)
const AdminExhibitionsPage = lazy(() =>
  import('@/pages/admin/AdminExhibitionsPage').then((m) => ({ default: m.AdminExhibitionsPage })),
)
const AdminPublicationsPage = lazy(() =>
  import('@/pages/admin/AdminPublicationsPage').then((m) => ({ default: m.AdminPublicationsPage })),
)
const AdminEnquiriesPage = lazy(() =>
  import('@/pages/admin/AdminEnquiriesPage').then((m) => ({ default: m.AdminEnquiriesPage })),
)
const AdminSettingsPage = lazy(() =>
  import('@/pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage })),
)

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<PageLoader />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/gallery/virtual',
    element: withSuspense(<VirtualGalleryPage />),
  },
  {
    path: '/admin/login',
    element: withSuspense(<AdminLoginPage />),
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: withSuspense(<AdminOverviewPage />) },
      { path: 'artworks', element: withSuspense(<AdminArtworksPage />) },
      { path: 'collections', element: withSuspense(<AdminCollectionsPage />) },
      { path: 'exhibitions', element: withSuspense(<AdminExhibitionsPage />) },
      { path: 'publications', element: withSuspense(<AdminPublicationsPage />) },
      { path: 'enquiries', element: withSuspense(<AdminEnquiriesPage />) },
      { path: 'settings', element: withSuspense(<AdminSettingsPage />) },
      { path: '*', element: <Navigate to="/admin" replace /> },
    ],
  },
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'about', element: withSuspense(<AboutPage />) },
      { path: 'gallery', element: withSuspense(<GalleryPage />) },
      { path: 'gallery/:slug', element: withSuspense(<ArtworkDetailPage />) },
      { path: 'collections', element: withSuspense(<CollectionsPage />) },
      { path: 'collections/:slug', element: withSuspense(<CollectionDetailPage />) },
      { path: 'exhibitions', element: withSuspense(<ExhibitionsPage />) },
      { path: 'exhibitions/:slug', element: withSuspense(<ExhibitionDetailPage />) },
      { path: 'recognition', element: withSuspense(<RecognitionPage />) },
      { path: 'studio', element: withSuspense(<StudioPage />) },
      { path: 'commissions', element: withSuspense(<CommissionsPage />) },
      { path: 'contact', element: withSuspense(<ContactPage />) },
      { path: 'press', element: withSuspense(<PressPage />) },
      { path: 'privacy-policy', element: withSuspense(<PrivacyPolicyPage />) },
      { path: 'terms', element: withSuspense(<TermsPage />) },
      { path: '404', element: withSuspense(<NotFoundPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
])
