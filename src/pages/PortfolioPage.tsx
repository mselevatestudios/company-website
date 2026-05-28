import { useMemo, useState } from 'react'
import { AnimatedCard } from '../components/AnimatedCard'
import { SectionHeading } from '../components/SectionHeading'
import { SectionPanel } from '../components/SectionPanel'
import { portfolioProjects } from '../data/content'
import { backgroundImages } from '../data/visuals'

export function PortfolioPage() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const activeProject = useMemo(
    () => portfolioProjects.find((project) => project.slug === activeSlug) ?? null,
    [activeSlug],
  )

  return (
    <div className="space-y-16">
      <SectionPanel backgroundImage={backgroundImages.portfolio} className="!p-0">
        <div className="section-panel__content !p-8 sm:!p-12">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects we are proud of"
            description="A curated set of recent engagements across SaaS, healthcare, and commerce."
            theme="dark"
          />
        </div>
      </SectionPanel>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolioProjects.map((project, index) => (
          <AnimatedCard
            key={project.slug}
            as="article"
            className="image-card overflow-hidden p-0"
            delay={index * 90}
            hover="glow"
          >
            <div className="image-card__media relative h-48">
              <img src={project.image} alt={project.title} className="h-full w-full object-cover" loading="lazy" />
              <div className="image-card__overlay" aria-hidden="true" />
            </div>
            <div className="space-y-3 p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">{project.category}</p>
              <h3 className="text-lg font-semibold text-white">{project.title}</h3>
              <p className="text-sm text-slate-400">{project.description}</p>
              <button
                type="button"
                className="text-sm font-semibold text-brand-300 transition hover:text-cyan-300"
                onClick={() => setActiveSlug(project.slug)}
              >
                View details →
              </button>
            </div>
          </AnimatedCard>
        ))}
      </section>

      {activeProject ? (
        <AnimatedCard className="p-8">
          <h3 className="text-2xl font-semibold text-white">{activeProject.title}</h3>
          <p className="mt-2 text-sm font-medium uppercase tracking-wide text-brand-300">{activeProject.category}</p>
          <p className="mt-4 text-slate-400">
            {activeProject.description} This engagement focused on measurable outcomes, scalable architecture, and
            long-term maintainability.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            onClick={() => setActiveSlug(null)}
          >
            Close
          </button>
        </AnimatedCard>
      ) : null}
    </div>
  )
}
