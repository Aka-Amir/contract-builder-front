import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/presentation/components/atoms/Button'
import { Icon } from '@/presentation/components/atoms/Icon'
import { cn } from '@/shared/utils/cn'
import type { FilterDropdownOption } from '@/shared/constants/marketplace-filter-options'

type FilterDropdownProps = {
  options: FilterDropdownOption[]
  defaultOptionId: string
  ariaLabel: string
}

export function FilterDropdown({
  options,
  defaultOptionId,
  ariaLabel,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedId, setSelectedId] = useState(defaultOptionId)
  const containerRef = useRef<HTMLDivElement>(null)
  const listboxId = useId()

  const selected =
    options.find((option) => option.id === selectedId) ?? options[0]

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  return (
    <div ref={containerRef} className="relative">
      <Button
        type="button"
        variant="secondary"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={() => setIsOpen((open) => !open)}
        className="gap-1 rounded-full px-3 py-1.5 text-xs font-medium"
      >
        {selected?.label}
        <Icon
          icon={ChevronDown}
          size={14}
          className={cn(
            'transition duration-200 ease-out',
            isOpen && 'rotate-180',
          )}
        />
      </Button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute start-0 top-full z-20 mt-1 min-w-40 animate-fade-in rounded-lg border border-border bg-surface py-1 shadow-panel"
        >
          {options.map((option) => (
            <li key={option.id} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={option.id === selectedId}
                className={cn(
                  'w-full cursor-pointer px-3 py-2 text-start text-sm transition duration-200 ease-out hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none',
                  option.id === selectedId
                    ? 'bg-surface-muted font-medium text-text'
                    : 'text-text-muted',
                )}
                onClick={() => {
                  setSelectedId(option.id)
                  setIsOpen(false)
                }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
