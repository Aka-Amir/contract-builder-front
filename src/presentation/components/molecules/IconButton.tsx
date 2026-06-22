import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { cn } from '@/shared/utils/cn'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon
  label: string
  iconSize?: number
}

export function IconButton({
  icon,
  label,
  iconSize = 16,
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-text transition duration-200 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <Icon icon={icon} size={iconSize} />
    </button>
  )
}
