import React from 'react'

type BadgeVariant = 'emerald' | 'cyan' | 'amber' | 'blue' | 'purple' | 'neutral' | 'red'
type BadgeSize = 'sm' | 'md'

interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  emerald: 'bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-muted)]',
  cyan:    'bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-muted)]',
  amber:   'bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-muted)]',
  blue:    'bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-muted)]',
  purple:  'bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-muted)]',
  neutral: 'bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-muted)]',
  red:     'bg-[var(--bg-surface)] text-[#B91C1C] border border-[var(--border-muted)]',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px] rounded-md',
  md: 'px-2.5 py-1 text-xs rounded-lg',
}

const dotColorClasses: Record<BadgeVariant, string> = {
  emerald: 'bg-[var(--accent-primary)]',
  cyan:    'bg-[var(--accent-primary)]',
  amber:   'bg-[var(--accent-primary)]',
  blue:    'bg-[var(--accent-primary)]',
  purple:  'bg-[var(--accent-primary)]',
  neutral: 'bg-[var(--accent-primary)]',
  red:     'bg-[#DC2626]',
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  className = '',
}) => {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 font-medium font-mono tracking-wide whitespace-nowrap',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColorClasses[variant]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
