import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'link'
type Size = 'sm' | 'md' | 'lg'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-sunset text-white shadow-sm hover:bg-[#d45f1f] hover:shadow-md border border-transparent',
  secondary:
    'bg-transparent text-midnight border border-midnight/20 hover:border-midnight hover:bg-midnight hover:text-ivory',
  ghost: 'bg-transparent text-midnight hover:bg-midnight/6 border border-transparent',
  inverse:
    'bg-ivory text-midnight shadow-sm hover:bg-white hover:shadow-md border border-transparent',
  link: 'bg-transparent text-midnight underline-offset-4 hover:underline px-0 border-0',
}

const sizeClasses: Record<Size, string> = {
  sm: 'min-h-10 px-5 text-sm',
  md: 'min-h-11 px-6 text-sm tracking-tight',
  lg: 'min-h-13 px-8 text-[0.9375rem] tracking-tight',
}

type CommonProps = {
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    to?: undefined
  }

type ButtonAsLink = CommonProps &
  Omit<LinkProps, 'children' | 'className'> & {
    to: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button({ variant = 'primary', size = 'md', className, children, ...props }, ref) {
    const classes = cn(
      'inline-flex items-center justify-center gap-2 font-body font-medium transition-all duration-300 ease-out focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none',
      variant !== 'link' && 'rounded-full',
      variantClasses[variant],
      variant !== 'link' && sizeClasses[size],
      className,
    )

    if ('to' in props && props.to) {
      const { to, ...linkProps } = props
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          to={to}
          className={classes}
          {...linkProps}
        >
          {children}
        </Link>
      )
    }

    const buttonProps = props as ButtonAsButton
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={buttonProps.type ?? 'button'}
        className={classes}
        {...buttonProps}
      >
        {children}
      </button>
    )
  },
)
