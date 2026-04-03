import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components/ui/Container'
import { Heading } from '@/components/ui/Heading'
import { Badge } from '@/components/ui/Badge'

interface Insight {
  title: string
  description: string
  category: string
  href: string
  image: string
  date: string
  readTime?: string
}

interface InsightsPreviewProps {
  title?: string
  subtitle?: string
  insights?: Insight[]
}

const defaultInsights: Insight[] = [
  {
    title: 'The Future of Sustainable Infrastructure Design',
    description: 'Exploring how modern civil engineering is incorporating sustainability principles into infrastructure projects.',
    category: 'Industry Insights',
    href: '/insights/future-sustainable-infrastructure',
    image: '/images/hero-infrastructure.jpg',
    date: 'March 15, 2026',
    readTime: '8 min read',
  },
  {
    title: 'Streamlining Land Development Approvals',
    description: 'Best practices for navigating the complex regulatory landscape of land development projects.',
    category: 'Best Practices',
    href: '/insights/streamlining-land-development',
    image: '/images/land-development.jpg',
    date: 'March 8, 2026',
    readTime: '6 min read',
  },
  {
    title: 'Modernizing Public Water Systems',
    description: 'Strategies for upgrading aging water infrastructure while maintaining service continuity.',
    category: 'Technical',
    href: '/insights/modernizing-public-water-systems',
    image: '/images/water-facility.jpg',
    date: 'February 28, 2026',
    readTime: '10 min read',
  },
]

export function InsightsPreview({
  title = 'Latest Insights',
  subtitle = 'Stay informed with expert perspectives on civil engineering, infrastructure, and land development.',
  insights = defaultInsights,
}: InsightsPreviewProps) {
  return (
    <section className="py-28 lg:py-36 bg-neutral-50 border-y border-neutral-200/80 relative overflow-hidden">
      {/* Premium texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #5d9741 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <Container>
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <Heading as="h2" size="display-3xl" className="mb-4 text-neutral-800 tracking-tight">
              {title}
            </Heading>
            <p className="text-neutral-600 text-body-lg max-w-xl leading-relaxed">
              {subtitle}
            </p>
          </div>
          <Link
            href="/insights"
            className="group flex items-center text-primary-500 font-sans font-semibold hover:text-primary-600 transition-colors whitespace-nowrap"
          >
            View All Insights
            <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {insights.map((insight, index) => (
            <Link
              key={index}
              href={insight.href}
              className="group block rounded-2xl overflow-hidden bg-white border border-neutral-200/80 shadow-elegant hover:shadow-luxury hover:border-primary-200/50 hover:-translate-y-1 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={insight.image}
                  alt={insight.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-transparent to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-7">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="primary" size="sm">
                    {insight.category}
                  </Badge>
                  <span className="text-neutral-500 text-[12px] font-sans">
                    {insight.date}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-neutral-800 mb-3 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2">
                  {insight.title}
                </h3>

                <p className="text-neutral-600 text-[14px] font-sans leading-relaxed line-clamp-2 mb-4">
                  {insight.description}
                </p>

                {insight.readTime && (
                  <div className="flex items-center text-neutral-500 text-[12px] font-sans">
                    <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {insight.readTime}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}