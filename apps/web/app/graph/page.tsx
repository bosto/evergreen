'use client'

import dynamic from 'next/dynamic'
import { PageHeader } from '@/components/ui/PageHeader'

const DependencyGraph = dynamic(
  () => import('@/components/graph/DependencyGraph'),
  { ssr: false }
)

export default function GraphPage() {
  return (
    <div className="flex flex-col h-full -m-6">
      <div className="px-6 pt-6 pb-4 bg-bg-app border-b border-border-1">
        <PageHeader
          title="Dependency graph"
          subtitle="Visual dependency tree for payments-platform with vulnerability overlay"
        />
      </div>
      <div className="flex-1 relative" style={{ minHeight: '600px' }}>
        <DependencyGraph />
      </div>
    </div>
  )
}
