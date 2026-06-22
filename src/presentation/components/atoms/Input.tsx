import type { InputHTMLAttributes } from 'react'
import { cn } from '@/shared/utils/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full bg-transparent text-sm text-text placeholder:text-text-muted focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}
