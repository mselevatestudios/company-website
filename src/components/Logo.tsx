import { Link } from 'react-router-dom'
import { companyLogoAlt, companyLogoPath, companyName, companyTitle } from '../data/site'

type LogoProps = {
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
}

export function Logo({ showText = true, size = 'md' }: LogoProps) {
  return (
    <Link to="/" aria-label={companyTitle} className="group flex items-center gap-3">
      <img
        src={companyLogoPath}
        alt={companyLogoAlt}
        className={`${sizeMap[size]} shrink-0 rounded-xl object-cover ring-1 ring-white/15 shadow-md shadow-black/20 transition group-hover:ring-brand-400/50 group-hover:scale-105`}
      />
      {showText ? (
        <div className="hidden flex-col leading-none sm:flex">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-brand-400 transition group-hover:text-cyan-300">
            MS
          </span>
          <span className="text-sm font-black tracking-[0.14em] text-white sm:text-base">ELEVATE STUDIO</span>
        </div>
      ) : (
        <span className="sr-only">{companyName}</span>
      )}
    </Link>
  )
}
