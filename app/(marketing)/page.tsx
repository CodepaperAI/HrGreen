import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { TrustStrip, ServiceCardGrid, ProjectCardGrid, WhoWeHelp, WhyChooseUs, InsightsPreview, CTABlock } from '@/components/sections'
import { Container, Heading, Subheading } from '@/components/ui'

export const metadata: Metadata = {
  title: 'HR Green | Engineering a Better Tomorrow',
  description:
    'HR Green is a leading civil engineering and surveying firm delivering infrastructure solutions since 1913. From land survey to construction administration, we serve communities nationwide.',
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section - Split Layout with Prominent Image */}
      <section className="relative min-h-[80vh] lg:min-h-[85vh] overflow-hidden">
        {/* Background Image - Full Width */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-aerial.jpg"
            alt="Aerial view of city infrastructure and community"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Overlay for text readability - subtle dark at bottom, lighter at top */}
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/70 via-neutral-900/50 to-neutral-900/80" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 min-h-[80vh] lg:min-h-[85vh] flex items-center">
          <Container>
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center px-5 py-2 rounded-full bg-primary-500/20 backdrop-blur-sm border border-primary-400/40 mb-8 animate-fade-in-up">
                <span className="w-2 h-2 rounded-full bg-primary-400 mr-3 animate-pulse" />
                <span className="text-primary-100 text-[12px] font-sans font-semibold tracking-wider uppercase">
                  Civil Engineering & Land Surveying
                </span>
              </div>

              {/* Heading */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.05] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Engineering Infrastructure That Shapes{' '}
                <span className="text-primary-400">Communities</span>
              </h1>

              {/* Subtitle */}
              <p className="text-neutral-200 text-lg lg:text-xl mb-10 leading-relaxed font-light max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Since 1913, HR Green has delivered civil engineering and surveying solutions that enable communities to grow, thrive, and serve their residents.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center px-10 py-4 text-[15px] font-semibold rounded-xl bg-primary-500 text-white hover:bg-primary-400 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  Start a Conversation
                  <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/projects"
                  className="group inline-flex items-center justify-center px-10 py-4 text-[15px] font-semibold rounded-xl bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white hover:text-neutral-800 transition-all duration-300"
                >
                  Explore Our Work
                  <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </Container>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
          <div className="flex flex-col items-center gap-2">
            <span className="text-neutral-300 text-[10px] font-sans uppercase tracking-[0.2em]">Scroll</span>
            <div className="w-6 h-10 rounded-full border border-white/30 flex justify-center pt-1.5 hover:border-white/50 transition-colors">
              <div className="w-1.5 h-2.5 rounded-full bg-primary-400" />
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
      </section>

      {/* Trust Strip */}
      <TrustStrip />

      {/* Services - Premium Section */}
      <section className="py-28 lg:py-36 bg-neutral-50 relative overflow-hidden">
        {/* Premium texture */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #5d9741 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />

        <Container>
          <div className="max-w-3xl mb-16">
            <Heading as="h2" size="display-4xl" className="mb-6 text-neutral-800 tracking-tight">
              Comprehensive Engineering Services
            </Heading>
            <p className="text-neutral-600 text-body-lg leading-relaxed">
              From initial land survey to final construction administration, HR Green provides end-to-end civil engineering and surveying services. Our multidisciplinary teams work as one unified organization—sharing expertise, resources, and institutional knowledge across every project.
            </p>
          </div>

          <ServiceCardGrid
            services={[
              {
                title: 'Civil Engineering',
                description: 'Multidisciplinary engineering for transportation, water resources, and site development—from concept through construction.',
                href: '/services/civil-engineering',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
              },
              {
                title: 'Surveying',
                description: 'Boundary, topographic, construction staking, and ALTA/NSPS land surveys for all project types.',
                href: '/services/surveying',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                ),
              },
              {
                title: 'Land Development',
                description: 'Site development from entitlement through construction for commercial, residential, and industrial projects.',
                href: '/services/land-development',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
              },
              {
                title: 'Transportation',
                description: 'Roadway, highway, bridge, and multimodal transportation design for federal, state, and local agencies.',
                href: '/services/transportation',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                ),
              },
              {
                title: 'Water Resources',
                description: 'Water treatment, water distribution, wastewater, and stormwater engineering for municipalities and utilities.',
                href: '/services/water-resources',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
              },
              {
                title: 'Construction Services',
                description: 'Construction administration, observation, and inspection ensuring quality from groundbreaking to ribbon-cutting.',
                href: '/services/construction',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                  </svg>
                ),
              },
            ]}
          />

          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center text-primary-500 font-sans font-semibold hover:text-primary-600 transition-colors"
            >
              Explore All Services
              <svg className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </Container>
      </section>

      {/* Who We Help */}
      <WhoWeHelp />

      {/* Featured Projects - Premium */}
      <section className="py-28 lg:py-36 bg-white border-y border-neutral-200/80">
        <Container>
          <ProjectCardGrid
            title="Proven Results"
            subtitle="Representative infrastructure projects demonstrating our capabilities across transportation, water resources, and land development."
            viewAllHref="/projects"
            projects={[
              {
                title: 'Interstate 74 Highway Expansion',
                description: 'Major highway expansion improving safety and connectivity for commuters across multiple counties.',
                href: '/projects/interstate-74-expansion',
                image: '/images/highway-road.jpg',
                category: 'Transportation',
                location: 'Illinois',
              },
              {
                title: 'Riverside Water Treatment Facility',
                description: 'Modern water treatment facility providing clean, safe drinking water for the regional community.',
                href: '/projects/riverside-water-facility',
                image: '/images/water-facility.jpg',
                category: 'Water Resources',
                location: 'Iowa',
              },
              {
                title: 'Greenfield Commerce Park',
                description: 'Mixed-use development with comprehensive infrastructure design for roads, utilities, and drainage.',
                href: '/projects/greenfield-commerce-park',
                image: '/images/land-development.jpg',
                category: 'Land Development',
                location: 'Minnesota',
              },
            ]}
          />
        </Container>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Insights Preview */}
      <InsightsPreview />

      {/* Final CTA */}
      <CTABlock
        title="Ready to Discuss Your Project?"
        description="Our engineers bring decades of experience to every engagement. Let's discuss how HR Green can support your infrastructure goals."
        primaryCta="Speak with an Engineer"
        secondaryCta="View Project Portfolio"
        variant="centered"
      />
    </>
  )
}
