import { Home, MessageSquare } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavTo = '/' | '/chat'

export type NavItem = {
  to: NavTo
  label: string
  icon: LucideIcon
}

export const brandName = 'قراردادساز'

export const navItems: NavItem[] = [
  { to: '/', label: 'خانه', icon: Home },
  { to: '/chat', label: 'دستیار هوش مصنوعی', icon: MessageSquare },
]
