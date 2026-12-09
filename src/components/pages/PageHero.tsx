import { Reveal } from '@/components/ui/Reveal'
import { Container } from '@/components/ui/Container'
import { cn } from '@/utils/cn'

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  tone?: 'light' | 'dark'
}

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  tone = 'light',
}: PageHeroProps) {
  const dark = tone === 'dark'

  return (
    <div
      className={cn(
        'relative overflow-hidden pt-[calc(var(--header-height)+2.5rem)] pb-10 md:pb-14',
        dark ? 'bg-midnight text-ivory' : 'bg-ivory text-midnight watercolor-wash',
        className,
      )}
    >
      <Container>
        {eyebrow ? (
          <Reveal>
            <span
              className={cn(
                'inline-flex items-center rounded-full px-4 py-1.5 text-eyebrow',
                dark
                  ? 'border border-ivory/15 bg-ivory/10 text-gold'
                  : 'border border-sunset/20 bg-sunset/8 text-sunset',
              )}
            >
              {eyebrow}
            </span>
          </Reveal>
        ) : null}
        <Reveal delay={0.08}>
          <h1 className="mt-5 max-w-4xl font-display text-h1">{title}</h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.14}>
            <p
              className={cn(
                'mt-5 max-w-2xl text-lead',
                dark ? 'text-ivory/70' : 'text-midnight/65',
              )}
            >
              {description}
            </p>
          </Reveal>
        ) : null}
      </Container>
    </div>
  )
}
