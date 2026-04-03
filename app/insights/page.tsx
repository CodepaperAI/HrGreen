import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Hero } from '@/components/sections/Hero'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Badge } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Stay informed with expert perspectives on civil engineering, infrastructure, and land development from HR Green.',
}

const insights = [
  {
    title: 'The Future of Sustainable Infrastructure Design',
    description: 'Exploring how modern civil engineering is incorporating sustainability principles into infrastructure projects for long-term environmental and community benefit.',
    category: 'Industry Insights',
    href: '/insights/future-sustainable-infrastructure',
    image: '/images/hero-infrastructure.jpg',
    date: 'March 15, 2026',
    readTime: '8 min read',
    author: 'HR Green Team',
  },
  {
    title: 'Streamlining Land Development Approvals',
    description: 'Best practices for navigating the complex regulatory landscape of land development projects and strategies for efficient permit acquisition.',
    category: 'Best Practices',
    href: '/insights/streamlining-land-development',
    image: '/images/land-development.jpg',
    date: 'March 8, 2026',
    readTime: '6 min read',
    author: 'HR Green Team',
  },
  {
    title: 'Modernizing Public Water Systems',
    description: 'Strategies for upgrading aging water infrastructure while maintaining service continuity and meeting increasingly stringent regulatory requirements.',
    category: 'Technical',
    href: '/insights/modernizing-public-water-systems',
    image: '/images/water-facility.jpg',
    date: 'February 28, 2026',
    readTime: '10 min read',
    author: 'HR Green Team',
  },
  {
    title: 'Transportation Trends Shaping Communities',
    description: 'How emerging mobility patterns and multimodal transportation planning are reshaping infrastructure design and community development.',
    category: 'Industry Insights',
    href: '/insights/transportation-trends',
    image: '/images/transportation-highway.jpg',
    date: 'February 20, 2026',
    readTime: '7 min read',
    author: 'HR Green Team',
  },
  {
    title: 'The Role of Surveying in Modern Development',
    description: 'How advanced surveying technology and methodologies are improving accuracy and efficiency in land development projects.',
    category: 'Technology',
    href: '/insights/role-of-surveying',
    image: '/images/surveying-engineering.jpg',
    date: 'February 12, 2026',
    readTime: '5 min read',
    author: 'HR Green Team',
  },
  {
    title: 'Stormwater Management Best Practices',
    description: 'Comprehensive guide to designing effective stormwater management systems that meet regulatory requirements and protect communities.',
    category: 'Technical',
    href: '/insights/stormwater-management',
    image: '/images/water-infrastructure2.jpg',
    date: 'February 5, 2026',
    readTime: '9 min read',
    author: 'HR Green Team',
  },
]

export default function InsightsPage() {
  return (
    <>
      <Hero
        title="Insights"
        subtitle="Expert Perspectives on Infrastructure"
        description="Stay informed with insights from HR Green's experienced team on civil engineering, land development, and infrastructure trends."
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'View Projects', href: '/projects' }}
        image="/images/hero-infrastructure.jpg"
      />

      <section className="py-24 lg:py-32 bg-neutral-50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <Link
                key={index}
                href={insight.href}
                className="group block rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-elegant hover:shadow-luxury hover:-translate-y-1 hover:border-primary-200/50 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={insight.image}
                    alt={insight.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="primary" size="sm">
                      {insight.category}
                    </Badge>
                    <span className="text-neutral-500 text-xs font-sans">
                      {insight.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-neutral-800 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {insight.title}
                  </h3>
                  <p className="text-neutral-600 text-sm font-sans leading-relaxed line-clamp-2">
                    {insight.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-neutral-500 font-sans">
                    <span>{insight.author}</span>
                    <span>{insight.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABlock
        title="Want Expert Guidance for Your Project?"
        description="Our team is ready to discuss your infrastructure needs."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
