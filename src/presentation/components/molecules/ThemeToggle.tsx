import { Moon, Sun } from 'lucide-react'
import { IconButton } from '@/presentation/components/molecules/IconButton'
import { useTheme } from '@/presentation/hooks/use-theme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      label={isDark ? 'فعال‌سازی حالت روشن' : 'فعال‌سازی حالت تاریک'}
      iconSize={18}
      onClick={toggleTheme}
      className="fixed top-4 left-4 z-50 h-10 w-10 border border-border bg-surface shadow-panel hover:bg-surface-muted"
    />
  )
}
