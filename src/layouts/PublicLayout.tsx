import { Outlet, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { SiteHeader } from '@/components/navigation/SiteHeader'
import { SiteFooter } from '@/components/navigation/SiteFooter'
import { ScrollToTop } from '@/components/routing/ScrollToTop'
import { getSiteSettings } from '@/services/content'

export function PublicLayout() {
  const location = useLocation()
  const { data: settings } = useQuery({
    queryKey: ['site-settings'],
    queryFn: getSiteSettings,
  })

  const transparentHero = location.pathname === '/'
  const resolvedSettings = settings ?? {
    email: 'brownini4@gmail.com',
    whatsapp: 'https://wa.me/2348023277734',
    instagram: null,
    phone: '+234 8023277734',
    address: 'Abuja, FCT, Nigeria',
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader settings={resolvedSettings} transparentHero={transparentHero} />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter settings={resolvedSettings} />
    </div>
  )
}
