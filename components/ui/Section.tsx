import { cn } from '@/lib/utils'
import { SectionProps } from '@/types'

export function Section({
  id,
  className,
  children,
  variant = 'default',
}: SectionProps) {
  const variants = {
    default: 'bg-primary-950',
    dark: 'bg-primary-900',
    accent: 'bg-primary-900',
    muted: 'bg-primary-950',
  }

  return (
    <section
      id={id}
      className={cn('relative py-24 lg:py-32', variants[variant], className)}
    >
      {children}
    </section>
  )
}
