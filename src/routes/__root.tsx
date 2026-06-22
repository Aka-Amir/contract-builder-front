import { Outlet, createRootRoute } from '@tanstack/react-router'
import { ThemeToggle } from '@/presentation/components/molecules/ThemeToggle'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <ThemeToggle />
      <Outlet />
    </div>
  )
}
