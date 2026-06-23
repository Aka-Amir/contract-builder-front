import { useCallback, useMemo, useState } from 'react'
import {
  cannedAssistantReply,
  chatContent,
  mockConversations,
  type ChatMessage,
  type Conversation,
} from '@/shared/constants/chat-mock-data'

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function deriveTitle(message: string) {
  const trimmed = message.trim()
  if (trimmed.length <= 30) {
    return trimmed
  }
  return `${trimmed.slice(0, 30)}…`
}

export function useChatSession() {
  const [conversations, setConversations] =
    useState<Conversation[]>(mockConversations)
  const [activeConversationId, setActiveConversationId] = useState<string>(
    mockConversations[0]?.id ?? '',
  )

  const activeConversation = useMemo(
    () =>
      conversations.find(
        (conversation) => conversation.id === activeConversationId,
      ) ?? null,
    [conversations, activeConversationId],
  )

  const selectConversation = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId)
  }, [])

  const startNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: createId('conv'),
      title: chatContent.newChatLabel,
      messages: [],
    }
    setConversations((current) => [newConversation, ...current])
    setActiveConversationId(newConversation.id)
  }, [])

  const sendMessage = useCallback(
    (content: string) => {
      const trimmed = content.trim()
      if (!trimmed) {
        return
      }

      const userMessage: ChatMessage = {
        id: createId('msg'),
        role: 'user',
        content: trimmed,
      }
      const assistantMessage: ChatMessage = {
        id: createId('msg'),
        role: 'assistant',
        content: cannedAssistantReply,
      }

      setConversations((current) => {
        if (!activeConversationId) {
          const newConversation: Conversation = {
            id: createId('conv'),
            title: deriveTitle(trimmed),
            messages: [userMessage, assistantMessage],
          }
          setActiveConversationId(newConversation.id)
          return [newConversation, ...current]
        }

        return current.map((conversation) => {
          if (conversation.id !== activeConversationId) {
            return conversation
          }
          const isFirstMessage = conversation.messages.length === 0
          return {
            ...conversation,
            title: isFirstMessage ? deriveTitle(trimmed) : conversation.title,
            messages: [...conversation.messages, userMessage, assistantMessage],
          }
        })
      })
    },
    [activeConversationId],
  )

  return {
    conversations,
    activeConversation,
    activeConversationId,
    selectConversation,
    startNewConversation,
    sendMessage,
  }
}

export type UseChatSessionResult = ReturnType<typeof useChatSession>
