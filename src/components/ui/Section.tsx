import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import { Container } from './Container'

type SectionProps = HTMLAttributes<HTMLElement> & {
  containerClassName?: string
  narrow?: boolean
  spaced?: boolean
  bleed?: boolean
}

export function Section({
  className,
  containerClassName,
  narrow = false,
  spaced = true,
  bleed = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(spaced && 'section-space', className)} {...props}>
      {bleed ? (
        children
      ) : (
        <Container narrow={narrow} className={containerClassName}>
          {children}
        </Container>
      )}
    </section>
  )
}
