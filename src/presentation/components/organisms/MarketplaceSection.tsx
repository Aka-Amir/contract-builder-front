import type { LucideIcon } from 'lucide-react'
import { ArrowLeft } from 'lucide-react'
import { AnimatedReveal } from '@/presentation/components/atoms/AnimatedReveal'
import { Text } from '@/presentation/components/atoms/Text'
import { SectionEmptyIllustration } from '@/presentation/components/molecules/SectionEmptyIllustration'
import { SectionReadMore } from '@/presentation/components/molecules/SectionReadMore'
import { SectionToolbar } from '@/presentation/components/molecules/SectionToolbar'

export type MarketplaceSectionProps = {
  title: string
  icon: LucideIcon
  readMoreLabel?: string
  onReadMore?: () => void
  emptyTitle: string
  emptyDescription: string
  animationDelay?: number
}

export function MarketplaceSection({
  title,
  icon,
  readMoreLabel = 'مشاهده بیشتر',
  onReadMore,
  emptyTitle,
  emptyDescription,
  animationDelay = 0,
}: MarketplaceSectionProps) {
  return (
    <AnimatedReveal delay={animationDelay}>
      <section className="group/section">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Text as="h4" className="text-xl font-bold">
              {title}
            </Text>
            <SectionReadMore
              label={readMoreLabel}
              icon={ArrowLeft}
              onClick={onReadMore}
            />
          </div>
          <SectionToolbar />
        </div>

        <div className="min-h-[18rem] rounded-2xl bg-surface-muted/50 transition duration-300 ease-out group-hover/section:bg-surface-muted/70 motion-reduce:transition-none">
          <SectionEmptyIllustration
            icon={icon}
            title={emptyTitle}
            description={emptyDescription}
          />
        </div>
      </section>
    </AnimatedReveal>
  )
}
