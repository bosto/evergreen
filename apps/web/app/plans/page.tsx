'use client'

import { Copy, Play, CheckCircle, FileCode } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { AIPill } from '@/components/ui/AIPill'
import { MetaPill } from '@/components/ui/MetaPill'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectTabs } from '@/components/layout/ProjectTabs'
import { MOCK_PLANS } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function PlansPage() {
  const plan = MOCK_PLANS[0]

  return (
    <div>
      <PageHeader
        title="Plans"
        subtitle="AI-generated upgrade plans ready for review and approval"
        actions={
          <div className="flex items-center gap-2">
            <AIPill />
            <span className="font-mono text-[10px] text-fg-3">#{plan.id}</span>
          </div>
        }
      />
      <ProjectTabs />

      {/* Action buttons */}
      <div className="flex items-center gap-2 mb-6">
        <Button variant="ghost" size="sm" icon={Copy}>Copy plan</Button>
        <Button variant="secondary" size="sm" icon={Play}>Run verification</Button>
        <Button variant="primary" size="sm" icon={CheckCircle}>Approve &amp; apply</Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Left 2/3 */}
        <div className="col-span-2 flex flex-col gap-4">
          {/* Plan title card */}
          <Card>
            <div className="flex flex-col gap-3">
              <div>
                <h2 className="text-[15px] font-semibold text-fg-1 mb-1">{plan.title}</h2>
                <div className="flex items-center gap-2 flex-wrap">
                  <MetaPill>{plan.modules} modules</MetaPill>
                  <MetaPill>{plan.files} files</MetaPill>
                  <MetaPill>{plan.estimatedTime}</MetaPill>
                  <MetaPill>{plan.strategy}</MetaPill>
                </div>
              </div>
              <p className="text-[12px] text-fg-3 leading-relaxed">{plan.description}</p>
            </div>
          </Card>

          {/* Strategy card */}
          <Card>
            <div className="mb-3">
              <h3 className="text-[12px] font-semibold text-fg-1 uppercase tracking-wide font-mono">Strategy</h3>
            </div>
            <div className="flex flex-col gap-3">
              {plan.steps.map((step) => (
                <div key={step.number} className="flex gap-3">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'var(--accent-ai-soft)', color: 'var(--accent-ai)', border: '1px solid var(--accent-ai-ring)' }}
                  >
                    <span className="font-mono text-[10px] font-bold">{step.number}</span>
                  </span>
                  <p className="text-[12px] text-fg-2 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Files changed */}
          <Card padding={false}>
            <div className="px-4 py-3 border-b border-border-1">
              <h3 className="text-[12px] font-semibold text-fg-1">Files changed</h3>
            </div>
            <div>
              {plan.fileChanges.map((file, i) => (
                <Link href="/patches" key={i}>
                  <div
                    className={cn(
                      'flex items-center justify-between px-4 h-9',
                      'border-b border-border-1 last:border-0',
                      'hover:bg-bg-surface-2 cursor-pointer transition-colors duration-150 ease-ui'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <FileCode size={12} className="text-fg-4" />
                      <span className="font-mono text-[11px] text-fg-2">{file.path}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      {file.additions > 0 && (
                        <span className="text-[#4ADE80]">+{file.additions}</span>
                      )}
                      {file.deletions > 0 && (
                        <span className="text-[#FF4D6D]">-{file.deletions}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>

        {/* Right 1/3 */}
        <div className="col-span-1 flex flex-col gap-4">
          {/* Risk score */}
          <Card>
            <div className="flex flex-col gap-3">
              <div className="text-[10px] font-mono uppercase text-fg-3">Risk score</div>
              <div className="flex items-baseline gap-2">
                <Badge kind={plan.riskLabel === 'LOW' ? 'LOW' : plan.riskLabel === 'MEDIUM' ? 'MEDIUM' : 'HIGH'} />
                <span className="text-[22px] font-semibold text-fg-1">{plan.riskScore}/100</span>
              </div>
              {/* Segmented progress bar */}
              <div className="flex gap-0.5 h-1.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-full"
                    style={{
                      background: i < Math.round(plan.riskScore / 10)
                        ? (plan.riskScore < 40 ? '#5CB8FF' : plan.riskScore < 70 ? '#F5C451' : '#FF4D6D')
                        : 'var(--border-2)',
                    }}
                  />
                ))}
              </div>
              <p className="text-[11px] text-fg-3 leading-relaxed">{plan.riskDescription}</p>
            </div>
          </Card>

          {/* Verification commands */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <div className="text-[10px] font-mono uppercase text-fg-3">Verification commands</div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" icon={Copy} />
                <Button variant="secondary" size="sm" icon={Play} />
              </div>
            </div>
            <pre
              className={cn(
                'text-[11px] font-mono text-fg-2 leading-relaxed',
                'bg-bg-surface-4 border border-border-1 rounded-[6px]',
                'p-3 overflow-x-auto'
              )}
            >
              {plan.verificationCommands.join('\n')}
            </pre>
          </Card>
        </div>
      </div>
    </div>
  )
}
