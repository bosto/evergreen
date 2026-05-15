'use client'

import { RefreshCw, X, CheckCircle, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectTabs } from '@/components/layout/ProjectTabs'
import { MOCK_VERIFICATION } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import type { StatusKind } from '@/types'

function StepRow({
  name,
  command,
  status,
  duration,
}: {
  name: string
  command: string
  status: StatusKind
  duration?: string
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 h-9 px-4 border-b border-border-1 last:border-0',
        'hover:bg-bg-surface-2 transition-colors duration-150 ease-ui'
      )}
    >
      <div className="w-5 shrink-0 flex items-center justify-center">
        {status === 'SUCCESS' && <CheckCircle size={13} className="text-[#4ADE80]" />}
        {status === 'RUNNING' && (
          <div className="w-3 h-3 rounded-full border-2 border-[#5CB8FF] border-t-transparent animate-spin" />
        )}
        {status === 'PENDING' && <Clock size={13} className="text-fg-4" />}
        {status === 'FAILED' && <X size={13} className="text-[#FF4D6D]" />}
      </div>
      <span className="text-[12px] text-fg-2 w-40 shrink-0">{name}</span>
      <span className="font-mono text-[11px] text-fg-3 bg-bg-surface-4 px-1.5 py-0.5 rounded-[3px] flex-1">
        {command}
      </span>
      <div className="flex items-center gap-2 shrink-0">
        <Badge kind={status} />
        {duration && (
          <span className="font-mono text-[11px] text-fg-3 min-w-[48px] text-right">{duration}</span>
        )}
      </div>
    </div>
  )
}

export default function VerificationPage() {
  const v = MOCK_VERIFICATION

  return (
    <div>
      <PageHeader
        title="Verification"
        subtitle="Run automated tests to validate upgrade safety"
        actions={
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-fg-3">#{v.id}</span>
            <span className="font-mono text-[11px] text-fg-3 bg-bg-surface-3 px-2 py-0.5 rounded-[4px] border border-border-2">
              {v.elapsed}
            </span>
            <Button variant="secondary" size="sm" icon={RefreshCw}>Re-run</Button>
            <Button variant="danger" size="sm" icon={X}>Cancel</Button>
          </div>
        }
      />
      <ProjectTabs />

      {/* Status header */}
      <div className="flex items-center gap-3 mb-4">
        <Badge kind={v.status} />
        <span className="text-[12px] text-fg-3">
          {v.steps.filter(s => s.status === 'SUCCESS').length} of {v.steps.length} steps completed
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Steps */}
        <Card padding={false}>
          <div className="px-4 py-3 border-b border-border-1">
            <h3 className="text-[12px] font-semibold text-fg-1">Steps</h3>
          </div>
          {v.steps.map((step) => (
            <StepRow
              key={step.id}
              name={step.name}
              command={step.command}
              status={step.status}
              duration={step.duration}
            />
          ))}
        </Card>

        {/* Log panel */}
        <Card padding={false}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-border-1">
            <h3 className="text-[12px] font-semibold text-fg-1">Output log</h3>
            <span className="text-[10px] font-mono text-fg-3">Live</span>
          </div>
          <div className="p-4 overflow-auto" style={{ maxHeight: '420px' }}>
            <pre className="font-mono text-[11px] leading-relaxed">
              {v.logs.map((line, i) => {
                const isSuccess = line.includes('BUILD SUCCESS')
                const isAI = line.includes('[AI]')
                const isError = line.includes('ERROR') || line.includes('FAILED')

                return (
                  <div
                    key={i}
                    className={cn(
                      isSuccess ? 'text-[#4ADE80]' :
                      isAI ? 'text-accent-ai' :
                      isError ? 'text-[#FF4D6D]' :
                      line.includes('---') ? 'text-fg-4' :
                      'text-fg-3'
                    )}
                  >
                    {line}
                  </div>
                )
              })}
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5CB8FF] pulse-dot" />
                <span className="text-[#5CB8FF]">[INFO] Running integration tests...</span>
              </div>
            </pre>
          </div>
        </Card>
      </div>
    </div>
  )
}
