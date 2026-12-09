import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type WordmarkProps = {
  className?: string
  to?: string
  inverse?: boolean
  subtitle?: boolean
}

export function Wordmark({
  className,
  to = '/',
  inverse = false,
  subtitle = false,
}: WordmarkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex flex-col no-underline focus-visible:outline-none',
        className,
      )}
      aria-label="Ini Brown — home"
    >
      <span
        className={cn(
          'font-display text-xl font-bold tracking-[-0.04em] transition-opacity group-hover:opacity-80 md:text-[1.35rem]',
          inverse ? 'text-ivory' : 'text-midnight',
        )}
      >
        Ini Brown<span className="text-sunset">.</span>
      </span>
      {subtitle ? (
        <span
          className={cn(
            'mt-1 text-eyebrow opacity-65',
            inverse ? 'text-ivory' : 'text-midnight',
          )}
        >
          Nigerian Master Watercolourist
        </span>
      ) : null}
    </Link>
  )
}
