import type { ReactNode } from 'react'

type MarketplaceHomeTemplateProps = {
  hero: ReactNode
  categories: ReactNode
  sections: ReactNode
}

export function MarketplaceHomeTemplate({
  hero,
  categories,
  sections,
}: MarketplaceHomeTemplateProps) {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-bg">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] overflow-hidden">
        <span
          className="absolute -end-20 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-hero-drift"
          aria-hidden
        />
        <span
          className="absolute -start-16 top-32 h-56 w-56 rounded-full bg-accent/15 blur-3xl animate-hero-drift [animation-delay:2s]"
          aria-hidden
        />
        <span
          className="absolute start-1/3 top-4 h-40 w-40 rounded-full bg-primary/10 blur-2xl animate-hero-drift [animation-delay:4s]"
          aria-hidden
        />
      </div>

      <div className="relative bg-gradient-to-b from-hero-from via-hero-via to-hero-to pb-10 pt-10 sm:pt-14">
        <div className="px-4 sm:px-8">
          {hero}
          <div className="mt-8 sm:mt-10">{categories}</div>
        </div>
      </div>

      <div className="relative px-4 pb-16 sm:px-8">
        <div className="space-y-10">{sections}</div>
      </div>
    </main>
  )
}
