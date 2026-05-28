import { Link } from 'react-router-dom'
import { Logo } from './Logo'

const footerLinks = [
  { label: 'Privacy', to: '#' },
  { label: 'Terms', to: '#' },
  { label: 'Support', to: '/contact' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-[0.06]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-xl text-sm text-slate-400">
            UI/UX, frontend, backend, Flutter, Android, DevOps, and digital marketing services for modern businesses.
          </p>
        </div>
        <div className="flex gap-6 text-sm">
          {footerLinks.map((link) => (
            <Link key={link.label} to={link.to} className="text-slate-400 transition hover:text-brand-300">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
