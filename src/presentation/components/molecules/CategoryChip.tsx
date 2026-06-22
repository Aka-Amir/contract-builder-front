import type { LucideIcon } from 'lucide-react'
import { AnimatedReveal } from '@/presentation/components/atoms/AnimatedReveal'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Text } from '@/presentation/components/atoms/Text'
import { cn } from '@/shared/utils/cn'

type CategoryChipProps = {
  label: string
  icon: LucideIcon
  colorClass: string
  animationDelay?: number
  onClick?: () => void
}

export function CategoryChip({
  label,
  icon,
  colorClass,
  animationDelay = 0,
  onClick,
}: CategoryChipProps) {
  return (
    <AnimatedReveal delay={animationDelay}>
      <button
        type="button"
        onClick={onClick}
        className="group flex w-[5.5rem] cursor-pointer flex-col items-center gap-2.5 rounded-xl p-2 transition duration-200 ease-out hover:bg-surface/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none sm:w-24"
        aria-label={label}
      >
        <span
          className={cn(
            'flex h-16 w-16 items-center justify-center rounded-full text-white shadow-md transition duration-200 ease-out group-hover:-translate-y-0.5 group-hover:shadow-lift motion-reduce:group-hover:translate-y-0',
            colorClass,
          )}
        >
          <Icon icon={icon} size={28} />
        </span>
        <Text
          as="span"
          className="text-center text-xs font-medium leading-tight transition duration-200 ease-out group-hover:text-primary"
        >
          {label}
        </Text>
      </button>
    </AnimatedReveal>
  )
}
