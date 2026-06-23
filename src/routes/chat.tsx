import { createFileRoute } from '@tanstack/react-router'
import { ChatPage } from '@/presentation/pages/ChatPage'

export const Route = createFileRoute('/chat')({
  component: ChatPage,
})
