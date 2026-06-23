import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { SendHorizontal } from 'lucide-react'
import { Button } from '@/presentation/components/atoms/Button'
import { Icon } from '@/presentation/components/atoms/Icon'

type ChatComposerProps = {
  placeholder: string
  sendLabel: string
  onSend: (message: string) => void
}

export function ChatComposer({
  placeholder,
  sendLabel,
  onSend,
}: ChatComposerProps) {
  const [value, setValue] = useState('')

  const submit = () => {
    const trimmed = value.trim()
    if (!trimmed) {
      return
    }
    onSend(trimmed)
    setValue('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submit()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 rounded-lg border border-border bg-surface p-2 shadow-search transition duration-200 ease-out focus-within:border-primary/50 focus-within:shadow-lift motion-reduce:transition-none"
    >
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        aria-label={placeholder}
        className="max-h-40 min-h-10 w-full resize-none bg-transparent px-2 py-2 text-sm text-text placeholder:text-text-muted focus:outline-none"
      />
      <Button
        type="submit"
        aria-label={sendLabel}
        disabled={!value.trim()}
        className="gap-1.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Icon icon={SendHorizontal} size={16} />
        <span className="hidden sm:inline">{sendLabel}</span>
      </Button>
    </form>
  )
}
