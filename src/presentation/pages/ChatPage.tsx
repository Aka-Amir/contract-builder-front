import { ChatThread } from '@/presentation/components/organisms/ChatThread'
import { ConversationSidebar } from '@/presentation/components/organisms/ConversationSidebar'
import { ChatShellTemplate } from '@/presentation/components/templates/ChatShellTemplate'
import { useChatSession } from '@/presentation/hooks/use-chat-session'
import { chatContent } from '@/shared/constants/chat-mock-data'

export function ChatPage() {
  const {
    conversations,
    activeConversation,
    activeConversationId,
    selectConversation,
    startNewConversation,
    sendMessage,
  } = useChatSession()

  return (
    <ChatShellTemplate
      sidebar={
        <ConversationSidebar
          title={chatContent.sidebarTitle}
          newChatLabel={chatContent.newChatLabel}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={selectConversation}
          onNewConversation={startNewConversation}
        />
      }
      main={
        <ChatThread
          conversation={activeConversation}
          labels={{
            composerPlaceholder: chatContent.composerPlaceholder,
            sendLabel: chatContent.sendLabel,
            emptyTitle: chatContent.emptyTitle,
            emptyDescription: chatContent.emptyDescription,
            assistantName: chatContent.assistantName,
            userName: chatContent.userName,
          }}
          onSendMessage={sendMessage}
        />
      }
    />
  )
}
