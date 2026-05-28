import { Link, useParams } from 'react-router-dom'
import { AnimatedCard } from '../components/AnimatedCard'
import { blogPosts } from '../data/content'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <AnimatedCard className="p-10 text-center">
        <h1 className="text-3xl font-bold text-white">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-flex text-sm font-semibold text-brand-300 hover:text-cyan-300">
          Back to blog
        </Link>
      </AnimatedCard>
    )
  }

  return (
    <AnimatedCard as="article" className="mx-auto max-w-3xl space-y-6 p-8 sm:p-10" hover="none">
      <p className="text-sm uppercase tracking-wide text-slate-500">{post.date}</p>
      <h1 className="text-4xl font-bold tracking-tight text-white">{post.title}</h1>
      <div className="image-card__media overflow-hidden rounded-xl">
        <img
          src={post.image}
          alt={post.title}
          className="h-72 w-full object-cover transition duration-700 hover:scale-105"
          loading="lazy"
        />
      </div>
      <p className="leading-8 text-slate-300">{post.content}</p>
      <Link to="/blog" className="inline-flex text-sm font-semibold text-brand-300 hover:text-cyan-300">
        Back to all posts
      </Link>
    </AnimatedCard>
  )
}
