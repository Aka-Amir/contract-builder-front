import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

type AnimatedRevealProps = {
  children: ReactNode
  delay?: number
  animation?: 'fade-in-up' | 'fade-in'
  className?: string
}

export function AnimatedReveal({
  children,
  delay = 0,
  animation = 'fade-in-up',
  className = '',
}: AnimatedRevealProps) {
  const style = {
    animationDelay: `${delay}ms`,
  } satisfies CSSProperties

  return (
    <div
      className={cn(
        animation === 'fade-in-up' ? 'animate-fade-in-up' : 'animate-fade-in',
        className,
      )}
      style={style}
    >
      {children}
    </div>
  )
}
