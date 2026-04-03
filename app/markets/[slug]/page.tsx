import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { ProjectCardGrid } from '@/components/sections/ProjectCard'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading } from '@/components/ui'

interface MarketPageProps {
  params: { slug: string }
}

const markets: Record<string, {
  title: string
  audience: string
  headline: string
  description: string
  heroImage: string
  whyChooseTitle: string
  valueProps: { title: string; description: string }[]
  services: { title: string; description: string; href: string; icon: React.ReactNode }[]
  relatedProjects: { title: string; description: string; href: string; image: string; category: string; location: string }[]
}> = {
  'public-sector': {
    title: 'Public Sector',
    audience: 'Government Agencies',
    headline: 'Infrastructure That Serves Communities for Generations',
    description: 'Public agencies face unique challenges—accountability to taxpayers, compliance with complex regulations, and the need to build infrastructure that serves communities for decades. HR Green has partnered with government entities for over 110 years to deliver projects that meet these high standards.',
    heroImage: '/images/water-facility.jpg',
    whyChooseTitle: 'Why Government Agencies Choose HR Green',
    valueProps: [
      { title: 'Accountability', description: 'We understand public sector accountability. Our documentation, transparency, and communication reflect the scrutiny that comes with taxpayer-funded projects.' },
      { title: 'Regulatory Expertise', description: 'From NEPA compliance to local zoning, we navigate the regulatory landscape efficiently to keep projects on schedule.' },
      { title: 'Grant Support', description: 'We help identify funding opportunities and prepare documentation for infrastructure grants and federal programs.' },
      { title: 'Long-Term Perspective', description: 'We design for durable infrastructure that considers maintenance, resilience, and evolving community needs.' },
    ],
    services: [
      { title: 'Transportation', description: 'Roadways, highways, bridges, and multimodal facilities for public use.', href: '/services/transportation', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg> },
      { title: 'Water Resources', description: 'Water treatment, distribution, and stormwater management for communities.', href: '/services/water-resources', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg> },
      { title: 'Surveying', description: 'Professional land surveying for public land management and infrastructure.', href: '/services/surveying', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg> },
    ],
    relatedProjects: [
      { title: 'Interstate 74 Highway Expansion', description: '12 miles improving safety for 50,000+ daily commuters.', href: '/projects/interstate-74-expansion', image: '/images/highway-road.jpg', category: 'Transportation', location: 'Illinois' },
      { title: 'Riverside Water Treatment Facility', description: 'Serving 200,000 residents with clean, safe drinking water.', href: '/projects/riverside-water-facility', image: '/images/water-facility.jpg', category: 'Water Resources', location: 'Iowa' },
    ],
  },
  'private-sector': {
    title: 'Private Sector',
    audience: 'Developers & Businesses',
    headline: 'Faster Path from Concept to Completion',
    description: 'Private developers and businesses need efficiency, predictability, and responsive partners. HR Green delivers civil engineering and surveying services designed to keep your project on schedule and within budget—without the friction that slows public sector projects.',
    heroImage: '/images/land-development.jpg',
    whyChooseTitle: 'Why Private Developers Choose HR Green',
    valueProps: [
      { title: 'Speed', description: 'We understand time is money. Our streamlined processes deliver results faster without sacrificing quality.' },
      { title: 'Predictability', description: 'Clear timelines, accurate budgets, and proactive communication eliminate surprises.' },
      { title: 'Flexibility', description: 'We adapt to your process, whether you need a full-service partner or task-specific support.' },
      { title: 'Cost Awareness', description: 'Constructibility reviews and value engineering help optimize your investment.' },
    ],
    services: [
      { title: 'Land Development', description: 'Comprehensive site development from concept through construction.', href: '/services/land-development', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
      { title: 'Civil Engineering', description: 'Site civil engineering for commercial and industrial projects.', href: '/services/civil-engineering', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
      { title: 'Surveying', description: 'Boundary and topographic surveys for private development.', href: '/services/surveying', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg> },
    ],
    relatedProjects: [
      { title: 'Greenfield Commerce Park', description: '500-acre mixed-use development with full infrastructure.', href: '/projects/greenfield-commerce-park', image: '/images/land-development.jpg', category: 'Land Development', location: 'Minnesota' },
      { title: 'Summit Peak Residential', description: 'Master-planned residential community with comprehensive services.', href: '/projects/summit-peak-residential', image: '/images/residential-building.jpg', category: 'Land Development', location: 'Colorado' },
    ],
  },
  'utilities': {
    title: 'Utilities',
    audience: 'Water & Energy Providers',
    headline: 'Infrastructure That Keeps Communities Running',
    description: 'Utility providers face growing demands—aging infrastructure, stricter regulations, and higher customer expectations. HR Green has the expertise to help utilities modernize, expand, and maintain critical systems that communities depend on every day.',
    heroImage: '/images/infrastructure-utility.jpg',
    whyChooseTitle: 'Why Utility Providers Choose HR Green',
    valueProps: [
      { title: 'Reliability', description: 'We understand that downtime isn\'t an option. Our solutions prioritize system reliability and resilience.' },
      { title: 'Compliance', description: 'Expertise in EPA, state, and local regulations keeps your projects compliant and on schedule.' },
      { title: 'Lifecycle Thinking', description: 'We design for maintainability, considering long-term operational costs from day one.' },
      { title: 'Emergency Response', description: 'When urgent needs arise, our teams respond quickly with experienced personnel.' },
    ],
    services: [
      { title: 'Water Resources', description: 'Water treatment, distribution, and wastewater systems engineering.', href: '/services/water-resources', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg> },
      { title: 'Civil Engineering', description: 'Utility infrastructure design and engineering support.', href: '/services/civil-engineering', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
      { title: 'Surveying', description: 'Utility corridor and easement surveying.', href: '/services/surveying', icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg> },
    ],
    relatedProjects: [
      { title: 'Riverside Water Treatment Facility', description: '200,000 residents served with clean, safe drinking water.', href: '/projects/riverside-water-facility', image: '/images/water-facility.jpg', category: 'Water Resources', location: 'Iowa' },
      { title: 'Regional Wastewater Upgrade', description: 'Major expansion meeting growing regional demands.', href: '/projects/regional-wastewater-upgrade', image: '/images/water-facility.jpg', category: 'Water Resources', location: 'Nebraska' },
    ],
  },
}

export async function generateMetadata({ params }: MarketPageProps): Promise<Metadata> {
  const market = markets[params.slug]
  if (!market) {
    return { title: 'Market Not Found' }
  }
  return {
    title: market.title,
    description: market.description,
  }
}

export default function MarketPage({ params }: MarketPageProps) {
  const market = markets[params.slug]

  if (!market) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-neutral-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-neutral-50 to-primary-50" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(to right, #5d9741 1px, transparent 1px), linear-gradient(to bottom, #5d9741 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
        </div>

        <div className="relative z-10 w-full pt-24 lg:pt-28 pb-20 lg:pb-28">
          <Container>
            <div className="max-w-3xl">
              {/* Audience badge */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 border border-primary-200 mb-6">
                <span className="text-primary-600 text-sm font-sans font-medium">
                  {market.audience}
                </span>
              </div>

              <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-neutral-800 tracking-tight mb-6">
                {market.headline}
              </h1>

              <p className="text-neutral-600 text-lg lg:text-xl leading-relaxed mb-8">
                {market.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-sans font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-all w-fit"
                >
                  Start a Conversation
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-sans font-semibold rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-all w-fit"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 lg:py-32 bg-white border-y border-neutral-200">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-neutral-800 mb-4">
              {market.whyChooseTitle}
            </h2>
            <p className="text-neutral-600 text-body-lg">
              We understand the unique demands of {market.title.toLowerCase()} projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {market.valueProps.map((prop, index) => (
              <div key={index} className="p-6 rounded-xl bg-neutral-50 border border-neutral-200">
                <h3 className="font-serif text-lg font-semibold text-primary-500 mb-3">
                  {prop.title}
                </h3>
                <p className="text-neutral-600 text-sm font-sans leading-relaxed">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-neutral-800 mb-4">
              Services for {market.title}
            </h2>
            <p className="text-neutral-600 text-body-lg">
              Tailored solutions for {market.audience.toLowerCase()}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {market.services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </Container>
      </section>

      {/* Related Projects */}
      <section className="py-24 lg:py-32 bg-white border-y border-neutral-200">
        <Container>
          <ProjectCardGrid
            title="Related Projects"
            subtitle="See our work serving this market."
            viewAllHref="/projects"
            projects={market.relatedProjects}
          />
        </Container>
      </section>

      {/* CTA */}
      <CTABlock
        title={`Partner with HR Green for Your ${market.title} Project`}
        description="Connect with our team to discuss how we can support your infrastructure needs."
        primaryCta="Request a Proposal"
        variant="centered"
      />
    </>
  )
}
