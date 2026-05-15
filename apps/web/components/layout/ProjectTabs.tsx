'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const TABS = [
  { label: 'Issues', href: '/issues', count: 128 },
  { label: 'Plans', href: '/plans', count: 6 },
  { label: 'Patches', href: '/patches', count: 5 },
  { label: 'Verification', href: '/verification' },
  { label: 'AI Assistant', href: '/ai' },
]

export function ProjectTabs() {
  const pathname = usePathname()

  return (
    <div className="flex items-center border-b border-border-1 -mx-6 px-6 mb-6">
      {TABS.map((tab) => {
        const isActive = pathname === tab.href

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'flex items-center gap-1.5 h-9 px-3 text-[12px] relative',
              'transition-colors duration-150 ease-ui shrink-0',
              isActive
                ? 'text-fg-1 font-medium'
                : 'text-fg-3 hover:text-fg-2'
            )}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={cn(
                  'text-[10px] font-mono px-1 py-0.5 rounded-[3px] min-w-[18px] text-center',
                  isActive
                    ? 'bg-[var(--accent-ai-soft)] text-accent-ai'
                    : 'bg-bg-surface-3 text-fg-4'
                )}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <span
                className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-ai"
              />
            )}
          </Link>
        )
      })}
    </div>
  )
}
