import { StatTile } from '@/components/ui/StatTile'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { MOCK_RECENT_VERIFICATIONS, MOCK_AI_RECOMMENDATIONS } from '@/lib/mock-data'

const CRITICAL_VULNS = [
  { severity: 'CRITICAL' as const, dep: 'jackson-databind', current: '2.13.3', fixed: '2.13.5.2', cve: 'CVE-2022-42003', age: '14d' },
  { severity: 'CRITICAL' as const, dep: 'log4j-core', current: '2.14.1', fixed: '2.17.2', cve: 'CVE-2021-44228', age: '2d' },
  { severity: 'HIGH' as const, dep: 'spring-security-core', current: '5.7.5', fixed: '5.7.11', cve: 'CVE-2024-22243', age: '6d' },
  { severity: 'HIGH' as const, dep: 'snakeyaml', current: '1.30', fixed: '2.0', cve: 'CVE-2022-25857', age: '21d' },
  { severity: 'MEDIUM' as const, dep: 'commons-text', current: '1.9', fixed: '1.10.0', cve: 'CVE-2022-42889', age: '34d' },
]

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="payments-platform · 8 modules · Spring Boot 2.7.x"
      />

      {/* Stat tiles */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatTile
          label="Health score"
          value="72/100"
          sub="Last updated 2m ago"
        />
        <StatTile
          label="Open vulnerabilities"
          value={41}
          delta="+3 today"
          deltaPositive={false}
        />
        <StatTile
          label="Pending plans"
          value={6}
          sub="Awaiting approval"
        />
        <StatTile
          label="Last verification"
          value="Passed"
          delta="2m ago"
          sub="payments-service"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Left 2/3 */}
        <div className="col-span-2 flex flex-col gap-4">
          {/* Critical vulns table */}
          <Card padding={false}>
            <div className="px-4 py-3 border-b border-border-1">
              <h2 className="text-[13px] font-semibold text-fg-1">Critical vulnerabilities</h2>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Severity</th>
                  <th>Dependency</th>
                  <th>Current</th>
                  <th>Fixed</th>
                  <th>CVE ID</th>
                  <th>Age</th>
                </tr>
              </thead>
              <tbody>
                {CRITICAL_VULNS.map((vuln) => (
                  <tr key={vuln.cve} className="cursor-pointer">
                    <td><Badge kind={vuln.severity} /></td>
                    <td>
                      <span className="font-mono text-[12px] text-fg-1">{vuln.dep}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-fg-3">{vuln.current}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-[#4ADE80]">{vuln.fixed}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-fg-2">{vuln.cve}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-fg-3">{vuln.age}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Recent verifications */}
          <Card padding={false}>
            <div className="px-4 py-3 border-b border-border-1">
              <h2 className="text-[13px] font-semibold text-fg-1">Recent verifications</h2>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Module</th>
                  <th>Command</th>
                  <th>Duration</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_RECENT_VERIFICATIONS.map((v, i) => (
                  <tr key={i} className="cursor-pointer">
                    <td>
                      <Badge kind={v.status as 'SUCCESS' | 'FAILED' | 'RUNNING'} />
                    </td>
                    <td>
                      <span className="font-mono text-[12px] text-fg-1">{v.module}</span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-fg-3 bg-bg-surface-4 px-1.5 py-0.5 rounded-[3px]">
                        {v.command}
                      </span>
                    </td>
                    <td>
                      <span className="font-mono text-[11px] text-fg-2">
                        {v.duration ?? '—'}
                      </span>
                    </td>
                    <td>
                      <span className="text-[11px] text-fg-3">{v.timestamp}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* Right 1/3 — AI recommendations */}
        <div className="col-span-1">
          <Card ai="AI Recommendations">
            <div className="flex flex-col gap-3">
              {MOCK_AI_RECOMMENDATIONS.map((rec, i) => (
                <div key={i} className="flex flex-col gap-1.5 pb-3 border-b border-border-1 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    <Badge kind={rec.risk} />
                    <span className="text-[12px] font-medium text-fg-1">{rec.title}</span>
                  </div>
                  <p className="text-[11px] text-fg-3 leading-relaxed">{rec.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
