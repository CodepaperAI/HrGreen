import { Container } from '@/components/ui/Container'
import { Heading } from '@/components/ui/Heading'

interface TrustStat {
  value: string
  label: string
}

interface TrustStripProps {
  stats?: TrustStat[]
  variant?: 'default' | 'compact'
}

const defaultStats: TrustStat[] = [
  { value: '1913', label: 'Founded' },
  { value: '100+', label: 'Years' },
  { value: 'Trusted', label: 'Partner' },
  { value: 'Local', label: 'National Reach' },
]

export function TrustStrip({ stats = defaultStats, variant = 'default' }: TrustStripProps) {
  return (
    <section className="relative py-20 lg:py-24 bg-neutral-800 overflow-hidden">
      {/* Premium gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-600/50 to-transparent" />

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-primary-500/5 rounded-full blur-3xl" />

      <Container>
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Heading */}
          <div className="max-w-sm text-center lg:text-left">
            <Heading as="h2" size="display-xl" className="mb-2 text-white tracking-tight">
              Built on Trust
            </Heading>
            <p className="text-neutral-400 text-[14px] font-sans">
              A legacy of engineering excellence since 1913.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-14">
            {stats.map((stat, index) => (
              <div key={stat.label} className="relative text-center group">
                <div className="text-primary-400 font-serif text-4xl lg:text-5xl font-bold tracking-tight mb-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                  {stat.value}
                </div>
                <div className="text-neutral-400 text-[11px] font-sans uppercase tracking-[0.2em]">
                  {stat.label}
                </div>
                {index < stats.length - 1 && (
                  <div className="hidden lg:block absolute -right-7 top-1/2 -translate-y-1/2 w-px h-12 bg-gradient-to-b from-transparent via-neutral-600 to-transparent" />
                )}
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  )
}
