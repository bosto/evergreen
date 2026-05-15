'use client'

import { Copy } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectTabs } from '@/components/layout/ProjectTabs'

const EXAMPLE_PROMPT = `You are an expert Java/Spring Boot upgrade engineer.

Project: payments-platform
Spring Boot version: 2.7.5
Java version: 11

CRITICAL vulnerabilities requiring immediate attention:

1. jackson-databind 2.13.3 → 2.13.5.2 (CVE-2022-42003)
   - Type: Direct dependency, BOM-managed
   - Risk: Deserialization RCE via crafted JSON
   - Strategy: Update jackson-bom in root pom.xml

2. log4j-core 2.14.1 → 2.17.2 (CVE-2021-44228)
   - Type: Transitive via some-library:3.2.1
   - Risk: Log4Shell JNDI RCE
   - Strategy: Force override in dependency management

3. spring-security-core 5.7.5 → 5.7.11 (CVE-2024-22243)
   - Type: Direct dependency
   - Risk: Path traversal auth bypass
   - Strategy: Minor version bump

Please generate the minimal pom.xml changes to remediate all three vulnerabilities
while maintaining binary compatibility. Include verification commands.`

export default function AIAssistantPage() {
  return (
    <div>
      <PageHeader
        title="AI Assistant"
        subtitle="AI-generated analysis and upgrade prompts for your IDE"
      />
      <ProjectTabs />

      <div className="flex gap-4 mb-4">
        {/* Left 60% — AI summary */}
        <div className="flex-[3]">
          <Card ai="Evergreen AI Analysis — payments-platform">
            <div className="flex flex-col gap-3">
              <p className="text-[12px] text-fg-2 leading-relaxed">
                Analysis of <span className="font-mono text-fg-1">payments-platform</span> reveals{' '}
                <span className="text-[#FF4D6D] font-medium">2 critical</span> and{' '}
                <span className="text-[#FF8A3D] font-medium">2 high</span> severity vulnerabilities
                across 5 direct and transitive dependencies. The most urgent remediation targets are:
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex gap-3 p-3 bg-bg-surface-2 rounded-[6px] border border-border-1">
                  <span className="w-1 bg-[#FF4D6D] rounded-full shrink-0" />
                  <div>
                    <div className="text-[12px] font-medium text-fg-1 mb-0.5">Log4Shell remains unpatched (CVE-2021-44228)</div>
                    <p className="text-[11px] text-fg-3 leading-relaxed">
                      CVE-2021-44228 was introduced only 2 days ago through a transitive dependency update in{' '}
                      <span className="font-mono text-fg-2">some-library:3.2.1</span>. Force override to{' '}
                      <span className="font-mono text-[#4ADE80]">log4j-core:2.17.2</span> is required immediately.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-bg-surface-2 rounded-[6px] border border-border-1">
                  <span className="w-1 bg-[#FF4D6D] rounded-full shrink-0" />
                  <div>
                    <div className="text-[12px] font-medium text-fg-1 mb-0.5">jackson-databind BOM update consolidates two CVEs</div>
                    <p className="text-[11px] text-fg-3 leading-relaxed">
                      Updating <span className="font-mono text-fg-2">jackson-bom</span> to{' '}
                      <span className="font-mono text-[#4ADE80]">2.13.5.2</span> resolves both CVE-2022-42003
                      (jackson-databind) and CVE-2022-42004 (jackson-core) in a single change across 3 modules.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-bg-surface-2 rounded-[6px] border border-border-1">
                  <span className="w-1 bg-[#F5C451] rounded-full shrink-0" />
                  <div>
                    <div className="text-[12px] font-medium text-fg-1 mb-0.5">snakeyaml 2.0 upgrade requires API review</div>
                    <p className="text-[11px] text-fg-3 leading-relaxed">
                      The major version bump from <span className="font-mono text-fg-2">1.30 → 2.0</span> includes
                      breaking changes to <span className="font-mono text-fg-2">SafeConstructor</span>. Estimated 2h
                      review of Spring YAML configuration loading code before applying.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-[12px] text-fg-3 leading-relaxed">
                Recommended upgrade order: (1) log4j force-override, (2) jackson BOM batch, (3) spring-security-core bump,
                (4) snakeyaml major upgrade with API review, (5) commons-text minor bump.
                Total estimated remediation time: <span className="font-mono text-fg-1">~4.5 hours</span>.
              </p>
            </div>
          </Card>
        </div>

        {/* Right 40% — Export prompt */}
        <div className="flex-[2]">
          <Card>
            <div className="mb-3">
              <h3 className="text-[12px] font-semibold text-fg-1 mb-1">Export to IDE</h3>
              <p className="text-[11px] text-fg-3">Send this analysis as a context-rich prompt to your AI coding assistant.</p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                className="flex items-center justify-between h-9 px-3 rounded-btn border border-border-2 bg-bg-surface-2 hover:bg-bg-surface-3 hover:border-border-3 transition-colors duration-150 ease-ui group"
              >
                <span className="text-[12px] text-fg-1">GitHub Copilot</span>
                <kbd className="font-mono text-[10px] text-fg-4 bg-bg-surface-4 border border-border-2 px-1 rounded-[3px]">
                  ⌘1
                </kbd>
              </button>
              <button
                className="flex items-center justify-between h-9 px-3 rounded-btn border border-[var(--accent-ai-ring)] bg-[var(--accent-ai-soft)] hover:bg-[rgba(107,229,198,0.18)] transition-colors duration-150 ease-ui"
              >
                <span className="text-[12px] text-accent-ai font-medium">Claude Code</span>
                <kbd className="font-mono text-[10px] text-accent-ai bg-[var(--accent-ai-soft)] border border-[var(--accent-ai-ring)] px-1 rounded-[3px]">
                  ⌘2
                </kbd>
              </button>
              <button
                className="flex items-center justify-between h-9 px-3 rounded-btn border border-border-2 bg-bg-surface-2 hover:bg-bg-surface-3 hover:border-border-3 transition-colors duration-150 ease-ui"
              >
                <span className="text-[12px] text-fg-1">Codex</span>
                <kbd className="font-mono text-[10px] text-fg-4 bg-bg-surface-4 border border-border-2 px-1 rounded-[3px]">
                  ⌘3
                </kbd>
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Generated prompt */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-[12px] font-semibold text-fg-1">Generated prompt</h3>
            <p className="text-[11px] text-fg-3">Ready to paste into your AI coding assistant</p>
          </div>
          <Button variant="ghost" size="sm" icon={Copy}>Copy</Button>
        </div>
        <pre
          className={`
            font-mono text-[11px] text-fg-2 leading-relaxed
            bg-bg-surface-4 border border-border-1 rounded-[6px]
            p-4 overflow-x-auto whitespace-pre-wrap
          `}
        >
          {EXAMPLE_PROMPT}
        </pre>
      </Card>
    </div>
  )
}
