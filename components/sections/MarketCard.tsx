import Link from 'next/link'
import { cn } from '@/lib/utils'

interface MarketCardProps {
  title: string
  description: string
  href: string
  icon?: React.ReactNode
  stats?: {
    value: string
    label: string
  }
  audience?: string
}

export function MarketCard({
  title,
  description,
  href,
  icon,
  stats,
  audience,
}: MarketCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group relative block p-8 lg:p-9 rounded-2xl transition-all duration-500',
        'bg-white border border-neutral-200/80 shadow-elegant',
        'hover:shadow-luxury hover:border-primary-200/50 hover:-translate-y-1.5'
      )}
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 via-primary-500/5 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Audience badge - top right */}
      {audience && (
        <div className="absolute top-5 right-5">
          <span className="px-3 py-1.5 rounded-full bg-gradient-to-r from-primary-100 to-primary-50 text-primary-700 text-[11px] font-sans font-semibold border border-primary-200/50 shadow-sm">
            {audience}
          </span>
        </div>
      )}

      {/* Icon - primary background for markets */}
      {icon && (
        <div className="relative mb-6 w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 border border-primary-500 flex items-center justify-center text-white shadow-md shadow-primary-500/20 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
          {icon}
        </div>
      )}

      {/* Content */}
      <h3 className="relative font-serif text-xl font-semibold text-neutral-800 mb-3 group-hover:text-primary-600 transition-colors duration-300">
        {title}
      </h3>
      <p className="relative text-neutral-600 text-[15px] font-sans leading-relaxed mb-6">
        {description}
      </p>

      {/* Stats - market specific */}
      {stats && (
        <div className="relative pt-5 border-t border-neutral-200/50">
          <div className="text-primary-500 font-serif text-3xl font-bold tracking-tight">
            {stats.value}
          </div>
          <div className="text-neutral-500 text-[11px] font-sans uppercase tracking-widest">
            {stats.label}
          </div>
        </div>
      )}

      {/* Arrow - bottom right - Premium */}
      <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-400 group-hover:bg-primary-500 group-hover:border-primary-500 group-hover:text-white group-hover:shadow-md transition-all duration-300">
        <svg className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}

interface MarketCardGridProps {
  markets: MarketCardProps[]
  title?: string
  subtitle?: string
}

export function MarketCardGrid({ markets, title, subtitle }: MarketCardGridProps) {
  return (
    <div>
      {title && (
        <div className="text-center mb-14">
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-neutral-600 text-body-lg max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {markets.map((market, index) => (
          <MarketCard key={index} {...market} />
        ))}
      </div>
    </div>
  )
}