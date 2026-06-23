import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TopNav } from '@/presentation/components/organisms/TopNav'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:absolute focus:inset-s-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-primary/40"
      >
        پرش به محتوا
      </a>
      <TopNav />
      <div id="main-content" className="flex min-h-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  )
}
