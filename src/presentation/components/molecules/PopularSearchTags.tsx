import { Text } from '@/presentation/components/atoms/Text'

type PopularSearchTagsProps = {
  label: string
  tags: string[]
  onTagClick?: (tag: string) => void
}

export function PopularSearchTags({
  label,
  tags,
  onTagClick,
}: PopularSearchTagsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Text as="span" tone="muted" className="text-xs font-medium">
        {label}
      </Text>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onTagClick?.(tag)}
          className="cursor-pointer rounded-full border border-border bg-surface/80 px-3 py-1 text-xs font-medium text-text-muted transition duration-200 ease-out hover:border-primary/30 hover:bg-surface hover:text-primary hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none"
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
