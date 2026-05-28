import { Link } from 'react-router-dom'
import { AnimatedCard } from './AnimatedCard'

type PreviewCardProps = {
  title: string
  description: string
  category?: string
  to?: string
  delay?: number
}

export function PreviewCard({ title, description, category, to = '#', delay = 0 }: PreviewCardProps) {
  return (
    <AnimatedCard as="article" className="p-6" delay={delay} hover="glow">
      {category ? (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/20 text-sm font-bold text-brand-300 ring-1 ring-brand-400/30">
          {category}
        </span>
      ) : null}
      <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
      <Link
        to={to}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-300 transition hover:gap-2 hover:text-cyan-300"
      >
        Learn more <span aria-hidden="true">→</span>
      </Link>
    </AnimatedCard>
  )
}
