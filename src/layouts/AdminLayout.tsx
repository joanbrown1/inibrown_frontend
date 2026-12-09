import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  Calendar,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
} from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { ScrollToTop } from '@/components/routing/ScrollToTop'
import { PageLoader } from '@/components/routing/PageLoader'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/utils/cn'

const navItems = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Artworks', to: '/admin/artworks', icon: ImageIcon, end: false },
  { label: 'Collections', to: '/admin/collections', icon: FolderOpen, end: false },
  { label: 'Exhibitions', to: '/admin/exhibitions', icon: Calendar, end: false },
  { label: 'Publications', to: '/admin/publications', icon: BookOpen, end: false },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Inbox, end: false },
  { label: 'Settings', to: '/admin/settings', icon: Settings, end: false },
]

export function AdminLayout() {
  const { user, isLoading, logout } = useAuth()
  const navigate = useNavigate()

  if (isLoading) {
    return <PageLoader />
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  async function handleSignOut() {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-dvh bg-[#f4f4f5] font-admin text-midnight">
      <ScrollToTop />
      <PageMeta title="Admin" path="/admin" noIndex />

      <header className="sticky top-0 z-30 border-b border-midnight/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="no-underline">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-sunset">
                Ini Brown Studio
              </p>
              <h1 className="text-base font-semibold leading-tight text-midnight">
                Admin Dashboard
              </h1>
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden text-xs text-midnight/60 sm:inline">
              {user.name} · <span className="capitalize">{user.role.replace('_', ' ')}</span>
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-midnight/15 px-3.5 py-1.5 text-xs font-medium text-midnight/80 no-underline transition-colors hover:border-midnight hover:text-midnight"
            >
              <span>View site</span>
              <ExternalLink className="size-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-midnight/5 px-3.5 py-1.5 text-xs font-medium text-midnight/80 transition-colors hover:bg-crimson/10 hover:text-crimson"
            >
              <LogOut className="size-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_1fr] lg:py-8">
        <aside>
          <nav className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium no-underline transition-colors',
                      isActive
                        ? 'bg-midnight text-ivory shadow-xs'
                        : 'text-midnight/75 hover:bg-white hover:text-midnight',
                    )
                  }
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </aside>

        <section className="min-h-[65vh] min-w-0 rounded-2xl border border-midnight/10 bg-white p-5 shadow-xs sm:p-7">
          <Outlet />
        </section>
      </div>
    </div>
  )
}
