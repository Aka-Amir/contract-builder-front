import { ContractTypeRow } from '@/presentation/components/organisms/ContractTypeRow'
import { MarketplaceHero } from '@/presentation/components/organisms/MarketplaceHero'
import { MarketplaceSection } from '@/presentation/components/organisms/MarketplaceSection'
import { MarketplaceHomeTemplate } from '@/presentation/components/templates/MarketplaceHomeTemplate'
import {
  contractCategories,
  marketplaceHomeContent,
  marketplaceSections,
} from '@/shared/constants/marketplace-home-content'

export function HomePage() {
  return (
    <MarketplaceHomeTemplate
      hero={
        <MarketplaceHero
          headline={marketplaceHomeContent.headline}
          searchPlaceholder={marketplaceHomeContent.searchPlaceholder}
          popularSearchesLabel={marketplaceHomeContent.popularSearchesLabel}
          popularSearches={[...marketplaceHomeContent.popularSearches]}
        />
      }
      categories={<ContractTypeRow categories={contractCategories} />}
      sections={
        <>
          {marketplaceSections.map((section, index) => (
            <MarketplaceSection
              key={section.title}
              title={section.title}
              icon={section.icon}
              readMoreLabel={marketplaceHomeContent.readMoreLabel}
              emptyTitle={section.emptyTitle}
              emptyDescription={section.emptyDescription}
              animationDelay={500 + index * 100}
            />
          ))}
        </>
      }
    />
  )
}
