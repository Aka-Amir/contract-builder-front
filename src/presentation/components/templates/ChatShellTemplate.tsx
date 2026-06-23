import type { ReactNode } from 'react'

type ChatShellTemplateProps = {
  sidebar: ReactNode
  main: ReactNode
}

export function ChatShellTemplate({ sidebar, main }: ChatShellTemplateProps) {
  return (
    <main className="flex h-[calc(100dvh-4rem-1px)] min-h-0 overflow-hidden bg-bg">
      {sidebar}
      {main}
    </main>
  )
}
