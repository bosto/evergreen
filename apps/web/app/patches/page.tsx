'use client'

import { Copy, Download, X, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { MetaPill } from '@/components/ui/MetaPill'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectTabs } from '@/components/layout/ProjectTabs'
import { cn } from '@/lib/utils'

type DiffLine = {
  type: 'context' | 'add' | 'del' | 'header'
  num?: number
  content: string
}

const BEFORE_LINES: DiffLine[] = [
  { type: 'header', content: 'pom.xml' },
  { type: 'context', num: 41, content: '  <properties>' },
  { type: 'context', num: 42, content: '    <java.version>11</java.version>' },
  { type: 'del', num: 43, content: '    <jackson.version>2.13.3</jackson.version>' },
  { type: 'context', num: 44, content: '    <spring-boot.version>2.7.5</spring-boot.version>' },
  { type: 'context', num: 45, content: '  </properties>' },
]

const AFTER_LINES: DiffLine[] = [
  { type: 'header', content: 'pom.xml' },
  { type: 'context', num: 41, content: '  <properties>' },
  { type: 'context', num: 42, content: '    <java.version>11</java.version>' },
  { type: 'add', num: 43, content: '    <jackson.version>2.13.5.2</jackson.version>' },
  { type: 'context', num: 44, content: '    <spring-boot.version>2.7.5</spring-boot.version>' },
  { type: 'context', num: 45, content: '  </properties>' },
]

function DiffPanel({ title, lines, label }: { title: string; lines: DiffLine[]; label: string }) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-bg-surface-2 border-b border-border-1 shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-fg-2">{title}</span>
          <MetaPill>{label}</MetaPill>
        </div>
        <Button variant="ghost" size="sm" icon={Copy} />
      </div>
      {/* Code */}
      <div className="overflow-auto flex-1 bg-bg-app">
        <table className="w-full border-collapse font-mono text-[12px]">
          <tbody>
            {lines.map((line, i) => {
              if (line.type === 'header') {
                return (
                  <tr key={i}>
                    <td colSpan={2} className="px-3 py-1 text-[10px] text-fg-3 bg-bg-surface-3 border-b border-border-1">
                      {line.content}
                    </td>
                  </tr>
                )
              }
              return (
                <tr key={i}>
                  <td
                    className={cn(
                      'w-10 pr-3 pl-3 text-right select-none text-fg-4 text-[11px] border-r border-border-1',
                      line.type === 'add' ? 'bg-[var(--diff-add-bg)]' : '',
                      line.type === 'del' ? 'bg-[var(--diff-del-bg)]' : '',
                    )}
                  >
                    {line.num}
                  </td>
                  <td
                    className={cn(
                      'px-3 py-0.5 whitespace-pre',
                      line.type === 'add' ? 'bg-[var(--diff-add-bg)] text-[var(--diff-add-fg)]' : '',
                      line.type === 'del' ? 'bg-[var(--diff-del-bg)] text-[var(--diff-del-fg)]' : '',
                      line.type === 'context' ? 'text-fg-2' : '',
                    )}
                  >
                    {line.type === 'add' ? '+ ' : line.type === 'del' ? '- ' : '  '}
                    {line.content}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function PatchesPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Patches"
        subtitle="Review AI-generated file patches before applying"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" icon={Download}>Export patch</Button>
            <Button variant="danger" size="sm" icon={X}>Reject</Button>
            <Button variant="primary" size="sm" icon={CheckCircle}>Approve</Button>
          </div>
        }
      />
      <ProjectTabs />

      {/* Patch header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-[13px] text-fg-1">pom.xml</span>
        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded-[4px] border border-[rgba(74,222,128,0.3)] text-[#4ADE80] bg-[rgba(74,222,128,0.08)]">
          +2/-2
        </span>
        <span className="font-mono text-[10px] text-fg-4">patch-jackson-001</span>
      </div>

      {/* Side-by-side diff */}
      <div className="flex border border-border-1 rounded-card overflow-hidden mb-4 min-h-[240px]">
        <DiffPanel title="BEFORE" lines={BEFORE_LINES} label="2.13.3" />
        <div className="w-px bg-border-2 shrink-0" />
        <DiffPanel title="AFTER" lines={AFTER_LINES} label="2.13.5.2" />
      </div>

      {/* AI explanation */}
      <Card ai="AI Explanation">
        <div className="flex gap-6">
          <div className="flex-1">
            <p className="text-[12px] text-fg-2 leading-relaxed">
              Updated <code className="font-mono bg-bg-surface-4 px-1 py-0.5 rounded text-[11px] text-accent-ai">jackson.version</code> property
              from <code className="font-mono bg-bg-surface-4 px-1 py-0.5 rounded text-[11px] text-[#FF8A9D]">2.13.3</code> to{' '}
              <code className="font-mono bg-bg-surface-4 px-1 py-0.5 rounded text-[11px] text-[#79E6A2]">2.13.5.2</code> in root{' '}
              <code className="font-mono bg-bg-surface-4 px-1 py-0.5 rounded text-[11px] text-fg-2">pom.xml</code>.
              This patch-level bump addresses CVE-2022-42003 with no API surface changes.
              BOM propagation will automatically resolve this version across all child modules.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <div className="flex flex-col gap-1 items-center">
              <span className="text-[10px] font-mono uppercase text-fg-3">Confidence</span>
              <Badge kind="HIGH" />
              <span className="font-mono text-[11px] text-fg-2">94%</span>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <span className="text-[10px] font-mono uppercase text-fg-3">Compat</span>
              <MetaPill>BINARY-SAFE</MetaPill>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <span className="text-[10px] font-mono uppercase text-fg-3">Verify</span>
              <Badge kind="RUNNING" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
