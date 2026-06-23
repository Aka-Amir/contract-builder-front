import { useEffect, useRef } from 'react'
import { Sparkles } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Text } from '@/presentation/components/atoms/Text'
import { ChatComposer } from '@/presentation/components/molecules/ChatComposer'
import { ChatMessageBubble } from '@/presentation/components/molecules/ChatMessageBubble'
import type { Conversation } from '@/shared/constants/chat-mock-data'

type ChatThreadLabels = {
  composerPlaceholder: string
  sendLabel: string
  emptyTitle: string
  emptyDescription: string
  assistantName: string
  userName: string
}

type ChatThreadProps = {
  conversation: Conversation | null
  labels: ChatThreadLabels
  onSendMessage: (message: string) => void
}

export function ChatThread({
  conversation,
  labels,
  onSendMessage,
}: ChatThreadProps) {
  const scrollAnchorRef = useRef<HTMLDivElement>(null)
  const messages = conversation?.messages ?? []
  const hasMessages = messages.length > 0

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  return (
    <section className="flex h-full min-h-0 flex-1 flex-col bg-bg">
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        {hasMessages ? (
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
            {messages.map((message) => (
              <ChatMessageBubble
                key={message.id}
                role={message.role}
                content={message.content}
                authorLabel={
                  message.role === 'user'
                    ? labels.userName
                    : labels.assistantName
                }
              />
            ))}
            <div ref={scrollAnchorRef} />
          </div>
        ) : (
          <div className="mx-auto flex h-full max-w-md flex-col items-center justify-center text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon icon={Sparkles} size={26} />
            </span>
            <Text as="h2" className="text-lg font-semibold">
              {labels.emptyTitle}
            </Text>
            <Text tone="muted" className="mt-1 text-sm">
              {labels.emptyDescription}
            </Text>
          </div>
        )}
      </div>

      <div className="border-t border-border bg-surface/60 px-4 py-4 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <ChatComposer
            placeholder={labels.composerPlaceholder}
            sendLabel={labels.sendLabel}
            onSend={onSendMessage}
          />
        </div>
      </div>
    </section>
  )
}
