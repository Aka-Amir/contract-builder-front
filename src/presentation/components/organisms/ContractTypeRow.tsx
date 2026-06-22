import type { LucideIcon } from 'lucide-react'
import { CategoryChip } from '@/presentation/components/molecules/CategoryChip'

export type ContractCategory = {
  id: string
  label: string
  icon: LucideIcon
  colorClass: string
}

type ContractTypeRowProps = {
  categories: ContractCategory[]
  onCategoryClick?: (id: string) => void
}

export function ContractTypeRow({
  categories,
  onCategoryClick,
}: ContractTypeRowProps) {
  return (
    <div className="flex justify-start gap-1 overflow-x-auto pb-1 sm:justify-center sm:gap-2 sm:overflow-visible sm:flex-wrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {categories.map((category, index) => (
        <CategoryChip
          key={category.id}
          label={category.label}
          icon={category.icon}
          colorClass={category.colorClass}
          animationDelay={280 + index * 60}
          onClick={() => onCategoryClick?.(category.id)}
        />
      ))}
    </div>
  )
}
