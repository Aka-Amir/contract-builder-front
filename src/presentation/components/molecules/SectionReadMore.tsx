import type { LucideIcon } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Text } from '@/presentation/components/atoms/Text'

type SectionReadMoreProps = {
  label: string
  icon: LucideIcon
  onClick?: () => void
}

export function SectionReadMore({ label, icon, onClick }: SectionReadMoreProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-primary transition duration-200 ease-out hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none"
    >
      <Text as="span" className="text-primary underline decoration-primary/40 underline-offset-4 transition duration-200 ease-out group-hover:decoration-primary">
        {label}
      </Text>
      <Icon
        icon={icon}
        size={16}
        className="transition duration-200 ease-out group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0"
      />
    </button>
  )
}
