import { cn } from '@/lib/utils'

interface MetaPillProps {
  children: React.ReactNode
  className?: string
}

export function MetaPill({ children, className }: MetaPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] border border-border-2',
        'text-fg-3 text-[11px] font-mono bg-bg-surface-4',
        className
      )}
    >
      {children}
    </span>
  )
}
