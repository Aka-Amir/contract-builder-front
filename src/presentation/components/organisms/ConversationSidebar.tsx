import { Plus } from 'lucide-react'
import { Button } from '@/presentation/components/atoms/Button'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Text } from '@/presentation/components/atoms/Text'
import { ConversationListItem } from '@/presentation/components/molecules/ConversationListItem'
import type { Conversation } from '@/shared/constants/chat-mock-data'

type ConversationSidebarProps = {
  title: string
  newChatLabel: string
  conversations: Conversation[]
  activeConversationId: string
  onSelectConversation: (conversationId: string) => void
  onNewConversation: () => void
}

export function ConversationSidebar({
  title,
  newChatLabel,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
}: ConversationSidebarProps) {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-e border-border bg-surface">
      <div className="border-b border-border p-4">
        <Button
          onClick={onNewConversation}
          className="w-full gap-2"
          aria-label={newChatLabel}
        >
          <Icon icon={Plus} size={16} />
          {newChatLabel}
        </Button>
      </div>

      <div className="px-4 pb-2 pt-4">
        <Text tone="muted" className="text-xs font-medium">
          {title}
        </Text>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        {conversations.map((conversation) => (
          <ConversationListItem
            key={conversation.id}
            title={conversation.title}
            isActive={conversation.id === activeConversationId}
            onSelect={() => onSelectConversation(conversation.id)}
          />
        ))}
      </nav>
    </aside>
  )
}
