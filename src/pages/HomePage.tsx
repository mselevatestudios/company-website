import { useRef, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatedCard } from '../components/AnimatedCard'
import { Button } from '../components/Button'
import { PreviewCard } from '../components/PreviewCard'
import { SectionHeading } from '../components/SectionHeading'
import { SectionPanel } from '../components/SectionPanel'
import { impactMetrics, studioQuote, studioStrengths } from '../data/companyProfile'
import { blogPosts, portfolioProjects, services, testimonials } from '../data/content'
import { backgroundImages } from '../data/visuals'
import { companyLogoAlt, companyLogoPath, companyName, companyTitle, googleMeetSchedulingUrl } from '../data/site'

const heroCapabilities = ['UI/UX', 'Frontend', 'Backend', 'Flutter', 'DevOps', 'Digital Marketing', 'Android']

const heroHighlights = [
  {
    title: 'UI/UX Systems',
    description: 'User flows, prototypes, design systems, and polished product interfaces.',
  },
  {
    title: 'Apps & Platforms',
    description: 'Frontend, backend, Flutter, and Android delivery built to scale cleanly.',
  },
  {
    title: 'Launch & Growth',
    description: 'DevOps automation and digital marketing support for faster momentum.',
  },
]

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null)

  const handleHeroPointerMove = (event: MouseEvent<HTMLElement>) => {
    const section = heroRef.current
    if (!section) {
      return
    }

    const bounds = section.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100

    section.style.setProperty('--spotlight-x', `${x}%`)
    section.style.setProperty('--spotlight-y', `${y}%`)
  }

  const resetHeroPointer = () => {
    const section = heroRef.current
    if (!section) {
      return
    }

    section.style.setProperty('--spotlight-x', '50%')
    section.style.setProperty('--spotlight-y', '50%')
  }

  return (
    <div className="space-y-24">
      <section
        ref={heroRef}
        className="hero-surface relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-white sm:px-10 lg:px-16"
        onMouseMove={handleHeroPointerMove}
        onMouseLeave={resetHeroPointer}
      >
        <div
          className="hero-surface__image"
          style={{ backgroundImage: `url(${backgroundImages.hero})` }}
          aria-hidden="true"
        />
        <div className="hero-surface__overlay" aria-hidden="true" />
        <div className="hero-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="hero-orb absolute -left-12 top-0 h-60 w-60 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
        <div className="hero-orb absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true" />

        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <img
                src={companyLogoPath}
                alt={companyLogoAlt}
                className="h-14 w-14 rounded-2xl object-cover ring-2 ring-white/20 shadow-lg shadow-black/30"
              />
              <p className="section-eyebrow">{companyName}</p>
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              <span className="text-gradient">End-to-end digital delivery</span> for brands that want design,
              engineering, and growth in one studio.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              {companyTitle} builds high-converting UI/UX, scalable frontend and backend systems, Flutter and Android
              apps, DevOps pipelines, and digital marketing campaigns that help businesses launch and grow faster.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to={googleMeetSchedulingUrl}>Schedule Meeting</Button>
              <Button to="/portfolio" variant="secondary">
                View Portfolio
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-3">
              {heroCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur-sm transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[360px]">
            <div className="absolute inset-0 rounded-[2rem] border border-white/12 bg-white/5 shadow-2xl shadow-slate-950/50 backdrop-blur-md" />

            {heroHighlights.map((item, index) => (
              <article
                key={item.title}
                className={`hero-chip absolute rounded-3xl border border-white/12 bg-slate-950/55 p-5 shadow-xl backdrop-blur-md ${
                  index === 0
                    ? 'left-4 top-5 max-w-[260px]'
                    : index === 1
                      ? 'right-4 top-20 max-w-[250px] hero-chip-delay'
                      : 'left-10 top-44 max-w-[250px] hero-chip-delay-2'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-100">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SectionPanel backgroundImage={backgroundImages.studio} className="!p-0">
        <div className="section-panel__content !p-8 sm:!p-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Who we are"
                title="A focused digital partner for product, engineering, and growth"
                description="We work with startups, growing brands, and established businesses that want one reliable team to shape the user experience, build the technology, and support growth after launch."
                align="left"
              />
              <div className="space-y-4 text-base leading-7 text-slate-300">
                <p>
                  {companyTitle} brings UI/UX design, frontend and backend engineering, Flutter and Android development,
                  DevOps enablement, and digital marketing together in one workflow.
                </p>
                <p>
                  Instead of splitting delivery across multiple vendors, we help teams move faster with clearer
                  priorities and digital experiences built around user needs and business goals.
                </p>
              </div>
              <AnimatedCard as="blockquote" className="p-6" delay={100}>
                <p className="text-lg leading-8 text-slate-200">"{studioQuote.quote}"</p>
                <footer className="mt-4 text-sm font-medium text-brand-300">
                  {studioQuote.author} — {studioQuote.role}
                </footer>
              </AnimatedCard>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {studioStrengths.map((item, index) => (
                <AnimatedCard key={item.title} className="p-6" delay={index * 80}>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-300">{item.title}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </SectionPanel>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Impact"
          title="Numbers that reflect delivery momentum"
          description="A quick snapshot of the scale and variety of work we support across product design, development, and digital growth."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {impactMetrics.map((metric, index) => (
            <AnimatedCard key={metric.label} className="p-6 text-center sm:text-left" delay={index * 70}>
              <p className="text-4xl font-black tracking-tight text-gradient">{metric.value}</p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand-300">{metric.label}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{metric.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <SectionPanel backgroundImage={backgroundImages.services} className="!p-0">
        <div className="section-panel__content space-y-8 !p-8 sm:!p-12">
          <SectionHeading eyebrow="Services" title="What we can help you with" theme="dark" />
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <PreviewCard
                key={service.title}
                category={service.icon}
                title={service.title}
                description={service.description}
                to="/services"
                delay={index * 90}
              />
            ))}
          </div>
        </div>
      </SectionPanel>

      <section className="space-y-8">
        <SectionHeading eyebrow="Portfolio" title="Selected client work" />
        <div className="grid gap-6 md:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <AnimatedCard
              key={project.slug}
              as="article"
              className="image-card overflow-hidden p-0"
              delay={index * 100}
              hover="glow"
            >
              <div className="image-card__media relative h-44">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover" loading="lazy" />
                <div className="image-card__overlay" aria-hidden="true" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">{project.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{project.description}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="Testimonials" title="Trusted by product leaders" />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <AnimatedCard key={item.name} as="blockquote" className="p-8" delay={index * 80}>
              <p className="text-lg leading-8 text-slate-200">"{item.quote}"</p>
              <footer className="mt-5 text-sm text-slate-400">
                <span className="font-semibold text-white">{item.name}</span> — {item.role}
              </footer>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading eyebrow="Blog" title="Insights from our team" />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, index) => (
            <AnimatedCard key={post.slug} as="article" className="p-6" delay={index * 90}>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{post.date}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{post.excerpt}</p>
              <Link
                to={`/blog/${post.slug}`}
                className="mt-4 inline-flex text-sm font-semibold text-brand-300 transition hover:text-cyan-300"
              >
                Read article →
              </Link>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="cta-band relative p-10 text-center text-white sm:p-14">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to build your next big product?</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">
            Let us discuss your goals and craft a roadmap that delivers measurable results.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
