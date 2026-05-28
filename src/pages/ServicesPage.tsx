import { AnimatedCard } from '../components/AnimatedCard'
import { SectionHeading } from '../components/SectionHeading'
import { SectionPanel } from '../components/SectionPanel'
import { serviceExpertise, serviceProcess, standOutPoints } from '../data/companyProfile'
import { services } from '../data/content'
import { backgroundImages } from '../data/visuals'

export function ServicesPage() {
  return (
    <div className="space-y-20">
      <SectionPanel backgroundImage={backgroundImages.services} className="!p-0">
        <div className="section-panel__content !p-8 sm:!p-12">
          <SectionHeading
            eyebrow="Services"
            title="What we do"
            description="Detailed product, development, and growth services for businesses that want strategy, execution, and launch support from one team."
            theme="dark"
          />
        </div>
      </SectionPanel>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Development services"
          title="Design, engineering, mobile, DevOps, and marketing expertise"
          description="Each service area is built to support real business outcomes with clear deliverables and practical technology choices."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          {services.map((service, index) => (
            <AnimatedCard key={service.title} className="p-7" delay={index * 70} hover="glow">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/20 text-sm font-bold text-brand-300 ring-1 ring-brand-400/30">
                {service.icon}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>

              <div className="mt-6 grid gap-3">
                {service.details.map((detail) => (
                  <div
                    key={detail}
                    className="rounded-2xl border border-white/5 bg-slate-900/40 px-4 py-4 text-sm leading-7 text-slate-300"
                  >
                    {detail}
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">Tech stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.techStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Our expertise"
          title="Detailed expertise across the full delivery cycle"
          description="We support the parts of digital execution that usually get split across different teams, making the full process easier to manage."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {serviceExpertise.map((item, index) => (
            <AnimatedCard key={item.title} className="p-7" delay={index * 80}>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.focus.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full bg-brand-500/15 px-3 py-2 text-xs font-semibold text-brand-300 ring-1 ring-brand-400/20"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="What makes us stand out"
          title="Why businesses choose to work with us"
          description="Our studio model is built for clients who want clarity, speed, and connected execution rather than disconnected service vendors."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {standOutPoints.map((point, index) => (
            <AnimatedCard key={point.title} className="p-6" delay={index * 60}>
              <h3 className="text-lg font-semibold text-white">{point.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{point.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Process"
          title="From strategy to marketing"
          description="Our workflow is designed to move from product thinking into design, development, launch, and growth without losing momentum."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {serviceProcess.map((item, index) => (
            <AnimatedCard key={item.step} className="p-7" delay={index * 70}>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-300">{item.step}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>
    </div>
  )
}
