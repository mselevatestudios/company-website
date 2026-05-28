import type { CSSProperties, ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

type AnimatedCardProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'article' | 'div' | 'blockquote'
  hover?: 'lift' | 'glow' | 'none'
}

export function AnimatedCard({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  hover = 'lift',
}: AnimatedCardProps) {
  const ref = useScrollReveal<HTMLElement>()
  const hoverClass =
    hover === 'glow' ? 'glass-card--glow' : hover === 'lift' ? 'glass-card--lift' : 'glass-card--static'

  return (
    <Tag
      ref={ref as never}
      className={`glass-card reveal-on-scroll ${hoverClass} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
