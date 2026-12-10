import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Wordmark } from '@/components/ui/Wordmark'
import { Button } from '@/components/ui/Button'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { primaryNav } from './navConfig'
import { MobileMenu } from './MobileMenu'
import { cn } from '@/utils/cn'
import type { SiteSettings } from '@/types'

type SiteHeaderProps = {
  settings: SiteSettings
  transparentHero?: boolean
}

export function SiteHeader({
  settings,
  transparentHero = false,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isScrolled = useScrollPosition(28)
  const solid = !transparentHero || isScrolled || menuOpen

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          isScrolled
            ? 'px-3 pt-3 sm:px-6'
            : solid
              ? 'border-b border-midnight/8 bg-ivory/95 px-0 pt-0 backdrop-blur-md'
              : 'bg-transparent px-0 pt-0',
        )}
      >
        <div
          className={cn(
            'mx-auto flex items-center justify-between gap-4 transition-all duration-500',
            isScrolled
              ? 'max-w-7xl rounded-full border border-midnight/8 bg-white/85 px-5 py-2.5 text-midnight shadow-[0_8px_30px_rgba(14,14,16,0.08)] backdrop-blur-xl sm:px-7'
              : solid
                ? 'container-page h-[var(--header-height)] text-midnight'
                : 'container-page h-[var(--header-height)] text-ivory',
          )}
        >
          <Wordmark inverse={!solid} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {primaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-[0.8125rem] font-medium tracking-tight no-underline transition-all',
                    solid
                      ? isActive
                        ? 'bg-midnight text-ivory'
                        : 'text-midnight/75 hover:bg-midnight/6 hover:text-midnight'
                      : isActive
                        ? 'bg-ivory/20 text-ivory backdrop-blur-md'
                        : 'text-ivory/80 hover:bg-ivory/10 hover:text-ivory',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              to="/commissions"
              variant={solid ? 'primary' : 'inverse'}
              size="sm"
              className="hidden sm:inline-flex"
            >
              Commission
            </Button>

            <button
              type="button"
              className={cn(
                'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition-colors lg:hidden',
                solid
                  ? 'text-midnight hover:bg-midnight/6'
                  : 'text-ivory hover:bg-ivory/10',
              )}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={24} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-navigation">
        <MobileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          settings={settings}
        />
      </div>
    </>
  )
}
