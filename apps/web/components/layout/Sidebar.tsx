'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  AlertTriangle,
  FileText,
  GitBranch,
  CheckCircle,
  Sparkles,
  Settings,
  Network,
  FolderOpen,
} from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Projects', href: '/issues', icon: FolderOpen },
  { label: 'Issues', href: '/issues', icon: AlertTriangle },
  { label: 'Plans', href: '/plans', icon: FileText },
  { label: 'Dependency graph', href: '/graph', icon: Network },
  { label: 'Verification', href: '/verification', icon: CheckCircle },
  { label: 'AI Assistant', href: '/ai', icon: Sparkles },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      className="fixed left-0 top-0 h-full w-[240px] bg-bg-surface-1 border-r border-border-1 flex flex-col z-20"
    >
      {/* Logo */}
      <div className="h-12 flex items-center px-4 border-b border-border-1 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-[4px] bg-[var(--accent-ai-soft)] border border-[var(--accent-ai-ring)] flex items-center justify-center">
            <GitBranch size={13} className="text-accent-ai" />
          </div>
          <span className="font-mono font-semibold text-accent-ai text-[14px] tracking-tight">
            Evergreen
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/dashboard' && item.href !== '/issues' && pathname.startsWith(item.href)) ||
            (item.label === 'Projects' && ['/issues', '/plans', '/patches', '/verification', '/ai'].includes(pathname))
          const Icon = item.icon

          return (
            <Link
              key={`${item.label}-${item.href}`}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 px-4 h-7 mx-2 rounded-[6px] mb-0.5',
                'text-[12px] transition-colors duration-150 ease-ui',
                isActive
                  ? 'bg-bg-surface-3 text-fg-1'
                  : 'text-fg-3 hover:bg-bg-surface-2 hover:text-fg-2'
              )}
            >
              <Icon
                size={14}
                className={isActive ? 'text-accent-ai' : 'text-fg-4'}
              />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-border-1 py-2">
        <Link
          href="/settings"
          className={cn(
            'flex items-center gap-2.5 px-4 h-7 mx-2 rounded-[6px]',
            'text-[12px] transition-colors duration-150 ease-ui',
            pathname === '/settings'
              ? 'bg-bg-surface-3 text-fg-1'
              : 'text-fg-3 hover:bg-bg-surface-2 hover:text-fg-2'
          )}
        >
          <Settings size={14} className={pathname === '/settings' ? 'text-accent-ai' : 'text-fg-4'} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  )
}
