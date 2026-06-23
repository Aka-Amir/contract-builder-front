import { Moon, Sun } from 'lucide-react'
import { IconButton } from '@/presentation/components/molecules/IconButton'
import { useTheme } from '@/presentation/hooks/use-theme'
import { cn } from '@/shared/utils/cn'

type ThemeToggleProps = {
  className?: string
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      label={isDark ? 'فعال‌سازی حالت روشن' : 'فعال‌سازی حالت تاریک'}
      iconSize={18}
      onClick={toggleTheme}
      className={cn(
        'h-9 w-9 border border-border bg-surface hover:bg-surface-muted',
        className,
      )}
    />
  )
}
