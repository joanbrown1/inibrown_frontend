import { useRef, type MouseEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Button, type ButtonProps } from './Button'
import { cn } from '@/utils/cn'

type MagneticButtonProps = ButtonProps & {
  strength?: number
}

export function MagneticButton({
  strength = 0.35,
  className,
  children,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18 })
  const springY = useSpring(y, { stiffness: 220, damping: 18 })

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - rect.left - rect.width / 2
    const offsetY = event.clientY - rect.top - rect.height / 2
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  if (reduceMotion) {
    return (
      <Button className={className} {...props}>
        {children}
      </Button>
    )
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className="inline-flex"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Button className={cn(className)} {...props}>
        {children}
      </Button>
    </motion.div>
  )
}
