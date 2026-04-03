import { Container } from '@/components/ui/Container'
import { Heading, Subheading } from '@/components/ui/Heading'

interface Differentiator {
  title: string
  description: string
  icon: React.ReactNode
}

interface WhyChooseUsProps {
  title?: string
  subtitle?: string
  differentiators?: Differentiator[]
}

const defaultDifferentiators: Differentiator[] = [
  {
    title: 'A Century of Expertise',
    description:
      'Since 1913, we have built an unmatched depth of knowledge across diverse infrastructure projects, from rural roads to urban water systems.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Industry Recognition',
    description:
      'Our national ranking reflects our scale, technical expertise, and ability to deliver complex projects on time and within budget.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Multidisciplinary Teams',
    description:
      'Our team includes licensed engineers, surveyors, and technical specialists working collaboratively on every project.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Local Presence',
    description:
      'Multiple office locations provide on-the-ground expertise and responsive service while maintaining consistent quality standards.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Integrated Services',
    description:
      'From initial survey to construction administration, we offer comprehensive civil engineering services under one roof.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    title: 'Proven Track Record',
    description:
      'Successful projects across transportation, water resources, land development, and public infrastructure.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export function WhyChooseUs({
  title = 'Why Choose HR Green',
  subtitle = 'We bring deep expertise and an unwavering commitment to client success, delivering infrastructure solutions that stand the test of time.',
  differentiators = defaultDifferentiators,
}: WhyChooseUsProps) {
  return (
    <section className="py-28 lg:py-36 bg-neutral-50 relative overflow-hidden">
      {/* Premium background texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #5d9741 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <Container>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Heading as="h2" size="display-4xl" className="mb-6 text-neutral-800 tracking-tight">
            {title}
          </Heading>
          <Subheading size="body-lg" className="text-neutral-600">{subtitle}</Subheading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, index) => (
            <div
              key={item.title}
              className="group relative p-8 lg:p-9 rounded-2xl bg-white border border-neutral-200/80 shadow-elegant hover:shadow-luxury hover:border-primary-200/50 hover:-translate-y-1 transition-all duration-500"
            >
              {/* Subtle gradient on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 via-primary-500/5 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="relative mb-6 w-14 h-14 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100/50 border border-primary-200/50 flex items-center justify-center text-primary-500 shadow-sm group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white group-hover:border-primary-500 transition-all duration-300">
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="relative font-serif text-xl font-semibold text-neutral-800 mb-3 group-hover:text-neutral-900 transition-colors">
                {item.title}
              </h3>
              <p className="relative text-neutral-600 text-[15px] font-sans leading-relaxed">
                {item.description}
              </p>

              {/* Decorative corner accent */}
              <div className="absolute top-4 right-4 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-full h-full text-primary-500/20" viewBox="0 0 32 32" fill="none">
                  <path d="M0 0h8v8H8v16h16v-8h8v16H0V0z" fill="currentColor" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
