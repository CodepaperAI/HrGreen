import { Container } from '@/components/ui/Container'
import { Heading, Subheading } from '@/components/ui/Heading'
import { MarketCard, MarketCardGrid } from './MarketCard'
import Link from 'next/link'

interface Market {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  audience?: string
  stats?: {
    value: string
    label: string
  }
}

interface WhoWeHelpProps {
  title?: string
  subtitle?: string
  markets?: Market[]
}

const defaultMarkets: Market[] = [
  {
    title: 'Public Sector',
    description:
      'Government agencies trust HR Green for infrastructure that serves communities—transportation, water systems, and public facilities built to last generations.',
    href: '/markets/public-sector',
    audience: 'Government',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Private Sector',
    description:
      'Developers and private companies partner with us for efficient, cost-effective project delivery without sacrificing quality or compliance.',
    href: '/markets/private-sector',
    audience: 'Developers',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Utilities',
    description:
      'Water, wastewater, and energy providers rely on our expertise for critical infrastructure that keeps communities running.',
    href: '/markets/utilities',
    audience: 'Utilities',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]

export function WhoWeHelp({
  title = 'Who We Help',
  subtitle = 'We understand that different markets have different needs. Our expertise is tailored to serve each sector effectively.',
  markets = defaultMarkets,
}: WhoWeHelpProps) {
  return (
    <section className="py-28 lg:py-36 bg-white border-y border-neutral-200/80 relative overflow-hidden">
      {/* Premium background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />

      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading as="h2" size="display-4xl" className="mb-6 text-neutral-800 tracking-tight">
            {title}
          </Heading>
          <Subheading size="body-lg" className="text-neutral-600">{subtitle}</Subheading>
        </div>

        <MarketCardGrid markets={markets} />

        <div className="mt-16 text-center">
          <Link
            href="/markets"
            className="group inline-flex items-center text-primary-500 font-sans font-semibold hover:text-primary-600 transition-colors"
          >
            Explore All Markets
            <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  )
}