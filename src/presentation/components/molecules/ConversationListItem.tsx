import { MessageSquare } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { cn } from '@/shared/utils/cn'

type ConversationListItemProps = {
  title: string
  isActive: boolean
  onSelect: () => void
}

export function ConversationListItem({
  title,
  isActive,
  onSelect,
}: ConversationListItemProps) {
  return (
    <button
      type="button"
      aria-current={isActive}
      onClick={onSelect}
      className={cn(
        'flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-start text-sm transition duration-200 ease-out hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none',
        isActive ? 'bg-surface-muted font-medium text-text' : 'text-text-muted',
      )}
    >
      <Icon icon={MessageSquare} size={16} />
      <span className="truncate">{title}</span>
    </button>
  )
}
