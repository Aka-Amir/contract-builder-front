import { AnimatedReveal } from '@/presentation/components/atoms/AnimatedReveal'
import { PopularSearchTags } from '@/presentation/components/molecules/PopularSearchTags'
import { SearchField } from '@/presentation/components/molecules/SearchField'
import { Text } from '@/presentation/components/atoms/Text'

type MarketplaceHeroProps = {
  headline: string
  searchPlaceholder: string
  popularSearchesLabel: string
  popularSearches: string[]
}

export function MarketplaceHero({
  headline,
  searchPlaceholder,
  popularSearchesLabel,
  popularSearches,
}: MarketplaceHeroProps) {
  return (
    <div className="flex flex-col items-center gap-7 text-center sm:gap-8">
      <AnimatedReveal delay={0}>
        <Text
          as="h1"
          className="max-w-4xl bg-gradient-to-l from-primary to-accent bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-4xl md:text-5xl"
        >
          {headline}
        </Text>
      </AnimatedReveal>

      <AnimatedReveal delay={120} className="w-full flex justify-center">
        <SearchField placeholder={searchPlaceholder} />
      </AnimatedReveal>

      <AnimatedReveal delay={220}>
        <PopularSearchTags
          label={popularSearchesLabel}
          tags={popularSearches}
        />
      </AnimatedReveal>
    </div>
  )
}
