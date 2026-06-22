export type FilterDropdownOption = {
  id: string
  label: string
}

export const ownerFilterOptions: FilterDropdownOption[] = [
  { id: 'owner', label: 'مالک' },
  { id: 'me', label: 'من' },
  { id: 'shared', label: 'اشتراک‌گذاری‌شده با من' },
  { id: 'team', label: 'تیم' },
]

export const typeFilterOptions: FilterDropdownOption[] = [
  { id: 'all', label: 'هر نوع' },
  { id: 'rental', label: 'اجاره' },
  { id: 'employment', label: 'استخدام' },
  { id: 'sales', label: 'فروش' },
  { id: 'services', label: 'خدمات' },
  { id: 'partnership', label: 'مشارکت' },
  { id: 'custom', label: 'سفارشی' },
]
