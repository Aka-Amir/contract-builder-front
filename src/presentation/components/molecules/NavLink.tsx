import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { cn } from '@/shared/utils/cn'
import type { NavTo } from '@/shared/constants/navigation'

type NavLinkProps = {
  to: NavTo
  label: string
  icon: LucideIcon
  isActive: boolean
}

export function NavLink({ to, label, icon, isActive }: NavLinkProps) {
  return (
    <Link
      to={to}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none',
        isActive
          ? 'bg-surface-muted text-text'
          : 'text-text-muted hover:bg-surface-muted hover:text-text',
      )}
    >
      <Icon icon={icon} size={16} />
      <span className="hidden sm:inline">{label}</span>
    </Link>
  )
}
