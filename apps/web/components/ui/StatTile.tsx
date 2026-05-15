import { cn } from '@/lib/utils'
import { Card } from './Card'

interface StatTileProps {
  label: string
  value: string | number
  delta?: string
  deltaPositive?: boolean
  sub?: string
  className?: string
}

export function StatTile({ label, value, delta, deltaPositive, sub, className }: StatTileProps) {
  return (
    <Card className={cn('', className)}>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-mono uppercase tracking-wide text-fg-3 font-medium">
          {label}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-[28px] font-semibold text-fg-1 leading-none">
            {value}
          </span>
          {delta && (
            <span
              className={cn(
                'text-[11px] font-mono',
                deltaPositive === false ? 'text-[#FF4D6D]' : deltaPositive === true ? 'text-[#4ADE80]' : 'text-fg-3'
              )}
            >
              {delta}
            </span>
          )}
        </div>
        {sub && (
          <span className="text-[11px] text-fg-3 mt-0.5">{sub}</span>
        )}
      </div>
    </Card>
  )
}
