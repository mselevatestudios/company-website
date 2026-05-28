import type { ReactNode } from 'react'

type SectionPanelProps = {
  children: ReactNode
  backgroundImage?: string
  className?: string
  tinted?: boolean
}

export function SectionPanel({ children, backgroundImage, className = '', tinted = true }: SectionPanelProps) {
  return (
    <section className={`section-panel ${className}`}>
      {backgroundImage ? (
        <div
          className="section-panel__bg"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden="true"
        />
      ) : null}
      {tinted ? <div className="section-panel__tint" aria-hidden="true" /> : null}
      <div className="section-panel__content">{children}</div>
    </section>
  )
}
