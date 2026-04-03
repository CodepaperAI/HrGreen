import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

interface ProjectCardProps {
  title: string
  description: string
  href: string
  image: string
  category?: string
  location?: string
  featured?: boolean
}

export function ProjectCard({
  title,
  description,
  href,
  image,
  category,
  location,
  featured = false,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group block rounded-2xl overflow-hidden transition-all duration-500',
        'bg-white border border-neutral-200/80 shadow-elegant',
        'hover:shadow-luxury hover:border-primary-200/50 hover:-translate-y-1.5'
      )}
    >
      {/* Image with overlay */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-transparent to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Category badge - top left */}
        {category && (
          <div className="absolute top-4 left-4">
            <Badge variant="primary" size="sm">
              {category}
            </Badge>
          </div>
        )}

        {/* Location - bottom left overlay */}
        {location && (
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-neutral-900/95 to-transparent">
            <div className="flex items-center text-white/90 text-[13px] font-sans">
              <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {location}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 lg:p-7">
        <h3 className="font-serif text-xl font-semibold text-neutral-800 mb-3 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2">
          {title}
        </h3>
        <p className="text-neutral-600 text-[14px] font-sans leading-relaxed line-clamp-2 mb-5">
          {description}
        </p>

        {/* View link */}
        <div className="flex items-center text-primary-500 text-[13px] font-sans font-semibold group">
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2">View Project</span>
          <svg
            className="w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  )
}

interface ProjectCardGridProps {
  projects: ProjectCardProps[]
  title?: string
  subtitle?: string
  viewAllHref?: string
}

export function ProjectCardGrid({
  projects,
  title,
  subtitle,
  viewAllHref = '/projects',
}: ProjectCardGridProps) {
  return (
    <div>
      {title && (
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-neutral-800 mb-4 tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-neutral-600 text-body-lg max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          <Link
            href={viewAllHref}
            className="group flex items-center text-primary-500 font-sans font-semibold hover:text-primary-600 transition-colors whitespace-nowrap"
          >
            View All Projects
            <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  )
}