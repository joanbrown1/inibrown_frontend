import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  as?: 'div' | 'section' | 'article' | 'main'
  narrow?: boolean
}

export function Container({
  as: Tag = 'div',
  narrow = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        'container-page',
        narrow && 'max-w-4xl',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
