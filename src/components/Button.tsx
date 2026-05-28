import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export function Button({ to, children, variant = 'primary' }: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300'
  const styleMap = {
    primary:
      'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-600/30 hover:scale-105 hover:shadow-xl hover:shadow-brand-500/40',
    secondary:
      'border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:scale-105',
  }
  const className = `${baseStyles} ${styleMap[variant]}`
  const isExternal = to.startsWith('http://') || to.startsWith('https://')

  if (isExternal) {
    return (
      <a className={className} href={to} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }

  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  )
}
