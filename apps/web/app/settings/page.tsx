import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Configure Evergreen AI upgrade governance"
      />

      <div className="grid grid-cols-2 gap-4 max-w-3xl">
        <Card>
          <h3 className="text-[12px] font-semibold text-fg-1 mb-3">Project</h3>
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-[10px] font-mono uppercase text-fg-3 mb-1 block">Project name</label>
              <input
                readOnly
                value="payments-platform"
                className="w-full h-8 px-3 bg-bg-surface-2 border border-border-2 rounded-btn text-[12px] text-fg-1 font-mono focus:outline-none focus:border-border-3"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase text-fg-3 mb-1 block">Java version</label>
              <input
                readOnly
                value="11"
                className="w-full h-8 px-3 bg-bg-surface-2 border border-border-2 rounded-btn text-[12px] text-fg-1 font-mono focus:outline-none focus:border-border-3"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase text-fg-3 mb-1 block">Spring Boot version</label>
              <input
                readOnly
                value="2.7.5"
                className="w-full h-8 px-3 bg-bg-surface-2 border border-border-2 rounded-btn text-[12px] text-fg-1 font-mono focus:outline-none focus:border-border-3"
              />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-[12px] font-semibold text-fg-1 mb-3">AI preferences</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between py-1">
              <div>
                <div className="text-[12px] text-fg-1">Auto-generate plans</div>
                <div className="text-[11px] text-fg-3">Create upgrade plans on new CVE detection</div>
              </div>
              <div className="w-9 h-5 bg-accent-ai rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-bg-app rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between py-1 border-t border-border-1">
              <div>
                <div className="text-[12px] text-fg-1">Auto-run verification</div>
                <div className="text-[11px] text-fg-3">Run tests after patch generation</div>
              </div>
              <div className="w-9 h-5 bg-bg-surface-3 border border-border-2 rounded-full relative cursor-pointer">
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-fg-4 rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between py-1 border-t border-border-1">
              <div>
                <div className="text-[12px] text-fg-1">Critical alerts</div>
                <div className="text-[11px] text-fg-3">Notify on CRITICAL severity CVEs</div>
              </div>
              <div className="w-9 h-5 bg-accent-ai rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-bg-app rounded-full" />
              </div>
            </div>
          </div>
        </Card>

        <Card className="col-span-2">
          <h3 className="text-[12px] font-semibold text-fg-1 mb-3">API configuration</h3>
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-[10px] font-mono uppercase text-fg-3 mb-1 block">API endpoint</label>
              <input
                placeholder="https://api.evergreen.example.com"
                className="w-full h-8 px-3 bg-bg-surface-2 border border-border-2 rounded-btn text-[12px] text-fg-2 font-mono focus:outline-none focus:border-border-3 placeholder:text-fg-4"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="primary" size="sm">Save settings</Button>
              <Button variant="ghost" size="sm">Reset to defaults</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
