import {
  Briefcase,
  Clock,
  FilePenLine,
  Handshake,
  Home,
  LayoutTemplate,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Wrench,
} from 'lucide-react'
import type { ContractCategory } from '@/presentation/components/organisms/ContractTypeRow'
import type { MarketplaceSectionProps } from '@/presentation/components/organisms/MarketplaceSection'

export const marketplaceHomeContent = {
  headline: 'امروز چه قراردادی می‌خواهید طراحی کنید؟',
  searchPlaceholder: 'جستجوی قراردادها، پوشه‌ها و بارگذاری‌ها',
  popularSearchesLabel: 'جستجوهای پرطرفدار:',
  popularSearches: ['قرارداد اجاره', 'قرارداد کار', 'قرارداد فروش', 'NDA'],
  readMoreLabel: 'مشاهده بیشتر',
  emptyTitle: 'امکانات در انتظار شماست',
  emptyDescription: 'با ساختن یک قرارداد شروع کنید.',
} as const

export const contractCategories: ContractCategory[] = [
  {
    id: 'rental',
    label: 'اجاره',
    icon: Home,
    colorClass: 'bg-orange-500',
  },
  {
    id: 'employment',
    label: 'استخدام',
    icon: Briefcase,
    colorClass: 'bg-pink-500',
  },
  {
    id: 'sales',
    label: 'فروش',
    icon: ShoppingCart,
    colorClass: 'bg-blue-500',
  },
  {
    id: 'services',
    label: 'خدمات',
    icon: Wrench,
    colorClass: 'bg-green-500',
  },
  {
    id: 'partnership',
    label: 'مشارکت',
    icon: Handshake,
    colorClass: 'bg-primary',
  },
  {
    id: 'custom',
    label: 'سفارشی',
    icon: LayoutTemplate,
    colorClass: 'bg-accent',
  },
]

export const marketplaceSections: Array<
  Pick<
    MarketplaceSectionProps,
    'title' | 'icon' | 'emptyTitle' | 'emptyDescription'
  >
> = [
  {
    title: 'اخیرها',
    icon: Clock,
    emptyTitle: marketplaceHomeContent.emptyTitle,
    emptyDescription: marketplaceHomeContent.emptyDescription,
  },
  {
    title: 'محبوب‌ترین‌ها',
    icon: TrendingUp,
    emptyTitle: marketplaceHomeContent.emptyTitle,
    emptyDescription: marketplaceHomeContent.emptyDescription,
  },
  {
    title: 'پیشنهاد ویژه',
    icon: Sparkles,
    emptyTitle: marketplaceHomeContent.emptyTitle,
    emptyDescription: marketplaceHomeContent.emptyDescription,
  },
  {
    title: 'پیش‌نویس‌های من',
    icon: FilePenLine,
    emptyTitle: marketplaceHomeContent.emptyTitle,
    emptyDescription: marketplaceHomeContent.emptyDescription,
  },
]
