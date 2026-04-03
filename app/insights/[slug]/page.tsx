import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Hero } from '@/components/sections/Hero'
import { CTABlock } from '@/components/sections/CTABlock'
import { Container, Heading, Subheading, Badge } from '@/components/ui'

interface InsightPageProps {
  params: { slug: string }
}

const insights: Record<string, {
  title: string
  description: string
  category: string
  author: string
  publishedAt: string
  readTime: string
  heroImage: string
  content: string
}> = {
  'future-sustainable-infrastructure': {
    title: 'The Future of Sustainable Infrastructure Design',
    description: 'Exploring how modern civil engineering is incorporating sustainability principles into infrastructure projects for long-term environmental and community benefit.',
    category: 'Industry Insights',
    author: 'HR Green Team',
    publishedAt: 'March 15, 2026',
    readTime: '8 min read',
    heroImage: '/images/hero-infrastructure.jpg',
    content: `Infrastructure development stands at a crossroads. As communities grapple with aging systems, climate change, and growing demands, the civil engineering profession is evolving to meet these challenges with sustainable solutions that serve both present and future generations.

## The Shift Toward Resilience

Traditional infrastructure design focused primarily on capacity and cost. Today's approach must also account for resilience—the ability to withstand and recover from extreme events and changing conditions. This means designing for climate uncertainty, not just historical averages.

## Key Principles of Sustainable Design

**Lifecycle Thinking**: Sustainable infrastructure considers the full lifecycle costs—from initial construction through decades of operation and eventual decommissioning. Designs that minimize maintenance, extend useful life, and facilitate eventual renewal represent the future of responsible engineering.

**Material Innovation**: New materials offer improved durability, reduced environmental impact, and enhanced performance. High-performance concrete, recycled materials, and innovative composites are changing what's possible in infrastructure construction.

**Water Management**: With increasing frequency of both droughts and floods, sustainable water infrastructure must be adaptive. Green stormwater infrastructure, water reuse systems, and resilient distribution networks are becoming standard practice.

## The Path Forward

As civil engineers, we have both the opportunity and responsibility to shape infrastructure that serves communities for generations. By integrating sustainability principles into every project, we build not just for today, but for tomorrow's challenges.`,
  },
  'streamlining-land-development': {
    title: 'Streamlining Land Development Approvals',
    description: 'Best practices for navigating the complex regulatory landscape of land development projects.',
    category: 'Best Practices',
    author: 'HR Green Team',
    publishedAt: 'March 8, 2026',
    readTime: '6 min read',
    heroImage: '/images/land-development.jpg',
    content: `Land development projects face increasing regulatory complexity. From zoning requirements to environmental permits, navigating the approval process can feel overwhelming. Yet with proper planning and expertise, projects can move efficiently through entitlements.

## Understanding the Approval Landscape

Successful land development requires understanding the interconnections between zoning, engineering, environmental, and construction requirements. Projects that fail to account for these relationships often face costly delays and redesigns.

## Strategies for Efficient Approvals

**Early Engagement**: Building relationships with planning staff and understanding community priorities before submitting applications can prevent misunderstandings later. Pre-application meetings, while optional, often identify potential issues before they become costly problems.

**Comprehensive Submittals**: Incomplete applications guarantee delays. Taking the time to prepare thorough, well-organized submittals that address all reviewer concerns upfront accelerates the approval process.

**Phased Approaches**: For larger developments, phased entitlements can allow projects to begin while the full approval process continues. This approach manages risk while maintaining project momentum.

## The Value of Experience

Regulatory landscapes vary significantly by jurisdiction. Working with engineers who understand local requirements, have established relationships with review agencies, and know how to navigate the approval process efficiently saves time and money.`,
  },
  'modernizing-public-water-systems': {
    title: 'Modernizing Public Water Systems',
    description: 'Strategies for upgrading aging water infrastructure while maintaining service continuity and meeting increasingly stringent regulatory requirements.',
    category: 'Technical',
    author: 'HR Green Team',
    publishedAt: 'February 28, 2026',
    readTime: '10 min read',
    heroImage: '/images/water-facility.jpg',
    content: `America's water infrastructure faces an unprecedented challenge. Many systems built decades ago are reaching the end of their useful life, while regulatory requirements continue to tighten. Meeting these challenges requires careful planning, significant investment, and creative solutions.

## The Challenge of Aging Infrastructure

Water main breaks, service disruptions, and water quality concerns are increasingly common as pipes installed during the post-war building boom reach 50-80 years of age. The American Society of Civil Engineers estimates that nearly six billion dollars in water infrastructure improvements are needed annually.

## Modernization Strategies

**Condition Assessment**: Before designing upgrades, understanding the current condition of infrastructure is essential. Technologies like acoustic leak detection, pipe inspection cameras, and pressure testing help prioritize investments.

**Rehabilitation vs. Replacement**: Not all aging infrastructure requires complete replacement. trenchless rehabilitation methods like cured-in-place pipe lining can extend pipe life at a fraction of replacement costs.

**Treatment Advances**: Modern water treatment technologies offer improved pathogen removal, disinfection byproducts control, and energy efficiency. Upgrading treatment processes can help systems meet new regulations while reducing operating costs.

## Planning for the Future

Effective water system modernization requires long-term planning. Asset management programs that track infrastructure condition, prioritize investments, and plan for eventual replacement ensure that systems remain reliable for generations to come.`,
  },
  'transportation-trends': {
    title: 'Transportation Trends Shaping Communities',
    description: 'How emerging mobility patterns and multimodal transportation planning are reshaping infrastructure design and community development.',
    category: 'Industry Insights',
    author: 'HR Green Team',
    publishedAt: 'February 20, 2026',
    readTime: '7 min read',
    heroImage: '/images/transportation-highway.jpg',
    content: `Transportation is changing. The shift from single-occupancy vehicles to multimodal options—buses, trains, bicycles, ride-sharing, and eventually autonomous vehicles—is reshaping how communities plan and build infrastructure. Understanding these trends is essential for engineers designing tomorrow's transportation systems.

## The Multimodal Revolution

Traditional roadway design focused primarily on moving cars efficiently. Today's approach must accommodate pedestrians, cyclists, transit vehicles, and emerging mobility options. This shift reflects both environmental concerns and changing demographic preferences.

## Technology Driving Change

**Intelligent Transportation Systems**: Real-time traffic management, adaptive signal control, and connected vehicle technology are making our existing infrastructure more efficient without costly expansion.

**Electric Vehicles**: The transition to electric vehicles affects everything from parking requirements to fuel taxes that fund road maintenance. Infrastructure planning must account for changing energy patterns.

**Autonomous Vehicles**: While fully autonomous vehicles remain years away, driver assistance systems are already changing how we think about highway design and safety features.

## Designing for People

The most successful transportation projects start with people, not vehicles. Understanding how communities move—through walking, transit, cycling, or driving—allows engineers to design infrastructure that serves actual needs rather than theoretical models.`,
  },
  'role-of-surveying': {
    title: 'The Role of Surveying in Modern Development',
    description: 'How advanced surveying technology and methodologies are improving accuracy and efficiency in land development projects.',
    category: 'Technology',
    author: 'HR Green Team',
    publishedAt: 'February 12, 2026',
    readTime: '5 min read',
    heroImage: '/images/surveying-engineering.jpg',
    content: `Land surveying forms the foundation of every development project. Accurate boundary determination, topographic data, and construction staking all depend on precise surveying. Modern technology is transforming how surveyors work, delivering better results faster than ever before.

## From Theodolites to Drones

The tools of surveying have evolved dramatically. Where surveyors once relied primarily on optical instruments, today's crews use GPS/GNSS satellite positioning, 3D laser scanning, and drone-mounted cameras to capture data with unprecedented accuracy and efficiency.

## GPS/GNSS Revolution

Global navigation satellite systems provide centimeter-level positioning in real-time. This technology has transformed surveying productivity, allowing single operators to accomplish work that previously required multiple crew members.

## 3D Laser Scanning

For complex sites, terrestrial laser scanning captures millions of data points in minutes. This technology is invaluable for topographic surveys, construction monitoring, and as-built documentation.

## Drone Mapping

Unmanned aerial vehicles equipped with high-resolution cameras capture detailed imagery over large areas. When combined with ground control points, drone surveys can produce accurate topographic data and aerial mapping at a fraction of traditional costs.

## The Human Element

Despite technological advances, surveying still requires professional judgment. Boundary determinations involve interpreting historical records, legal descriptions, and physical evidence. Experienced surveyors navigate these complexities to deliver reliable results.`,
  },
  'stormwater-management': {
    title: 'Stormwater Management Best Practices',
    description: 'Comprehensive guide to designing effective stormwater management systems that meet regulatory requirements and protect communities.',
    category: 'Technical',
    author: 'HR Green Team',
    publishedAt: 'February 5, 2026',
    readTime: '9 min read',
    heroImage: '/images/water-infrastructure2.jpg',
    content: `Stormwater management has evolved from simply draining water away to sophisticated systems that protect water quality, reduce flooding, and enhance community spaces. Understanding current best practices is essential for engineers designing modern stormwater infrastructure.

## Regulatory Framework

Stormwater regulations continue to tighten under the Clean Water Act and state-level programs. Municipal separate storm sewer system (MS4) permits require communities to implement comprehensive stormwater management programs addressing both water quality and quantity.

## Best Management Practices

**Detention and Retention**: Traditional detention ponds remain effective tools for managing runoff volumes and reducing downstream flooding. Modern designs often incorporate multiple stages, aquatic vegetation, and access for maintenance.

**Infiltration Practices**: Where soils permit, infiltration practices like bioretention cells and permeable surfaces allow stormwater to soak into the ground, reducing runoff volumes and improving water quality through natural filtration.

**Linear Practices**: For constrained urban environments, linear practices like grassed swales, permeable pavements, and vegetated filter strips provide stormwater management without requiring large land areas.

## Climate Considerations

Design standards based on historical rainfall data may not adequately address changing climate conditions. Progressive stormwater design incorporates larger storms, more frequent intense events, and the potential for extended droughts between wet periods.

## Maintenance Planning

Even the best-designed stormwater systems require ongoing maintenance. Planning for access, establishing maintenance responsibilities, and budgeting for long-term upkeep ensures that systems continue functioning as intended.`,
  },
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const insight = insights[params.slug]
  if (!insight) {
    return { title: 'Insight Not Found' }
  }
  return {
    title: insight.title,
    description: insight.description,
  }
}

export default function InsightPage({ params }: InsightPageProps) {
  const insight = insights[params.slug]

  if (!insight) {
    notFound()
  }

  return (
    <>
      <Hero
        badge={insight.category}
        title={insight.title}
        primaryCta={{ text: 'Start a Conversation', href: '/contact' }}
        secondaryCta={{ text: 'More Insights', href: '/insights' }}
        image={insight.heroImage}
      />

      {/* Article Content */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <div className="flex items-center gap-4 mb-8">
              <Badge variant="primary" size="sm">
                {insight.category}
              </Badge>
              <span className="text-neutral-600 text-sm font-sans">
                {insight.publishedAt}
              </span>
              <span className="text-neutral-600 text-sm font-sans">
                {insight.readTime}
              </span>
            </div>

            {/* Excerpt */}
            <p className="text-neutral-600 text-body-lg leading-relaxed mb-12 pb-12 border-b border-neutral-200">
              {insight.description}
            </p>

            {/* Content Placeholder */}
            <div className="prose prose-lg max-w-none">
              <p className="text-neutral-600 leading-relaxed">
                {insight.content}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-neutral-50 border-y border-neutral-200">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/insights"
              className="flex items-center text-neutral-600 hover:text-neutral-600 transition-colors font-sans"
            >
              <svg className="mr-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to All Insights
            </Link>
          </div>
        </Container>
      </section>

      <CTABlock
        title="Have Questions About This Topic?"
        description="Our team can provide expert guidance for your infrastructure needs."
        primaryCta="Start a Conversation"
        variant="centered"
      />
    </>
  )
}
