import type { LucideIcon } from 'lucide-react'
import { cn } from '@/shared/utils/cn'

type IconProps = {
  icon: LucideIcon
  size?: number
  className?: string
  'aria-hidden'?: boolean
}

export function Icon({
  icon: LucideComponent,
  size = 20,
  className = '',
  'aria-hidden': ariaHidden = true,
}: IconProps) {
  return (
    <LucideComponent
      size={size}
      strokeWidth={2}
      className={cn('shrink-0 text-current', className)}
      aria-hidden={ariaHidden}
    />
  )
}
