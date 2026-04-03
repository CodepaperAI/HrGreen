import type { Metadata } from 'next'
import Link from 'next/link'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Badge } from '@/components/ui'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about HR Green\'s history, leadership, and commitment to engineering excellence since 1913.',
}

const milestones = [
  { year: '1913', event: 'Founded in Moline, Illinois as a small surveying firm.' },
  { year: '1950s', event: 'Expanded into civil engineering, serving growing Midwest infrastructure needs.' },
  { year: '1980s', event: 'Established regional presence, growing our team and service offerings.' },
  { year: '2000s', event: 'Continued expansion with new office locations and service capabilities.' },
  { year: 'Today', event: 'Serving clients nationwide with a comprehensive range of civil engineering and surveying services.' },
]

const values = [
  {
    title: 'Technical Excellence',
    description: 'We hold ourselves to the highest standards of engineering precision, ensuring every detail meets professional benchmarks.',
  },
  {
    title: 'Client Success',
    description: 'Your project\'s success is our measure of success. We listen carefully, collaborate openly, and deliver on our commitments.',
  },
  {
    title: 'Community Impact',
    description: 'Every project we undertake shapes the communities where we live and work, creating lasting value for residents.',
  },
  {
    title: 'Continuous Improvement',
    description: 'We invest in technology, training, and process refinement to remain at the forefront of civil engineering innovation.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-neutral-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-neutral-50 to-white" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(to right, #5d9741 1px, transparent 1px), linear-gradient(to bottom, #5d9741 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
        </div>

        <div className="relative z-10 w-full pb-16 pt-32">
          <Container>
            <div className="max-w-3xl">
              <p className="text-primary-500 text-sm font-sans font-medium uppercase tracking-wider mb-4">
                About HR Green
              </p>
              <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-neutral-800 tracking-tight mb-6">
                Built on a Century of Excellence
              </h1>
              <p className="text-neutral-600 text-lg lg:text-xl leading-relaxed">
                Over a century of civil engineering and surveying expertise serving communities nationwide.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <TrustStrip />

      {/* Story */}
      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Heading as="h2" size="display-xl" className="mb-6 text-neutral-800">
                Our Story
              </Heading>
              <div className="space-y-6 text-neutral-600 text-body-lg leading-relaxed">
                <p>
                  Founded in 1913, HR Green has grown from a small surveying firm in Moline, Illinois, into one of the nation's leading civil engineering and surveying companies.
                </p>
                <p>
                  Our journey reflects a commitment to technical excellence, client service, and community impact that has defined every generation of our team.
                </p>
                <p>
                  Today, we continue to deliver infrastructure solutions that meet the evolving needs of communities, governments, and private developers nationwide—carrying forward the same dedication that guided our founders over a century ago.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-primary-200" />
              <div className="space-y-8 pl-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[2.6rem] w-4 h-4 rounded-full bg-primary-500 border-4 border-white" />
                    <div className="text-primary-500 font-serif text-xl font-bold mb-1">
                      {milestone.year}
                    </div>
                    <p className="text-neutral-600 font-sans">
                      {milestone.event}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-neutral-50 border-y border-neutral-200">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Heading as="h2" size="display-3xl" className="mb-6 text-neutral-800">
              Our Values
            </Heading>
            <p className="text-neutral-600 text-body-lg">
              These principles guide every engagement—with clients, colleagues, and the communities we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="p-8 rounded-xl bg-white border border-neutral-200 shadow-soft">
                <h3 className="font-serif text-xl font-semibold text-neutral-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-neutral-600 text-sm font-sans leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Heading as="h2" size="display-3xl" className="mb-6 text-neutral-800">
              Leadership
            </Heading>
            <p className="text-neutral-600 text-body-lg">
              Our leadership team brings decades of industry experience to guide HR Green's continued growth while preserving the client-focused culture that has defined us since 1913.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant hover:shadow-luxury hover:-translate-y-1 transition-all duration-500 text-center group">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-50 to-primary-100 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-neutral-800 mb-1">
                Executive Leadership
              </h3>
              <p className="text-neutral-500 text-sm">
                Strategic direction and operational excellence
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant hover:shadow-luxury hover:-translate-y-1 transition-all duration-500 text-center group">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-50 to-primary-100 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-neutral-800 mb-1">
                Technical Directors
              </h3>
              <p className="text-neutral-500 text-sm">
                Engineering expertise and quality assurance
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant hover:shadow-luxury hover:-translate-y-1 transition-all duration-500 text-center group">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-50 to-primary-100 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-neutral-800 mb-1">
                Regional Managers
              </h3>
              <p className="text-neutral-500 text-sm">
                Local presence with national resources
              </p>
            </div>
          </div>

          <p className="text-center text-neutral-500 text-sm font-sans mt-8 max-w-xl mx-auto">
            Connect with our leadership team to discuss partnership opportunities or learn more about our approach to infrastructure engineering.
          </p>
        </Container>
      </section>

      <CTABlock
        title="Partner With Us"
        description="Ready to work with a team that brings over a century of expertise to your project?"
        primaryCta="Start a Conversation"
        secondaryCta="View Projects"
      />
    </>
  )
}
