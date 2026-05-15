'use client'

import { useCallback, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  type Node,
  type Edge,
  BackgroundVariant,
  type NodeProps,
  Handle,
  Position,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { cn } from '@/lib/utils'

type NodeData = {
  label: string
  version: string
  severity?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | null
  type: 'root' | 'direct' | 'transitive'
}

const SEV_BORDER: Record<string, string> = {
  CRITICAL: '#FF4D6D',
  HIGH: '#FF8A3D',
  MEDIUM: '#F5C451',
  LOW: '#5CB8FF',
}

function DepNode({ data }: NodeProps<NodeData>) {
  const isRoot = data.type === 'root'
  const borderColor = isRoot
    ? 'var(--accent-ai)'
    : data.severity
    ? SEV_BORDER[data.severity]
    : 'var(--border-2)'

  return (
    <div
      style={{
        background: 'var(--bg-surface-2)',
        border: `1px solid ${borderColor}`,
        borderRadius: '6px',
        padding: '8px 12px',
        minWidth: '160px',
        boxShadow: isRoot ? '0 0 0 1px var(--accent-ai-ring)' : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} style={{ background: borderColor, width: 8, height: 8 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {isRoot && (
          <span style={{ color: 'var(--accent-ai)', fontSize: 9, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            ROOT
          </span>
        )}
        <span style={{ color: 'var(--fg-1)', fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
          {data.label}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ color: 'var(--fg-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }}>
            {data.version}
          </span>
          {data.severity && (
            <span style={{
              color: SEV_BORDER[data.severity],
              fontSize: 9,
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              {data.severity}
            </span>
          )}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ background: borderColor, width: 8, height: 8 }} />
    </div>
  )
}

const nodeTypes = { dep: DepNode }

const INITIAL_NODES: Node<NodeData>[] = [
  {
    id: 'payments-service',
    type: 'dep',
    position: { x: 360, y: 0 },
    data: { label: 'payments-service', version: '1.0.0', type: 'root', severity: null },
  },
  {
    id: 'spring-boot-starter-web',
    type: 'dep',
    position: { x: 0, y: 120 },
    data: { label: 'spring-boot-starter-web', version: '2.7.5', type: 'direct', severity: null },
  },
  {
    id: 'spring-cloud-context',
    type: 'dep',
    position: { x: 320, y: 120 },
    data: { label: 'spring-cloud-context', version: '2023.0.1', type: 'direct', severity: null },
  },
  {
    id: 'jackson-databind',
    type: 'dep',
    position: { x: 620, y: 120 },
    data: { label: 'jackson-databind', version: '2.13.3', type: 'direct', severity: 'CRITICAL' },
  },
  {
    id: 'logback-classic',
    type: 'dep',
    position: { x: -80, y: 260 },
    data: { label: 'logback-classic', version: '1.2.11', type: 'transitive', severity: null },
  },
  {
    id: 'tomcat-embed-core',
    type: 'dep',
    position: { x: 120, y: 260 },
    data: { label: 'tomcat-embed-core', version: '9.0.65', type: 'transitive', severity: null },
  },
  {
    id: 'snakeyaml',
    type: 'dep',
    position: { x: 340, y: 260 },
    data: { label: 'snakeyaml', version: '1.30', type: 'transitive', severity: 'HIGH' },
  },
  {
    id: 'commons-text',
    type: 'dep',
    position: { x: 540, y: 260 },
    data: { label: 'commons-text', version: '1.9', type: 'transitive', severity: 'MEDIUM' },
  },
  {
    id: 'jackson-core',
    type: 'dep',
    position: { x: 740, y: 260 },
    data: { label: 'jackson-core', version: '2.13.3', type: 'transitive', severity: 'CRITICAL' },
  },
]

const INITIAL_EDGES: Edge[] = [
  { id: 'e1', source: 'payments-service', target: 'spring-boot-starter-web', type: 'smoothstep', style: { stroke: '#2D3038', strokeWidth: 1.5 } },
  { id: 'e2', source: 'payments-service', target: 'spring-cloud-context', type: 'smoothstep', style: { stroke: '#2D3038', strokeWidth: 1.5 } },
  { id: 'e3', source: 'payments-service', target: 'jackson-databind', type: 'smoothstep', style: { stroke: '#FF4D6D', strokeWidth: 2 } },
  { id: 'e4', source: 'spring-boot-starter-web', target: 'logback-classic', type: 'smoothstep', style: { stroke: '#2D3038', strokeWidth: 1.5 } },
  { id: 'e5', source: 'spring-boot-starter-web', target: 'tomcat-embed-core', type: 'smoothstep', style: { stroke: '#2D3038', strokeWidth: 1.5 } },
  { id: 'e6', source: 'spring-boot-starter-web', target: 'snakeyaml', type: 'smoothstep', style: { stroke: '#FF8A3D', strokeWidth: 2 } },
  { id: 'e7', source: 'jackson-databind', target: 'commons-text', type: 'smoothstep', style: { stroke: '#FF8A3D', strokeWidth: 2 } },
  { id: 'e8', source: 'jackson-databind', target: 'jackson-core', type: 'smoothstep', style: { stroke: '#FF4D6D', strokeWidth: 2 } },
]

export default function DependencyGraph() {
  const [showVulnOnly, setShowVulnOnly] = useState(false)
  const [showBOM, setShowBOM] = useState(false)

  const filteredNodes = showVulnOnly
    ? INITIAL_NODES.filter(n => n.data.severity || n.data.type === 'root')
    : INITIAL_NODES

  const filteredEdges = showVulnOnly
    ? INITIAL_EDGES.filter(e => e.style?.stroke === '#FF4D6D' || e.style?.stroke === '#FF8A3D')
    : INITIAL_EDGES

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
      <ReactFlow
        nodes={filteredNodes}
        edges={filteredEdges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        proOptions={{ hideAttribution: true }}
        style={{ background: 'var(--bg-app)' }}
        defaultEdgeOptions={{ animated: false }}
      >
        <Background
          color="var(--border-1)"
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
        />
        <Controls
          style={{
            background: 'var(--bg-surface-2)',
            border: '1px solid var(--border-2)',
            borderRadius: 6,
          }}
        />

        {/* Control buttons */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            display: 'flex',
            gap: 8,
            zIndex: 4,
          }}
        >
          <button
            onClick={() => setShowVulnOnly(!showVulnOnly)}
            style={{
              background: showVulnOnly ? 'rgba(255,77,109,0.15)' : 'var(--bg-surface-2)',
              border: showVulnOnly ? '1px solid rgba(255,77,109,0.4)' : '1px solid var(--border-2)',
              color: showVulnOnly ? '#FF4D6D' : 'var(--fg-2)',
              borderRadius: 6,
              padding: '5px 12px',
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
            }}
          >
            Highlight vulnerable
          </button>
          <button
            onClick={() => setShowBOM(!showBOM)}
            style={{
              background: showBOM ? 'var(--accent-ai-soft)' : 'var(--bg-surface-2)',
              border: showBOM ? '1px solid var(--accent-ai-ring)' : '1px solid var(--border-2)',
              color: showBOM ? 'var(--accent-ai)' : 'var(--fg-2)',
              borderRadius: 6,
              padding: '5px 12px',
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
            }}
          >
            BOM-managed
          </button>
        </div>

        {/* Legend */}
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            background: 'var(--bg-surface-1)',
            border: '1px solid var(--border-1)',
            borderRadius: 8,
            padding: '10px 14px',
            zIndex: 4,
          }}
        >
          <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--fg-3)', marginBottom: 8, letterSpacing: '0.05em' }}>
            Legend
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 24, height: 2, background: '#FF4D6D' }} />
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-2)' }}>Vulnerable path</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF4D6D' }} />
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-2)' }}>Critical CVE</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-ai)' }} />
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-2)' }}>Direct dep</span>
            </div>
          </div>
        </div>
      </ReactFlow>
    </div>
  )
}
