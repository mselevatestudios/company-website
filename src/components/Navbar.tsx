import { NavLink } from 'react-router-dom'
import { Button } from './Button'
import { Logo } from './Logo'
import { googleMeetSchedulingUrl } from '../data/site'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  return (
    <header className="nav-glass sticky top-0 z-30">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <div className="flex h-20 items-center justify-between">
          <Logo />
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link-glow text-sm font-medium transition ${isActive ? 'is-active text-brand-100' : 'text-slate-400 hover:text-white'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <Button to={googleMeetSchedulingUrl}>Schedule Meeting</Button>
          </div>
        </div>
        <ul className="flex gap-5 overflow-x-auto pb-4 text-sm md:hidden">
          {links.map((item) => (
            <li key={item.to} className="shrink-0">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `font-medium transition ${isActive ? 'text-brand-300' : 'text-slate-400 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
