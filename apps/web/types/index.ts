export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
export type StatusKind = 'SUCCESS' | 'FAILED' | 'WARNING' | 'RUNNING' | 'PENDING'
export type IssueStatus = 'OPEN' | 'PATCHED' | 'MERGED'
export type BadgeKind = Severity | StatusKind | IssueStatus

export interface Project {
  id: string
  name: string
  description: string
  modules: number
  healthScore: number
}

export interface Issue {
  id: string
  projectId: string
  severity: Severity
  dependency: string
  currentVersion: string
  fixedVersion: string
  cveId: string
  age: string
  type: 'direct' | 'transitive'
  strategy: string
  status: IssueStatus
  description: string
  dependencyPath: string[]
  aiReasoning: string
}

export interface PlanStep {
  number: number
  description: string
}

export interface FileChange {
  path: string
  additions: number
  deletions: number
}

export interface Plan {
  id: string
  projectId: string
  title: string
  dependency: string
  fromVersion: string
  toVersion: string
  modules: number
  files: number
  estimatedTime: string
  strategy: string
  description: string
  steps: PlanStep[]
  fileChanges: FileChange[]
  riskScore: number
  riskLabel: 'LOW' | 'MEDIUM' | 'HIGH'
  riskDescription: string
  verificationCommands: string[]
  status: 'pending' | 'running' | 'approved' | 'applied'
}

export interface VerificationStep {
  id: string
  name: string
  command: string
  status: StatusKind
  duration?: string
}

export interface Verification {
  id: string
  projectId: string
  status: StatusKind
  elapsed: string
  steps: VerificationStep[]
  logs: string[]
}

export interface StatTile {
  label: string
  value: string | number
  delta?: string
  deltaPositive?: boolean
  sub?: string
}

export interface DependencyNode {
  id: string
  name: string
  version: string
  severity?: Severity
  type: 'root' | 'direct' | 'transitive'
}

export interface DependencyEdge {
  source: string
  target: string
  vulnerable: boolean
}
