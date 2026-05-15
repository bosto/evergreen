import type { Project, Issue, Plan, Verification } from '@/types'
import {
  MOCK_PROJECTS,
  MOCK_ISSUES,
  MOCK_PLANS,
  MOCK_VERIFICATION,
} from './mock-data'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api'

async function fetchWithFallback<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url, { next: { revalidate: 30 } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json() as T
  } catch {
    return fallback
  }
}

export async function getProjects(): Promise<Project[]> {
  return fetchWithFallback(`${API_BASE}/projects`, MOCK_PROJECTS)
}

export async function getIssues(projectId: string): Promise<Issue[]> {
  return fetchWithFallback(
    `${API_BASE}/projects/${projectId}/issues`,
    MOCK_ISSUES.filter((i) => i.projectId === projectId)
  )
}

export async function getPlans(projectId: string): Promise<Plan[]> {
  return fetchWithFallback(
    `${API_BASE}/projects/${projectId}/plans`,
    MOCK_PLANS.filter((p) => p.projectId === projectId)
  )
}

export async function getVerification(projectId: string): Promise<Verification> {
  return fetchWithFallback(
    `${API_BASE}/projects/${projectId}/verification`,
    { ...MOCK_VERIFICATION, projectId }
  )
}
