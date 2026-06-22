import type { LucideIcon } from 'lucide-react'
import { Sparkles } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Text } from '@/presentation/components/atoms/Text'

type SectionEmptyIllustrationProps = {
  icon: LucideIcon
  title: string
  description: string
}

export function SectionEmptyIllustration({
  icon,
  title,
  description,
}: SectionEmptyIllustrationProps) {
  return (
    <div className="relative flex flex-col items-center px-6 py-10 text-center">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
        aria-hidden
      >
        <span className="absolute -start-6 top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
        <span className="absolute end-10 top-4 h-20 w-20 rounded-full bg-accent/15 blur-2xl" />
        <span className="absolute bottom-6 start-1/3 h-16 w-16 rounded-full bg-success/10 blur-xl" />
      </div>

      <div className="relative mb-6 animate-icon-float">
        <div className="absolute -end-3 -top-3 animate-sparkle text-warning/80">
          <Icon icon={Sparkles} size={18} />
        </div>
        <div className="absolute -bottom-2 -start-4 animate-sparkle text-accent/70 [animation-delay:1.5s]">
          <Icon icon={Sparkles} size={14} />
        </div>
        <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl bg-surface shadow-panel transition duration-300 ease-out group-hover/section:shadow-lift">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon icon={icon} size={44} />
          </div>
        </div>
      </div>

      <Text as="h3" className="relative text-lg font-bold">
        {title}
      </Text>
      <Text tone="muted" className="relative mt-2 max-w-md text-sm leading-6">
        {description}
      </Text>
    </div>
  )
}
