import { Search } from 'lucide-react'
import { Icon } from '@/presentation/components/atoms/Icon'
import { Input } from '@/presentation/components/atoms/Input'

type SearchFieldProps = {
  placeholder: string
  value?: string
  onChange?: (value: string) => void
}

export function SearchField({
  placeholder,
  value,
  onChange,
}: SearchFieldProps) {
  return (
    <div className="group relative w-full max-w-4xl">
      <span className="pointer-events-none absolute inset-y-0 start-5 flex items-center text-text-muted transition duration-200 ease-out group-focus-within:text-primary">
        <Icon icon={Search} size={22} />
      </span>
      <Input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        className="rounded-full border border-primary/20 bg-surface py-4 ps-14 pe-5 text-base shadow-search transition duration-200 ease-out hover:border-primary/35 hover:shadow-lift focus-visible:border-primary/50 focus-visible:shadow-lift focus-visible:ring-2 focus-visible:ring-primary/25 motion-reduce:transition-none"
        aria-label={placeholder}
      />
    </div>
  )
}
