import { cn } from '@/lib/utils'
import { HTMLAttributes, forwardRef } from 'react'

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'display-5xl' | 'display-4xl' | 'display-3xl' | 'display-2xl' | 'display-xl' | 'display-lg'
  serif?: boolean
  gradient?: boolean
  fade?: boolean
}

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      className,
      as: Component = 'h2',
      size = 'display-3xl',
      serif = true,
      gradient = false,
      fade = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          serif && 'font-serif',
          gradient && 'bg-gradient-to-r from-primary-400 to-primary-500 bg-clip-text text-transparent',
          fade && 'animate-fade-in-up',
          'text-neutral-800 tracking-tight',
          size,
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Heading.displayName = 'Heading'

interface SubheadingProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: 'body-lg' | 'body-base' | 'body-sm'
}

export function Subheading({
  className,
  size = 'body-lg',
  children,
  ...props
}: SubheadingProps) {
  return (
    <p
      className={cn('text-neutral-600 font-sans', size, className)}
      {...props}
    >
      {children}
    </p>
  )
}

export { Heading }
