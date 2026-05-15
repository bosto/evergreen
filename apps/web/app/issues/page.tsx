'use client'

import { useState } from 'react'
import { ChevronRight, ChevronDown, GitBranch } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { MetaPill } from '@/components/ui/MetaPill'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectTabs } from '@/components/layout/ProjectTabs'
import { MOCK_ISSUES } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import type { Issue, Severity } from '@/types'
import Link from 'next/link'

type Filter = 'all' | Severity | 'direct' | 'transitive' | 'open'

const FILTER_CHIPS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Critical', value: 'CRITICAL' },
  { label: 'High', value: 'HIGH' },
  { label: 'Medium', value: 'MEDIUM' },
  { label: 'Low', value: 'LOW' },
  { label: 'Direct', value: 'direct' },
  { label: 'Transitive', value: 'transitive' },
  { label: 'Open', value: 'open' },
]

function DependencyPath({ path }: { path: string[] }) {
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {path.map((seg, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="font-mono text-[11px] text-fg-2 bg-bg-surface-4 px-1.5 py-0.5 rounded-[3px]">
            {seg}
          </span>
          {i < path.length - 1 && (
            <ChevronRight size={11} className="text-fg-4" />
          )}
        </span>
      ))}
    </div>
  )
}

function ExpandedRow({ issue }: { issue: Issue }) {
  return (
    <tr>
      <td colSpan={8} className="px-0 py-0 border-b border-border-1">
        <div className="px-6 py-4 bg-bg-surface-2 flex gap-4">
          {/* Dep path */}
          <div className="flex-1 flex flex-col gap-3">
            <div>
              <div className="text-[10px] font-mono uppercase text-fg-3 mb-2">Dependency path</div>
              <DependencyPath path={issue.dependencyPath} />
            </div>
            {/* CVE metadata */}
            <div className="flex items-center gap-2 flex-wrap">
              <MetaPill>{issue.cveId}</MetaPill>
              <MetaPill>{issue.type}</MetaPill>
              <MetaPill>{issue.strategy}</MetaPill>
              <MetaPill>Age: {issue.age}</MetaPill>
            </div>
            {/* Description */}
            <p className="text-[11px] text-fg-3 leading-relaxed max-w-xl">{issue.description}</p>
          </div>
          {/* AI reasoning */}
          <div className="w-[320px] shrink-0">
            <Card ai="AI Reasoning" className="text-[11px]">
              <p className="text-fg-2 leading-relaxed">{issue.aiReasoning}</p>
              <div className="mt-3">
                <Link href="/plans">
                  <Button variant="primary" size="sm">Open plan</Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </td>
    </tr>
  )
}

export default function IssuesPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = MOCK_ISSUES.filter((issue) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'open') return issue.status === 'OPEN'
    if (activeFilter === 'direct') return issue.type === 'direct'
    if (activeFilter === 'transitive') return issue.type === 'transitive'
    return issue.severity === activeFilter
  })

  return (
    <div>
      <PageHeader
        title="Issues"
        subtitle={`${MOCK_ISSUES.length} vulnerabilities detected across payments-platform`}
      />
      <ProjectTabs />

      {/* Filter chips */}
      <div className="flex items-center gap-1.5 mb-4 flex-wrap">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip.value}
            onClick={() => setActiveFilter(chip.value)}
            className={cn(
              'h-7 px-3 rounded-btn border text-[11px] font-medium transition-colors duration-150 ease-ui',
              activeFilter === chip.value
                ? 'bg-[var(--accent-ai-soft)] border-[var(--accent-ai-ring)] text-accent-ai'
                : 'bg-bg-surface-2 border-border-2 text-fg-3 hover:text-fg-2 hover:border-border-3'
            )}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-bg-surface-1 border border-border-1 rounded-card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Severity</th>
              <th>Dependency</th>
              <th>Current</th>
              <th>Fixed</th>
              <th>Type</th>
              <th>Strategy</th>
              <th>Status</th>
              <th style={{ width: 24 }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((issue) => {
              const isExpanded = expandedId === issue.id
              return (
                <>
                  <tr
                    key={issue.id}
                    className="cursor-pointer"
                    onClick={() => setExpandedId(isExpanded ? null : issue.id)}
                  >
                    <td><Badge kind={issue.severity} /></td>
                    <td>
                      <span className="font-mono text-[12px] text-fg-1">{issue.dependency}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-fg-3">{issue.currentVersion}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-[#4ADE80]">{issue.fixedVersion}</span>
                    </td>
                    <td>
                      <span className="text-[11px] text-fg-3 capitalize">{issue.type}</span>
                    </td>
                    <td>
                      <MetaPill>{issue.strategy}</MetaPill>
                    </td>
                    <td><Badge kind={issue.status} /></td>
                    <td>
                      {isExpanded
                        ? <ChevronDown size={13} className="text-fg-3" />
                        : <ChevronRight size={13} className="text-fg-3" />
                      }
                    </td>
                  </tr>
                  {isExpanded && <ExpandedRow key={`exp-${issue.id}`} issue={issue} />}
                </>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
