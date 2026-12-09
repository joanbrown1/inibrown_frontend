import { cn } from '@/utils/cn'
import { Button } from './Button'

type EmptyStateProps = {
  title: string
  description?: string
  actionLabel?: string
  actionTo?: string
  className?: string
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-dashed border-midnight/15 px-6 py-16 text-center watercolor-wash',
        className,
      )}
    >
      <h2 className="font-display text-h3">{title}</h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-xl opacity-70">{description}</p>
      ) : null}
      {actionLabel && actionTo ? (
        <div className="mt-8">
          <Button to={actionTo} variant="secondary">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
