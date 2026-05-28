import { AnimatedCard } from '../components/AnimatedCard'
import { SectionHeading } from '../components/SectionHeading'
import { SectionPanel } from '../components/SectionPanel'
import { coreValues, companyStory, impactMetrics, missionVisionValues, studioQuote } from '../data/companyProfile'
import { team, testimonials } from '../data/content'
import { backgroundImages } from '../data/visuals'
import { companyTitle } from '../data/site'

export function AboutPage() {
  return (
    <div className="space-y-20">
      <SectionPanel backgroundImage={backgroundImages.about} className="!p-0">
        <div className="section-panel__content space-y-8 !p-8 sm:!p-12">
          <SectionHeading
            eyebrow="About us"
            title="Our story, mission, values, and the way we build"
            description={`${companyTitle} is a technology-focused studio built to help businesses create better digital products and stronger online growth with one connected team.`}
            theme="dark"
          />
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="space-y-4 text-base leading-8 text-slate-300">
              <p>
                We combine UI/UX thinking, frontend and backend engineering, Flutter and Android development, DevOps,
                and digital marketing into a practical delivery model that keeps product direction and execution aligned.
              </p>
              <p>
                Our work is built for teams that need more than isolated design files or code handoffs. We help shape
                the product, build the system, support the launch, and improve performance over time.
              </p>
            </div>
            <AnimatedCard as="blockquote" className="p-8" delay={80}>
              <p className="text-lg leading-8 text-slate-200">"{studioQuote.quote}"</p>
              <footer className="mt-5 text-sm font-medium text-brand-300">
                {studioQuote.author} — {studioQuote.role}
              </footer>
            </AnimatedCard>
          </div>
        </div>
      </SectionPanel>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Our story"
          title="How the studio grew into an end-to-end delivery partner"
          description="Our journey has been shaped by one core belief: digital work gets better when strategy, design, engineering, and growth are connected."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {companyStory.map((chapter, index) => (
            <AnimatedCard key={chapter.title} className="p-8" delay={index * 90}>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">0{index + 1}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{chapter.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{chapter.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Mission, vision, and values"
          title="The principles that shape every engagement"
          description="We want every project to feel clear, collaborative, and ready to scale, not just visually impressive."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {missionVisionValues.map((item, index) => (
            <AnimatedCard key={item.title} className="p-8" delay={index * 80}>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Core values"
          title="What clients can expect when they work with us"
          description="These values influence how we plan projects, review quality, collaborate with teams, and define success."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {coreValues.map((value, index) => (
            <AnimatedCard key={value.title} className="p-6" delay={index * 60}>
              <h3 className="text-lg font-semibold text-white">{value.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{value.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="section-panel overflow-hidden">
        <div className="section-panel__tint !bg-slate-950/90" aria-hidden="true" />
        <div className="section-panel__content space-y-8">
          <SectionHeading
            eyebrow="Studio impact"
            title="Projects, partners, and user reach"
            description="A quick view of the scale we support across digital product delivery and launch-focused execution."
            theme="dark"
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {impactMetrics.map((metric, index) => (
              <AnimatedCard key={metric.label} className="p-6" delay={index * 70}>
                <p className="text-4xl font-black tracking-tight text-gradient">{metric.value}</p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand-300">{metric.label}</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">{metric.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Partner quotes"
          title="What clients value most in our work"
          description="The feedback we hear most often is about clarity, speed, and the confidence that comes from consistent execution."
        />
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
        <SectionHeading eyebrow="Leadership" title="Meet the team" />
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((member, index) => (
            <AnimatedCard key={member.name} className="p-6 text-center" delay={index * 90} hover="glow">
              <img
                src={member.photo}
                alt={member.name}
                className="mx-auto h-28 w-28 rounded-full object-cover ring-2 ring-brand-400/30 transition hover:ring-brand-400/60"
                loading="lazy"
              />
              <h3 className="mt-4 text-lg font-semibold text-white">{member.name}</h3>
              <p className="text-sm font-medium text-brand-300">{member.role}</p>
              <p className="mt-2 text-sm text-slate-400">{member.bio}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>
    </div>
  )
}
