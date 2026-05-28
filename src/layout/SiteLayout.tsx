import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { InteractiveCursor } from '../components/InteractiveCursor'
import { Navbar } from '../components/Navbar'
import { SiteBackground } from '../components/SiteBackground'

export function SiteLayout() {
  return (
    <div className="site-shell min-h-screen text-slate-200">
      <SiteBackground />
      <InteractiveCursor />
      <div className="relative z-10">
        <Navbar />
        <main className="mx-auto min-h-[calc(100vh-11rem)] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
