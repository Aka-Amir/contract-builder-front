import { Text } from '@/presentation/components/atoms/Text'
import { cn } from '@/shared/utils/cn'
import type { ChatRole } from '@/shared/constants/chat-mock-data'

type ChatMessageBubbleProps = {
  role: ChatRole
  content: string
  authorLabel: string
}

export function ChatMessageBubble({
  role,
  content,
  authorLabel,
}: ChatMessageBubbleProps) {
  const isUser = role === 'user'

  return (
    <div
      className={cn(
        'flex w-full flex-col gap-1',
        isUser ? 'items-end' : 'items-start',
      )}
    >
      <Text tone="muted" className="px-1 text-xs font-medium">
        {authorLabel}
      </Text>
      <div
        className={cn(
          'max-w-[80%] animate-fade-in rounded-lg px-4 py-2.5 text-sm leading-relaxed shadow-panel',
          isUser
            ? 'bg-primary text-white'
            : 'border border-border bg-surface text-text',
        )}
      >
        {content}
      </div>
    </div>
  )
}
