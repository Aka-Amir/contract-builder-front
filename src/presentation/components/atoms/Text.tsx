import type { ReactNode } from 'react'

type TextProps = {
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4'
  tone?: 'default' | 'muted' | 'danger'
  children: ReactNode
  className?: string
}

const toneClasses: Record<NonNullable<TextProps['tone']>, string> = {
  default: 'text-text',
  muted: 'text-text-muted',
  danger: 'text-danger',
}

export function Text({
  as: Component = 'p',
  tone = 'default',
  className = '',
  children,
}: TextProps) {
  return (
    <Component className={`${toneClasses[tone]} ${className}`}>{children}</Component>
  )
}
