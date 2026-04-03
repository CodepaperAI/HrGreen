import { cn } from '@/lib/utils'

interface TextProps {
  children: React.ReactNode
  as?: 'p' | 'span' | 'li' | 'dd' | 'dt'
  size?: 'body-lg' | 'body-base' | 'body-sm'
  variant?: 'default' | 'muted' | 'light'
  className?: string
}

export function Text({
  children,
  as: Component = 'p',
  size = 'body-base',
  variant = 'default',
  className,
}: TextProps) {
  const variants = {
    default: 'text-neutral-800',
    muted: 'text-neutral-600',
    light: 'text-neutral-500',
  }

  return (
    <Component
      className={cn(variants[variant], size, 'leading-relaxed', className)}
    >
      {children}
    </Component>
  )
}
