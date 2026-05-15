'use client'

import { ChevronDown, Search, Bell, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TopBar() {
  return (
    <header className="h-12 bg-bg-surface-1 border-b border-border-1 flex items-center px-4 gap-3 shrink-0 sticky top-0 z-10">
      {/* Project selector */}
      <button
        className={cn(
          'flex items-center gap-1.5 h-7 px-2.5 rounded-btn border border-border-2',
          'bg-bg-surface-2 text-fg-1 text-[12px] font-medium',
          'hover:bg-bg-surface-3 hover:border-border-3 transition-colors duration-150 ease-ui',
          'shrink-0'
        )}
      >
        <span className="w-2 h-2 rounded-full bg-accent-ai" />
        <span>payments-platform</span>
        <ChevronDown size={12} className="text-fg-3" />
      </button>

      {/* Search */}
      <div className="flex-1 relative max-w-[480px]">
        <Search
          size={13}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-4 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search dependencies, CVEs, modules..."
          className={cn(
            'w-full h-7 pl-8 pr-12 rounded-btn border border-border-1 bg-bg-app',
            'text-[12px] text-fg-1 placeholder:text-fg-4',
            'focus:outline-none focus:border-border-3 focus:ring-1 focus:ring-[var(--accent-ai-ring)]',
            'transition-colors duration-150 ease-ui'
          )}
        />
        <kbd
          className={cn(
            'absolute right-2 top-1/2 -translate-y-1/2',
            'font-mono text-[10px] text-fg-4 bg-bg-surface-3 border border-border-2',
            'px-1 rounded-[3px] pointer-events-none'
          )}
        >
          ⌘K
        </kbd>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-1">
        <button
          className="w-8 h-7 flex items-center justify-center rounded-btn text-fg-3 hover:bg-bg-surface-2 hover:text-fg-2 transition-colors duration-150 ease-ui"
        >
          <Bell size={14} />
        </button>
        <button
          className="w-8 h-7 flex items-center justify-center rounded-btn text-fg-3 hover:bg-bg-surface-2 hover:text-fg-2 transition-colors duration-150 ease-ui"
        >
          <Settings size={14} />
        </button>
        {/* User avatar */}
        <div
          className={cn(
            'w-7 h-7 rounded-full flex items-center justify-center',
            'bg-bg-surface-3 border border-border-2 text-fg-2 text-[10px] font-mono font-semibold ml-1'
          )}
        >
          jh
        </div>
      </div>
    </header>
  )
}
