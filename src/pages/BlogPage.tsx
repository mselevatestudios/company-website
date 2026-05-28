import { Link } from 'react-router-dom'
import { AnimatedCard } from '../components/AnimatedCard'
import { SectionHeading } from '../components/SectionHeading'
import { blogPosts } from '../data/content'

export function BlogPage() {
  return (
    <div className="space-y-16">
      <SectionHeading
        eyebrow="Blog"
        title="Product, design, and engineering insights"
        description="Practical strategies from our team to help your product organization deliver better outcomes."
      />

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <AnimatedCard
            key={post.slug}
            as="article"
            className="image-card overflow-hidden p-0"
            delay={index * 90}
            hover="glow"
          >
            <div className="image-card__media relative h-44">
              <img src={post.image} alt={post.title} className="h-full w-full object-cover" loading="lazy" />
              <div className="image-card__overlay" aria-hidden="true" />
            </div>
            <div className="space-y-3 p-6">
              <p className="text-xs uppercase tracking-wide text-slate-500">{post.date}</p>
              <h3 className="text-lg font-semibold text-white">{post.title}</h3>
              <p className="text-sm text-slate-400">{post.excerpt}</p>
              <Link
                className="inline-flex text-sm font-semibold text-brand-300 transition hover:text-cyan-300"
                to={`/blog/${post.slug}`}
              >
                Read more →
              </Link>
            </div>
          </AnimatedCard>
        ))}
      </section>
    </div>
  )
}
