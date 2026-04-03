import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  title: string
  description: string
  href: string
  icon?: React.ReactNode
  featured?: boolean
}

export function ServiceCard({
  title,
  description,
  href,
  icon,
  featured = false,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group relative block p-8 lg:p-9 rounded-2xl transition-all duration-500',
        'bg-white border border-neutral-200/80 shadow-elegant',
        'hover:shadow-luxury hover:border-primary-200/50 hover:-translate-y-1.5'
      )}
    >
      {/* Top accent line - premium engineering feel */}
      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Icon - distinctive for services */}
      {icon && (
        <div className="relative mb-6 w-14 h-14 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100/50 border border-primary-200/50 flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:border-primary-500 group-hover:text-white shadow-sm group-hover:shadow-md transition-all duration-300">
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

      {/* Arrow indicator - Premium */}
      <div className="relative flex items-center text-primary-500 text-[13px] font-sans font-semibold">
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2">Learn More</span>
        <svg
          className="w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300"
          fill="none"
          viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  )
}

interface ServiceCardGridProps {
  services: ServiceCardProps[]
  title?: string
  subtitle?: string
}

export function ServiceCardGrid({ services, title, subtitle }: ServiceCardGridProps) {
  return (
    <div>
      {title && (
        <div className="mb-14">
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-neutral-600 text-body-lg max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  )
}