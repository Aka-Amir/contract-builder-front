import { ArrowUpDown, LayoutList } from 'lucide-react'
import { FilterDropdown } from '@/presentation/components/molecules/FilterDropdown'
import { IconButton } from '@/presentation/components/molecules/IconButton'
import {
  ownerFilterOptions,
  typeFilterOptions,
} from '@/shared/constants/marketplace-filter-options'

export function SectionToolbar() {
  return (
    <div className="hidden items-center gap-2 sm:flex">
      <FilterDropdown
        options={ownerFilterOptions}
        defaultOptionId="owner"
        ariaLabel="فیلتر مالک"
      />
      <FilterDropdown
        options={typeFilterOptions}
        defaultOptionId="all"
        ariaLabel="فیلتر نوع قرارداد"
      />
      <IconButton icon={ArrowUpDown} label="مرتب‌سازی" />
      <IconButton icon={LayoutList} label="نمایش لیست" />
    </div>
  )
}
