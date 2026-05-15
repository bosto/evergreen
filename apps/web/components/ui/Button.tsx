'use client'

import { cn } from '@/lib/utils'
import { type LucideIcon } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  iconRight?: LucideIcon
  children?: React.ReactNode
}

const VARIANT_CLASSES = {
  primary:
    'bg-accent-ai text-bg-app hover:bg-accent-ai-hover active:bg-accent-ai-press border border-transparent font-medium',
  secondary:
    'bg-bg-surface-2 text-fg-1 border border-border-2 hover:bg-bg-surface-3 hover:border-border-3',
  ghost:
    'bg-transparent text-fg-2 border border-transparent hover:bg-bg-surface-2 hover:text-fg-1',
  danger:
    'bg-transparent text-[#FF4D6D] border border-[rgba(255,77,109,0.35)] hover:bg-[rgba(255,77,109,0.08)] hover:border-[rgba(255,77,109,0.5)]',
}

const SIZE_CLASSES = {
  sm: 'h-7 px-2.5 text-[11px] gap-1',
  md: 'h-8 px-3 text-[12px] gap-1.5',
  lg: 'h-9 px-4 text-[13px] gap-2',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  children,
  className,
  ...props
}: ButtonProps) {
  const iconSize = size === 'sm' ? 12 : size === 'lg' ? 15 : 13

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-btn',
        'transition-colors duration-150 ease-ui',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ai-ring)]',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {Icon && <Icon size={iconSize} />}
      {children}
      {IconRight && <IconRight size={iconSize} />}
    </button>
  )
}
