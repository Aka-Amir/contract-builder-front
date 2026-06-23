import { Link, useRouterState } from '@tanstack/react-router'
import { FileSignature } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Text } from '@/presentation/components/atoms/Text'
import { NavLink } from '@/presentation/components/molecules/NavLink'
import { ThemeToggle } from '@/presentation/components/molecules/ThemeToggle'
import { brandName, navItems } from '@/shared/constants/navigation'

export function TopNav() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md">
      <nav
        aria-label="ناوبری اصلی"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8"
      >
        <Link
          to="/"
          aria-label={`${brandName} - خانه`}
          className="group flex shrink-0 items-center gap-2.5 rounded-md transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-primary to-accent text-white shadow-panel transition-transform duration-200 ease-out group-hover:shadow-lift motion-reduce:transition-none">
            <Icon icon={FileSignature} size={18} />
          </span>
          <Text as="span" className="text-base font-semibold">
            {brandName}
          </Text>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              label={item.label}
              icon={item.icon}
              isActive={pathname === item.to}
            />
          ))}
          <span className="mx-1 h-6 w-px bg-border" aria-hidden />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
